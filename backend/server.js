
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const artisanRoutes = require('./routes/artisanRoutes')
const productRoutes = require('./routes/productRoutes')
const orderRoutes = require('./routes/orderRoutes')
const learningRoutes = require('./routes/learningRoutes')
const collaborationRoutes = require('./routes/collaborationRoutes')
const reviewRoutes = require('./routes/reviewRoutes')
const searchRoutes = require('./routes/searchRoutes')
const culturalRoutes = require('./routes/culturalRoutes')
const adminRoutes = require('./routes/adminRoutes')
const eventRoutes = require('./routes/eventRoutes')
const growthRoutes = require('./routes/growthRoutes')
const protect = require('./middleware/authMiddleware')
const authorize = require('./middleware/roleMiddleware')
const app = express()

app.use(cors())
app.use(express.json())
app.use((req, res, next) => {
  console.log('REQUEST RECEIVED:', req.method, req.originalUrl)
  next()
})
app.use('/api/auth', authRoutes)
app.use('/api/artisans', artisanRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/learning', learningRoutes)
app.use('/api/collaborations', collaborationRoutes)
app.use('/api/reviews', reviewRoutes)
app.use('/api/search', searchRoutes)
app.use('/api/cultural', culturalRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/growth', growthRoutes)
// Test route
app.get('/', (req, res) => {
  res.send('Welcome to KalaSetu Backend!')
})
app.get('/api/protected', protect, (req, res) => {
  res.json({
    message: 'Welcome! You are successfully authenticated.',
    user: req.user
  })
})
app.get('/api/admin', protect, authorize('admin'), (req, res) => {
  res.json({
    message: 'Welcome to the KalaSetu Admin Dashboard!'
  })
})
// Connect database and start server
const startServer = async () => {
  await connectDB()

  const PORT = process.env.PORT || 5000

  app.listen(PORT, () => {
    console.log(`KalaSetu server running on port ${PORT}`)
  })
}

startServer()
