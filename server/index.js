const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (in production, use a database)
let mindMaps = {};
let nodes = {};
let connections = {};

// Routes

// Get all mind maps
app.get('/api/mindmaps', (req, res) => {
  res.json(Object.values(mindMaps));
});

// Get a specific mind map
app.get('/api/mindmaps/:id', (req, res) => {
  const { id } = req.params;
  const mindMap = mindMaps[id];
  
  if (!mindMap) {
    return res.status(404).json({ error: 'Mind map not found' });
  }
  
  const mindMapNodes = Object.values(nodes).filter(node => node.mindMapId === id);
  const mindMapConnections = Object.values(connections).filter(conn => conn.mindMapId === id);
  
  res.json({
    ...mindMap,
    nodes: mindMapNodes,
    connections: mindMapConnections
  });
});

// Create a new mind map
app.post('/api/mindmaps', (req, res) => {
  const { name, description } = req.body;
  const id = uuidv4();
  
  const mindMap = {
    id,
    name: name || 'Untitled Mind Map',
    description: description || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  mindMaps[id] = mindMap;
  res.status(201).json(mindMap);
});

// Update a mind map
app.put('/api/mindmaps/:id', (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;
  
  if (!mindMaps[id]) {
    return res.status(404).json({ error: 'Mind map not found' });
  }
  
  mindMaps[id] = {
    ...mindMaps[id],
    name: name || mindMaps[id].name,
    description: description || mindMaps[id].description,
    updatedAt: new Date().toISOString()
  };
  
  res.json(mindMaps[id]);
});

// Delete a mind map
app.delete('/api/mindmaps/:id', (req, res) => {
  const { id } = req.params;
  
  if (!mindMaps[id]) {
    return res.status(404).json({ error: 'Mind map not found' });
  }
  
  // Delete associated nodes and connections
  Object.keys(nodes).forEach(nodeId => {
    if (nodes[nodeId].mindMapId === id) {
      delete nodes[nodeId];
    }
  });
  
  Object.keys(connections).forEach(connId => {
    if (connections[connId].mindMapId === id) {
      delete connections[connId];
    }
  });
  
  delete mindMaps[id];
  res.status(204).send();
});

// Node routes

// Create a node
app.post('/api/nodes', (req, res) => {
  const { mindMapId, text, x, y, color } = req.body;
  
  if (!mindMaps[mindMapId]) {
    return res.status(404).json({ error: 'Mind map not found' });
  }
  
  const id = uuidv4();
  const node = {
    id,
    mindMapId,
    text: text || 'New Node',
    x: x || 0,
    y: y || 0,
    color: color || '#4A90E2',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  nodes[id] = node;
  res.status(201).json(node);
});

// Update a node
app.put('/api/nodes/:id', (req, res) => {
  const { id } = req.params;
  const { text, x, y, color } = req.body;
  
  if (!nodes[id]) {
    return res.status(404).json({ error: 'Node not found' });
  }
  
  nodes[id] = {
    ...nodes[id],
    text: text !== undefined ? text : nodes[id].text,
    x: x !== undefined ? x : nodes[id].x,
    y: y !== undefined ? y : nodes[id].y,
    color: color !== undefined ? color : nodes[id].color,
    updatedAt: new Date().toISOString()
  };
  
  res.json(nodes[id]);
});

// Delete a node
app.delete('/api/nodes/:id', (req, res) => {
  const { id } = req.params;
  
  if (!nodes[id]) {
    return res.status(404).json({ error: 'Node not found' });
  }
  
  // Delete associated connections
  Object.keys(connections).forEach(connId => {
    if (connections[connId].fromNodeId === id || connections[connId].toNodeId === id) {
      delete connections[connId];
    }
  });
  
  delete nodes[id];
  res.status(204).send();
});

// Connection routes

// Create a connection
app.post('/api/connections', (req, res) => {
  const { mindMapId, fromNodeId, toNodeId } = req.body;
  
  if (!mindMaps[mindMapId]) {
    return res.status(404).json({ error: 'Mind map not found' });
  }
  
  if (!nodes[fromNodeId] || !nodes[toNodeId]) {
    return res.status(404).json({ error: 'One or both nodes not found' });
  }
  
  const id = uuidv4();
  const connection = {
    id,
    mindMapId,
    fromNodeId,
    toNodeId,
    createdAt: new Date().toISOString()
  };
  
  connections[id] = connection;
  res.status(201).json(connection);
});

// Delete a connection
app.delete('/api/connections/:id', (req, res) => {
  const { id } = req.params;
  
  if (!connections[id]) {
    return res.status(404).json({ error: 'Connection not found' });
  }
  
  delete connections[id];
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
