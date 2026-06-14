import React, { createContext, useContext, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

const STORAGE_KEY = 'nayepankh.auth'

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  })

  const login = async (username, password) => {
    const token = btoa(`${username}:${password}`)

    // Verify the credentials against a protected endpoint before
    // committing to them, since the backend uses HTTP Basic auth
    // and will accept any well-formed header until it's checked.
    await api.get('/beneficiaries/all', {
      headers: { Authorization: `Basic ${token}` },
    })

    const session = { username, token }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    setAuth(session)
    return session
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setAuth(null)
  }

  return (
    <AuthContext.Provider value={{ auth, login, logout, isAuthenticated: !!auth }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export { STORAGE_KEY }
