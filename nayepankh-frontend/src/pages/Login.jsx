import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { FeatherMark } from '../components/Icons.jsx'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(username, password)
      navigate('/', { replace: true })
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setError('Incorrect username or password.')
      } else if (err.request && !err.response) {
        setError('Could not reach the server. Is the Spring Boot API running on localhost:8080?')
      } else {
        setError('Something went wrong while signing in. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-hero">
        <FeatherMark className="login-hero-mark" />
        <h1>Every wing counts.</h1>
        <p>
          NayePankh coordinates beneficiaries, volunteers, donation drives and
          distributions in one place &mdash; so help reaches the right people,
          on time.
        </p>
        <span className="login-hero-tagline">Community Management System</span>
      </div>

      <div className="login-panel">
        <div className="login-card">
          <h2>Welcome back</h2>
          <p>Sign in with your NayePankh account to continue.</p>

          {/* Test credentials helper text */}
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.5rem', marginBottom: '1rem' }}>
            <strong>Test Credentials:</strong> Use username <code>admin</code> and password <code>admin123</code>
          </p>

          {error && <div className="alert alert-error">{error}</div>}

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}