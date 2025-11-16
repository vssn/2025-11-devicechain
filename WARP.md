# DeviceChain - Warp Documentation

## Project Overview
A blockchain-based item registry application that allows users to register items (name, serial number, purchase date, description) and store them in an immutable blockchain with unique cryptographic hashes.

## Current State
- **Date**: 2025-11-11
- **Status**: Complete with server-side SQLite persistence
- **Node Version**: v22.12.0
- **npm Version**: 10.9.0
- **Storage**: SQLite database on backend server

## Technology Stack
### Frontend
- **React**: 18.3.1
- **Build Tool**: Vite 6.0.3
- **UI Framework**: Tailwind CSS 3.4.17
- **UI Components**: shadcn/ui (custom components)
- **Blockchain**: Custom implementation using crypto-js (SHA-256)
- **Icons**: lucide-react

### Backend
- **Runtime**: Node.js
- **Framework**: Express 4.21.2
- **Database**: SQLite (better-sqlite3 11.8.1)
- **CORS**: cors 2.8.5

## Project Structure
```
2025-11-devicechain/
├── src/                     # Frontend source
│   ├── components/
│   │   └── ui/              # shadcn/ui components
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── input.jsx
│   │       ├── label.jsx
│   │       └── textarea.jsx
│   ├── lib/
│   │   └── utils.js         # Utility functions (cn helper)
│   ├── blockchain.js        # Blockchain client implementation
│   ├── App.jsx              # Main application component
│   ├── main.jsx             # React entry point
│   └── index.css            # Tailwind CSS with custom variables
├── server/                  # Backend server
│   ├── index.js             # Express server with SQLite
│   ├── package.json         # Server dependencies
│   ├── blockchain.db        # SQLite database (created on first run)
│   └── .gitignore           # Server gitignore
├── index.html               # HTML entry point
├── package.json             # Frontend dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── .gitignore               # Git ignore rules
├── README.md                # Project documentation
└── WARP.md                  # This file
```
## Available Commands

### Development
```bash
# Terminal 1 - Start backend server
npm run server:dev   # Start backend with auto-reload on http://localhost:3001

# Terminal 2 - Start frontend
npm run dev          # Start Vite dev server on http://localhost:5173
```

### Production
```bash
npm run server       # Start backend server
npm run build        # Build frontend for production
npm run preview      # Preview production build
```

### Linting
```bash
npm run lint         # Run ESLint
```

### First Time Setup
```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd server
npm install
cd ..
```

## Blockchain Implementation Details

### Block Structure
Each block contains:
- `index`: Position in the chain
- `timestamp`: ISO timestamp when block was created
- `data`: Item information (name, serialNumber, purchaseDate, description)
- `previousHash`: Hash of the previous block
- `hash`: SHA-256 hash of current block data

### Blockchain Features
- **Genesis Block**: Automatically created on first server run
- **Chain Validation**: Real-time validation ensures integrity
- **Immutability**: Any tampering invalidates the chain
- **Unique Hashes**: Each item gets a cryptographically unique identifier
- **Server-side Persistence**: Blockchain data saved to SQLite database
- **Clear Functionality**: Reset blockchain to genesis block with confirmation dialog
- **Multi-client Support**: Blockchain shared across all connected clients

## UI Components

### Form (Left Panel)
- Item Name input (required)
- Serial Number input (required)
- Purchase Date picker (required)
- Description textarea (optional)
- Submit button with success feedback

### Blockchain Display (Right Panel)
- Status card showing total blocks and validity
- Clear button to reset blockchain (with confirmation)
- Scrollable list of all blocks (newest first)
- Genesis block highlighted in amber
- Each block shows:
  - Item details
  - Hash and previous hash
  - Timestamp

## API Endpoints

### Backend Server (http://localhost:3001/api)
- `GET /blockchain` - Retrieve entire blockchain
- `POST /blockchain/block` - Add new block
- `DELETE /blockchain` - Clear blockchain
- `GET /blockchain/validate` - Validate blockchain integrity
- `GET /health` - Server health check

## Notes
- Project uses shadcn/ui styling conventions (CSS variables for theming)
- Path alias `@/` configured to point to `./src`
- Blockchain data persists in SQLite database on the backend
- Running in WSL Ubuntu environment
- Database file: `server/blockchain.db`
- Backend and frontend must both be running for the app to work

## Future Enhancements
- Export/import blockchain data (JSON download/upload)
- Search and filter functionality
- Proof of work implementation
- User authentication and ownership tracking
- Real-time updates with WebSockets
- QR code generation for items
- Data backup and restore functionality

## Recent Changes
### 2025-11-11 - Server-side Storage
- Migrated from localStorage to server-side SQLite database
- Created Express backend server with RESTful API
- Implemented SQLite database schema for blockchain storage
- Updated frontend to use async API calls
- Added loading states and error handling
- Blockchain now shared across multiple clients
- Added health check and validation endpoints

### 2025-11-11 - Initial localStorage Implementation
- Added localStorage persistence for blockchain data
- Implemented storage methods
- Added "Clear Blockchain" button with confirmation dialog
- Blockchain survived page refreshes
