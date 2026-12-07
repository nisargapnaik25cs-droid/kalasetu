
import { useState } from 'react'
import './App.css'
import Home from './Home'
import { apiRequest } from './api'

function App() {
  const [page, setPage] = useState('login')
  const [name, setName] = useState('')
  const [role, setRole] = useState('customer')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  if (page === 'home') {
  return (
    <Home
      onLogout={() => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setPage('login')
      }}
    />
  )
}

  const isRegister = page === 'register'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      if (isRegister) {
        await apiRequest('/auth/register', 'POST', {
          name,
          email,
          password,
          role
        })

        setMessage('Registration successful! Please login.')
        setPage('login')
      } else {
        const result = await apiRequest('/auth/login', 'POST', {
          email,
          password
        })

        localStorage.setItem('token', result.token)
        localStorage.setItem('user', JSON.stringify(result.user))

        setPage('home')
      }
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Kala<span>Setu</span></h1>
        <p className="subtitle">
          Welcome to the world of Indian crafts
        </p>

        <h2>
          {isRegister ? 'Create Account' : 'Login to your account'}
        </h2>

        <form onSubmit={handleSubmit}>
          {isRegister && (
            <>
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <label>Account Type</label>
              <select
                className="account-select"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="customer">Customer</option>
                <option value="artisan">Artisan</option>
              </select>
            </>
          )}

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading
              ? 'Please wait...'
              : isRegister
                ? 'Register'
                : 'Login'}
          </button>
        </form>

        {message && <p>{message}</p>}

        <p className="register-text">
          {isRegister
            ? 'Already have an account?'
            : "Don't have an account?"}
          {' '}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              setMessage('')
              setPage(isRegister ? 'login' : 'register')
            }}
          >
            {isRegister ? 'Login' : 'Register'}
          </a>
        </p>
      </div>
    </div>
  )
}

export default App
