import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MindMapCreator = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [mindMap, setMindMap] = useState(null);
  const [nodes, setNodes] = useState([]);
  const [connections, setConnections] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStart, setConnectionStart] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  // Local storage helper functions
  const saveToLocalStorage = (key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  const loadFromLocalStorage = (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return defaultValue;
    }
  };

  const updateNode = useCallback((nodeId, updates) => {
    const updatedNodes = nodes.map(node => 
      node.id === nodeId ? { ...node, ...updates, updatedAt: new Date().toISOString() } : node
    );
    setNodes(updatedNodes);
    saveToLocalStorage(`mindmap_${mindMap?.id}_nodes`, updatedNodes);
  }, [nodes, mindMap?.id]);

  const createNewMindMap = useCallback(() => {
    const newMindMap = {
      id: `local_${Date.now()}`,
      name: 'New Mind Map',
      description: 'A new mind map',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setMindMap(newMindMap);
    setNodes([]);
    setConnections([]);
    saveToLocalStorage(`mindmap_${newMindMap.id}`, newMindMap);
    saveToLocalStorage(`mindmap_${newMindMap.id}_nodes`, []);
    saveToLocalStorage(`mindmap_${newMindMap.id}_connections`, []);
    navigate(`/mindmap/${newMindMap.id}`, { replace: true });
  }, [navigate]);

  const loadMindMap = useCallback((mindMapId) => {
    const savedMindMap = loadFromLocalStorage(`mindmap_${mindMapId}`);
    const savedNodes = loadFromLocalStorage(`mindmap_${mindMapId}_nodes`, []);
    const savedConnections = loadFromLocalStorage(`mindmap_${mindMapId}_connections`, []);
    
    if (savedMindMap) {
      setMindMap(savedMindMap);
      setNodes(savedNodes);
      setConnections(savedConnections);
    } else {
      // If no saved data, create a new mind map
      createNewMindMap();
    }
  }, [createNewMindMap]);

  useEffect(() => {
    if (id) {
      loadMindMap(id);
    } else {
      createNewMindMap();
    }
  }, [id, createNewMindMap, loadMindMap]);

  // Add global mouse event listeners for smoother dragging
  useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      if (isDragging && selectedNode) {
        const rect = canvasRef.current?.getBoundingClientRect();
        if (rect) {
          const newX = e.clientX - rect.left - dragOffset.x;
          const newY = e.clientY - rect.top - dragOffset.y;

          // Update the node position immediately for smooth movement
          setNodes(prevNodes => 
            prevNodes.map(node => 
              node.id === selectedNode.id 
                ? { ...node, x: newX, y: newY }
                : node
            )
          );
          
          // Update the selectedNode state with new position
          setSelectedNode(prev => ({ ...prev, x: newX, y: newY }));
        }
      }
    };

    const handleGlobalMouseUp = () => {
      if (isDragging && selectedNode) {
        // Get the current position from the nodes array
        const currentNode = nodes.find(node => node.id === selectedNode.id);
        if (currentNode) {
          // Update the node position locally when dragging ends
          updateNode(selectedNode.id, { 
            x: currentNode.x, 
            y: currentNode.y 
          });
        }
      }
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, selectedNode, dragOffset, updateNode, nodes]);


  const addNode = (x, y) => {
    if (!mindMap) return;

    const newNode = {
      id: `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      mindMapId: mindMap.id,
      text: 'New Node',
      x: x - 40, // Center the node
      y: y - 15,
      color: '#4A90E2',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updatedNodes = [...nodes, newNode];
    setNodes(updatedNodes);
    saveToLocalStorage(`mindmap_${mindMap.id}_nodes`, updatedNodes);
  };


  const deleteNode = (nodeId) => {
    const updatedNodes = nodes.filter(node => node.id !== nodeId);
    const updatedConnections = connections.filter(conn => 
      conn.fromNodeId !== nodeId && conn.toNodeId !== nodeId
    );
    
    setNodes(updatedNodes);
    setConnections(updatedConnections);
    setSelectedNode(null);
    
    saveToLocalStorage(`mindmap_${mindMap?.id}_nodes`, updatedNodes);
    saveToLocalStorage(`mindmap_${mindMap?.id}_connections`, updatedConnections);
  };

  const addConnection = (fromNodeId, toNodeId) => {
    if (!mindMap) return;

    const newConnection = {
      id: `conn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      mindMapId: mindMap.id,
      fromNodeId,
      toNodeId,
      createdAt: new Date().toISOString()
    };
    
    const updatedConnections = [...connections, newConnection];
    setConnections(updatedConnections);
    saveToLocalStorage(`mindmap_${mindMap.id}_connections`, updatedConnections);
  };

  const deleteConnection = (connectionId) => {
    const updatedConnections = connections.filter(conn => conn.id !== connectionId);
    setConnections(updatedConnections);
    saveToLocalStorage(`mindmap_${mindMap?.id}_connections`, updatedConnections);
  };

  const handleCanvasClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if clicking on a node
    const clickedNode = nodes.find(node => {
      const nodeRect = {
        left: node.x,
        top: node.y,
        right: node.x + 100,
        bottom: node.y + 30
      };
      return x >= nodeRect.left && x <= nodeRect.right && 
             y >= nodeRect.top && y <= nodeRect.bottom;
    });

    if (clickedNode) {
      // Node click is handled by handleNodeMouseDown
      setSelectedNode(clickedNode);
    } else {
      // Only add node if NOT in connection mode
      if (!isConnecting) {
        addNode(x, y);
        setSelectedNode(null);
      }
    }
  };

  const handleNodeMouseDown = (e, node) => {
    e.stopPropagation();
    
    // If in connection mode, handle connection instead of dragging
    if (isConnecting) {
      if (connectionStart && connectionStart.id !== node.id) {
        // Complete the connection
        addConnection(connectionStart.id, node.id);
        setIsConnecting(false);
        setConnectionStart(null);
      } else {
        // Start a new connection from this node
        startConnection(node.id);
      }
      return;
    }
    
    // Normal dragging behavior
    setSelectedNode(node);
    setIsDragging(true);
    
    const rect = canvasRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left - node.x,
      y: e.clientY - rect.top - node.y
    });
  };


  const handleNodeTextChange = (nodeId, newText) => {
    // Update the local state immediately for responsive typing
    const updatedNodes = nodes.map(node => 
      node.id === nodeId ? { ...node, text: newText, updatedAt: new Date().toISOString() } : node
    );
    setNodes(updatedNodes);
    saveToLocalStorage(`mindmap_${mindMap?.id}_nodes`, updatedNodes);
  };

  const handleNodeKeyDown = (e, nodeId) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (e.target.value === '') {
        deleteNode(nodeId);
      }
    }
  };

  const startConnection = (nodeId) => {
    setIsConnecting(true);
    setConnectionStart({ id: nodeId });
  };


  const getConnectionPath = (connection) => {
    const fromNode = nodes.find(node => node.id === connection.fromNodeId);
    const toNode = nodes.find(node => node.id === connection.toNodeId);
    
    if (!fromNode || !toNode) return '';

    // Node dimensions: min-width: 80px, height ~40px (with padding: 0.5rem = 8px top/bottom)
    const nodeWidth = 80;
    const nodeHeight = 40; // Increased to account for padding
    
    // Calculate center points
    const fromX = fromNode.x + (nodeWidth / 2);
    const fromY = fromNode.y + (nodeHeight / 2);
    const toX = toNode.x + (nodeWidth / 2);
    const toY = toNode.y + (nodeHeight / 2);

    return `M ${fromX} ${fromY} L ${toX} ${toY}`;
  };

  return (
    <div className="mindmap-creator">
      <div className="sidebar">
        <h3>Templates</h3>
        <div className="template-item">Brainstorming</div>
        <div className="template-item">Project Planning</div>
        <div className="template-item">Personal Goals</div>
        
        <h3 style={{ marginTop: '2rem' }}>Previous Maps</h3>
        <div className="map-item">Marketing Strategy</div>
        <div className="map-item">New Product Launch</div>
        <div className="map-item">Team Building</div>
      </div>

      <div className="main-content">
        <div className="toolbar">
          <button 
            className="toolbar-btn"
            onClick={() => {
              const centerX = canvasRef.current?.clientWidth / 2 || 400;
              const centerY = canvasRef.current?.clientHeight / 2 || 300;
              addNode(centerX, centerY);
            }}
          >
            Add Node
          </button>
          <button 
            className="toolbar-btn"
            onClick={() => {
              if (isConnecting) {
                setIsConnecting(false);
                setConnectionStart(null);
              } else {
                setIsConnecting(true);
              }
            }}
            style={{ backgroundColor: isConnecting ? '#4CAF50' : '#f0f0f0' }}
          >
            {isConnecting ? 'Cancel Connection' : 'Connect Nodes'}
          </button>
          <button className="toolbar-btn primary">Save Map</button>
          <button className="toolbar-btn primary">Export Map</button>
        </div>

        <div className="canvas-container">
          <svg
            ref={canvasRef}
            className="canvas"
            onClick={handleCanvasClick}
            style={{ cursor: isConnecting ? 'crosshair' : 'default' }}
          >
            {/* Render connections */}
            {connections.map(connection => (
              <path
                key={connection.id}
                d={getConnectionPath(connection)}
                className="connection-line"
                onClick={(e) => {
                  e.stopPropagation();
                  if (window.confirm('Delete this connection?')) {
                    deleteConnection(connection.id);
                  }
                }}
                style={{ cursor: 'pointer' }}
              />
            ))}
          </svg>

          {/* Render nodes */}
          {nodes.map(node => (
            <div
              key={node.id}
              className={`node ${selectedNode?.id === node.id ? 'selected' : ''} ${isDragging && selectedNode?.id === node.id ? 'dragging' : ''} ${isConnecting && connectionStart?.id === node.id ? 'connecting' : ''}`}
              style={{
                left: node.x,
                top: node.y,
                backgroundColor: node.color,
                cursor: isDragging && selectedNode?.id === node.id ? 'grabbing' : 'grab',
                border: isConnecting && connectionStart?.id === node.id ? '3px solid #4CAF50' : 'none'
              }}
              onMouseDown={(e) => handleNodeMouseDown(e, node)}
            >
              <input
                type="text"
                value={node.text}
                onChange={(e) => handleNodeTextChange(node.id, e.target.value)}
                onKeyDown={(e) => handleNodeKeyDown(e, node.id)}
                className="node-input"
                onDoubleClick={(e) => e.stopPropagation()}
              />
              <div style={{ marginTop: '0.25rem', fontSize: '0.7rem' }}>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteNode(node.id);
                  }}
                  style={{
                    background: 'rgba(255,0,0,0.3)',
                    border: 'none',
                    color: 'white',
                    padding: '0.2rem 0.4rem',
                    borderRadius: '3px',
                    fontSize: '0.6rem',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MindMapCreator;
