import CryptoJS from 'crypto-js';

export class Block {
  constructor(index, timestamp, data, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.data = data;
    this.previousHash = previousHash;
    this.hash = this.calculateHash();
  }

  calculateHash() {
    return CryptoJS.SHA256(
      this.index +
      this.previousHash +
      this.timestamp +
      JSON.stringify(this.data)
    ).toString();
  }
}

export class Blockchain {
  constructor() {
    this.chain = [];
    this.apiUrl = 'http://localhost:3001/api';
  }

  createGenesisBlock() {
    return new Block(0, new Date().toISOString(), {
      name: "Genesis Block",
      serialNumber: "0000-0000-0000-0000",
      purchaseDate: new Date().toISOString().split('T')[0],
      description: "The first block in the DeviceChain"
    }, "0");
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  async addBlock(data) {
    const newBlock = new Block(
      this.chain.length,
      new Date().toISOString(),
      data,
      this.getLatestBlock().hash
    );
    
    try {
      const response = await fetch(`${this.apiUrl}/blockchain/block`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          index: newBlock.index,
          timestamp: newBlock.timestamp,
          data: newBlock.data,
          previousHash: newBlock.previousHash,
          hash: newBlock.hash
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to save block to server');
      }
      
      this.chain.push(newBlock);
      return newBlock;
    } catch (error) {
      console.error('Error adding block:', error);
      throw error;
    }
  }

  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      if (currentBlock.hash !== currentBlock.calculateHash()) {
        return false;
      }

      if (currentBlock.previousHash !== previousBlock.hash) {
        return false;
      }
    }
    return true;
  }

  getChain() {
    return this.chain;
  }

  async loadFromServer() {
    try {
      const response = await fetch(`${this.apiUrl}/blockchain`);
      
      if (!response.ok) {
        throw new Error('Failed to load blockchain from server');
      }
      
      const chainData = await response.json();
      
      if (chainData.length === 0) {
        // No data on server, create genesis block
        const genesisBlock = this.createGenesisBlock();
        await this.addBlock(genesisBlock.data);
        return;
      }
      
      // Reconstruct Block objects from server data
      this.chain = chainData.map(blockData => {
        const block = new Block(
          blockData.index,
          blockData.timestamp,
          blockData.data,
          blockData.previousHash
        );
        // Use the stored hash instead of recalculating
        block.hash = blockData.hash;
        return block;
      });
    } catch (error) {
      console.error('Failed to load blockchain from server:', error);
      // Fallback to genesis block if loading fails
      this.chain = [this.createGenesisBlock()];
    }
  }

  async clearBlockchain() {
    try {
      const response = await fetch(`${this.apiUrl}/blockchain`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        throw new Error('Failed to clear blockchain on server');
      }
      
      // Add genesis block after clearing
      const genesisBlock = this.createGenesisBlock();
      await this.addBlock(genesisBlock.data);
    } catch (error) {
      console.error('Error clearing blockchain:', error);
      throw error;
    }
  }
}
