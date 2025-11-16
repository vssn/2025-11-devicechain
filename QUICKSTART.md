# DeviceChain - Quick Start Guide

## First Time Setup

1. **Install frontend dependencies**
   ```bash
   npm install
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

## Running the Application

You need to run both the backend and frontend servers:

### Terminal 1 - Backend Server
```bash
npm run server:dev
```
- Server will start on `http://localhost:3001`
- SQLite database will be created automatically at `server/blockchain.db`

### Terminal 2 - Frontend App
```bash
npm run dev
```
- App will start on `http://localhost:5173`
- Open this URL in your browser

## Using the Application

1. **Add an Item**
   - Fill in the form on the left
   - Required: Item Name, Serial Number, Purchase Date
   - Optional: Description
   - Click "Add to Blockchain"

2. **View Blockchain**
   - All blocks are displayed on the right
   - Newest items appear at the top
   - Each block shows its unique hash

3. **Clear Blockchain**
   - Click the "Clear" button in the Blockchain Status card
   - Confirm the action
   - This will reset to just the genesis block

## Troubleshooting

### Backend won't start
- Make sure no other process is using port 3001
- Check if all dependencies are installed: `cd server && npm install`

### Frontend shows "Failed to load blockchain"
- Make sure the backend server is running
- Check the backend is running on `http://localhost:3001`

### Changes not appearing
- Refresh your browser
- Check the browser console for errors

## Database Location

The SQLite database is stored at:
```
server/blockchain.db
```

To reset the database, you can:
1. Use the "Clear" button in the UI, or
2. Delete the `blockchain.db` file and restart the server
