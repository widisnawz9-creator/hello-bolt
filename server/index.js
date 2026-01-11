import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// Health check endpoint
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    timestamp: Date.now(),
    message: 'Hello Bolt Backend is running!'
  })
})

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'Hello Bolt API',
    version: '1.0.0',
    endpoints: ['/api/status']
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📡 Status endpoint: http://localhost:${PORT}/api/status`)
})
