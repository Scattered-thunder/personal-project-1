import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useAuth } from '@/contexts/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setError('')
    
    const success = login(email, password)
    if (success) {
      navigate('/home')
    } else {
      setError('Invalid email or password')
    }
  }

  return (
    <section className="mx-auto w-full max-w-sm space-y-6">
      <header className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Login</h1>
        <p className="text-sm text-muted-foreground">Access your account to manage inventory.</p>
        <p className="text-xs text-muted-foreground mt-2">Demo: user@example.com / password</p>
      </header>
      {error && (
        <div className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input 
            id="email" 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-ring" 
            placeholder="name@example.com"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <input 
            id="password" 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-ring" 
            placeholder="••••••••"
            required
          />
        </div>
        <button type="submit" className="w-full rounded-md bg-foreground px-3 py-2 text-background transition hover:opacity-90">Sign in</button>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        Don't have an account? <Link to="/register" className="underline">Register</Link>
      </p>
    </section>
  )
}
