import { useState, useEffect } from 'react'
import { Blockchain } from './blockchain'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Link, CheckCircle2, Trash2 } from 'lucide-react'

// Initialize blockchain
const blockchain = new Blockchain()

function App() {
  const [formData, setFormData] = useState({
    name: '',
    serialNumber: '',
    purchaseDate: '',
    description: ''
  })
  const [chain, setChain] = useState([])
  const [submittedItem, setSubmittedItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load blockchain from server on mount
  useEffect(() => {
    loadBlockchain()
  }, [])

  const loadBlockchain = async () => {
    try {
      setLoading(true)
      setError(null)
      await blockchain.loadFromServer()
      setChain([...blockchain.getChain()])
    } catch (err) {
      setError('Failed to load blockchain from server')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      setError(null)
      // Add new block to blockchain
      const newBlock = await blockchain.addBlock(formData)
      
      // Update chain display
      setChain([...blockchain.getChain()])
      
      // Show confirmation
      setSubmittedItem(newBlock)
      
      // Reset form
      setFormData({
        name: '',
        serialNumber: '',
        purchaseDate: '',
        description: ''
      })

      // Clear confirmation after 3 seconds
      setTimeout(() => {
        setSubmittedItem(null)
      }, 3000)
    } catch (err) {
      setError('Failed to add item to blockchain')
      console.error(err)
    }
  }

  const handleClearBlockchain = async () => {
    if (window.confirm('Are you sure you want to clear the entire blockchain? This cannot be undone.')) {
      try {
        setError(null)
        await blockchain.clearBlockchain()
        setChain([...blockchain.getChain()])
        setSubmittedItem(null)
      } catch (err) {
        setError('Failed to clear blockchain')
        console.error(err)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading blockchain...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2 flex items-center justify-center gap-2">
            <Link className="h-8 w-8" />
            DeviceChain
          </h1>
          <p className="text-slate-600">Secure blockchain-based item registry (Server-side storage)</p>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
            <p className="text-sm font-medium text-red-900">{error}</p>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {/* Registration Form */}
          <Card>
            <CardHeader>
              <CardTitle>Register New Item</CardTitle>
              <CardDescription>
                Add an item to the blockchain to create a permanent, verifiable record
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Item Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., MacBook Pro 16-inch"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="serialNumber">Serial Number *</Label>
                  <Input
                    id="serialNumber"
                    name="serialNumber"
                    value={formData.serialNumber}
                    onChange={handleInputChange}
                    placeholder="e.g., ABC123XYZ789"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="purchaseDate">Purchase Date *</Label>
                  <Input
                    id="purchaseDate"
                    name="purchaseDate"
                    type="date"
                    value={formData.purchaseDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Additional details about the item..."
                    rows={4}
                  />
                </div>

                <Button type="submit" className="w-full">
                  Add to Blockchain
                </Button>
              </form>

              {submittedItem && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md flex items-start gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-green-900">Item added successfully!</p>
                    <p className="text-xs text-green-700 mt-1 font-mono break-all">
                      Hash: {submittedItem.hash}
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Blockchain Display */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Blockchain Status</CardTitle>
                    <CardDescription>
                      Total blocks: {chain.length} | Valid: {blockchain.isChainValid() ? '✓' : '✗'}
                    </CardDescription>
                  </div>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={handleClearBlockchain}
                    className="flex items-center gap-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    Clear
                  </Button>
                </div>
              </CardHeader>
            </Card>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {chain.slice().reverse().map((block, idx) => (
                <Card key={block.index} className={block.index === 0 ? 'border-amber-300 bg-amber-50' : ''}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">
                        Block #{block.index}
                      </CardTitle>
                      {block.index === 0 && (
                        <span className="text-xs bg-amber-200 text-amber-900 px-2 py-1 rounded">
                          Genesis
                        </span>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div>
                      <p className="font-semibold text-slate-700">Item:</p>
                      <p className="text-slate-900">{block.data.name}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-700">Serial Number:</p>
                      <p className="text-slate-900 font-mono text-xs">{block.data.serialNumber}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-700">Purchase Date:</p>
                      <p className="text-slate-900">{block.data.purchaseDate}</p>
                    </div>
                    {block.data.description && (
                      <div>
                        <p className="font-semibold text-slate-700">Description:</p>
                        <p className="text-slate-900">{block.data.description}</p>
                      </div>
                    )}
                    <div className="pt-2 border-t">
                      <p className="font-semibold text-slate-700 text-xs">Hash:</p>
                      <p className="text-slate-600 font-mono text-xs break-all">{block.hash}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-700 text-xs">Previous Hash:</p>
                      <p className="text-slate-600 font-mono text-xs break-all">{block.previousHash}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-700 text-xs">Timestamp:</p>
                      <p className="text-slate-600 text-xs">{new Date(block.timestamp).toLocaleString()}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
