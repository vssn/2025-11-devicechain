import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize SQLite database
const db = new Database(join(__dirname, 'blockchain.db'));

// Create table if it doesn't exist
db.exec(`
  CREATE TABLE IF NOT EXISTS blocks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    block_index INTEGER NOT NULL UNIQUE,
    timestamp TEXT NOT NULL,
    data TEXT NOT NULL,
    previous_hash TEXT NOT NULL,
    hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// API Routes

// Get entire blockchain
app.get('/api/blockchain', (req, res) => {
  try {
    const blocks = db.prepare('SELECT * FROM blocks ORDER BY block_index ASC').all();
    
    const blockchain = blocks.map(block => ({
      index: block.block_index,
      timestamp: block.timestamp,
      data: JSON.parse(block.data),
      previousHash: block.previous_hash,
      hash: block.hash
    }));
    
    res.json(blockchain);
  } catch (error) {
    console.error('Error fetching blockchain:', error);
    res.status(500).json({ error: 'Failed to fetch blockchain' });
  }
});

// Add a new block
app.post('/api/blockchain/block', (req, res) => {
  try {
    const { index, timestamp, data, previousHash, hash } = req.body;
    
    if (index === undefined || !timestamp || !data || previousHash === undefined || !hash) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const stmt = db.prepare(`
      INSERT INTO blocks (block_index, timestamp, data, previous_hash, hash)
      VALUES (?, ?, ?, ?, ?)
    `);
    
    stmt.run(index, timestamp, JSON.stringify(data), previousHash, hash);
    
    res.status(201).json({ 
      success: true, 
      block: { index, timestamp, data, previousHash, hash } 
    });
  } catch (error) {
    console.error('Error adding block:', error);
    res.status(500).json({ error: 'Failed to add block' });
  }
});

// Clear blockchain (reset to empty)
app.delete('/api/blockchain', (req, res) => {
  try {
    db.prepare('DELETE FROM blocks').run();
    res.json({ success: true, message: 'Blockchain cleared' });
  } catch (error) {
    console.error('Error clearing blockchain:', error);
    res.status(500).json({ error: 'Failed to clear blockchain' });
  }
});

// Validate blockchain integrity
app.get('/api/blockchain/validate', (req, res) => {
  try {
    const blocks = db.prepare('SELECT * FROM blocks ORDER BY block_index ASC').all();
    
    if (blocks.length === 0) {
      return res.json({ valid: true, message: 'Blockchain is empty' });
    }
    
    for (let i = 1; i < blocks.length; i++) {
      const currentBlock = blocks[i];
      const previousBlock = blocks[i - 1];
      
      if (currentBlock.previous_hash !== previousBlock.hash) {
        return res.json({ 
          valid: false, 
          message: `Block ${currentBlock.block_index} has invalid previous hash` 
        });
      }
    }
    
    res.json({ valid: true, message: 'Blockchain is valid' });
  } catch (error) {
    console.error('Error validating blockchain:', error);
    res.status(500).json({ error: 'Failed to validate blockchain' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`DeviceChain backend server running on http://localhost:${PORT}`);
  console.log(`Database location: ${join(__dirname, 'blockchain.db')}`);
});
