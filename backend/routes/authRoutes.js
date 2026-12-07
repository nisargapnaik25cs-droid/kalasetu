console.log('AUTH ROUTES LOADED')
const express = require('express')
const router = express.Router()

const { registerUser, loginUser } = require('../controllers/authController')

// Register a new user
router.post('/register', (req, res, next) => {
  console.log('REGISTER ROUTE HIT')
  next()
}, registerUser)

// Login an existing user
router.post('/login', loginUser)

module.exports = router