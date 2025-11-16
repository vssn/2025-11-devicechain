# DeviceChain

A blockchain-based item registry application built with React, Vite, shadcn/ui, and a Node.js/SQLite backend.

## Features

- **Item Registration**: Register items with name, serial number, purchase date, and description
- **Blockchain Storage**: Each item is stored as a block in a blockchain with SHA-256 hashing
- **Unique Verification**: Each block contains a unique hash based on its data and the previous block
- **Visual Chain Display**: View the entire blockchain with all registered items
- **Chain Validation**: Real-time validation of blockchain integrity

## Technology Stack

### Frontend
- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Styling
- **shadcn/ui**: UI component library
- **crypto-js**: SHA-256 hashing for blockchain
- **lucide-react**: Icons

### Backend
- **Node.js**: Runtime environment
- **Express**: Web framework
- **SQLite (better-sqlite3)**: Database for blockchain storage
- **CORS**: Cross-origin resource sharing

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Install frontend dependencies:
```bash
npm install
```

2. Install backend dependencies:
```bash
cd server
npm install
cd ..
```

3. Start the backend server (in one terminal):
```bash
npm run server:dev
```

4. Start the frontend development server (in another terminal):
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

**Note**: Both the backend and frontend servers must be running for the application to work.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Architecture

### Client-Server Model

The application uses a client-server architecture:

- **Frontend (React)**: Handles UI and blockchain logic (hashing)
- **Backend (Express + SQLite)**: Stores blockchain data persistently
- **API Communication**: RESTful API for blockchain operations

### API Endpoints

- `GET /api/blockchain` - Retrieve the entire blockchain
- `POST /api/blockchain/block` - Add a new block
- `DELETE /api/blockchain` - Clear the blockchain
- `GET /api/blockchain/validate` - Validate blockchain integrity
- `GET /api/health` - Server health check

## How It Works

### Blockchain Implementation

Each item you register becomes a block in the blockchain:

1. **Genesis Block**: The first block is automatically created when the app starts
2. **New Blocks**: When you submit an item, a new block is created with:
   - Index (position in chain)
   - Timestamp
   - Item data (name, serial number, purchase date, description)
   - Previous block's hash
   - Current block's hash (SHA-256 of all the above)

3. **Chain Integrity**: The blockchain validates itself by ensuring:
   - Each block's hash is correctly calculated
   - Each block's previousHash matches the actual previous block's hash

### Why Blockchain?

Using blockchain for item registry provides:
- **Immutability**: Once an item is registered, its record cannot be altered without invalidating the entire chain
- **Traceability**: Each item has a verifiable connection to all previous items
- **Unique Identity**: Each item receives a unique cryptographic hash
- **Persistent Storage**: Data stored in SQLite database on the server
- **Multi-client Support**: Blockchain is shared across all connected clients

## Project Structure

```
devicechain/
├── src/                 # Frontend source
│   ├── components/
│   │   └── ui/          # shadcn/ui components
│   ├── lib/
│   │   └── utils.js     # Utility functions
│   ├── blockchain.js    # Blockchain client implementation
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── server/              # Backend server
│   ├── index.js         # Express server with SQLite
│   ├── package.json     # Server dependencies
│   └── blockchain.db    # SQLite database (auto-created)
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Available Scripts

### Frontend
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Backend
- `npm run server` - Start backend server
- `npm run server:dev` - Start backend with auto-reload

## Future Enhancements

Potential features to add:
- Export/import blockchain data (JSON)
- Search and filter items
- Proof of work implementation
- User authentication and ownership tracking
- Real-time updates with WebSockets
- QR code generation for items
- Data backup and restore
