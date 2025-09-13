# MindMap Builder

A web application for creating, editing, and sharing mind maps. Built with Node.js backend and React frontend.

## Features

- Create, edit, and delete mind map nodes
- Connect nodes with lines
- Drag and drop node positioning
- Real-time editing with inline text input
- Responsive design based on modern UI principles
- Template system for quick starts
- Save and load mind maps

## Tech Stack

- **Backend**: Node.js with Express
- **Frontend**: React 18
- **Styling**: CSS3 with modern design principles
- **API**: RESTful API for CRUD operations

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies for all parts of the application:

```bash
npm run install-all
```

3. Start the development servers:

```bash
npm run dev
```

This will start both the backend server (port 5000) and the React development server (port 3000).

### Manual Setup

If you prefer to set up each part manually:

#### Backend Setup

```bash
cd server
npm install
npm run dev
```

#### Frontend Setup

```bash
cd client
npm install
npm start
```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Click "Get started" or "Create Mind Map" to start creating
3. Click anywhere on the canvas to add a new node
4. Double-click on a node to edit its text
5. Drag nodes to reposition them
6. Click "Connect Nodes" and then click two nodes to connect them
7. Click on connections to delete them
8. Use the "Delete" button on nodes to remove them

## API Endpoints

### Mind Maps
- `GET /api/mindmaps` - Get all mind maps
- `GET /api/mindmaps/:id` - Get specific mind map with nodes and connections
- `POST /api/mindmaps` - Create new mind map
- `PUT /api/mindmaps/:id` - Update mind map
- `DELETE /api/mindmaps/:id` - Delete mind map

### Nodes
- `POST /api/nodes` - Create new node
- `PUT /api/nodes/:id` - Update node
- `DELETE /api/nodes/:id` - Delete node

### Connections
- `POST /api/connections` - Create connection between nodes
- `DELETE /api/connections/:id` - Delete connection

## Project Structure

```
mindmap-builder/
├── server/                 # Backend Node.js application
│   ├── index.js           # Main server file
│   └── package.json       # Backend dependencies
├── client/                # Frontend React application
│   ├── public/            # Static files
│   ├── src/               # React source code
│   │   ├── components/    # React components
│   │   ├── App.js         # Main App component
│   │   └── index.js       # Entry point
│   └── package.json       # Frontend dependencies
├── package.json           # Root package.json with scripts
└── README.md             # This file
```

## Development

The application uses a development setup with:
- Hot reloading for both frontend and backend
- Concurrently to run both servers simultaneously
- Proxy configuration to handle API calls

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
