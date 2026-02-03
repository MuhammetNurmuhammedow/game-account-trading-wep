import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await register({ email, password, phone })
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12">
      <div className="pubg-gradient rounded-xl p-6 shadow-pubg-card mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Sign Up</h1>
        <p className="text-zinc-200 text-sm">Join GamePazar</p>
      </div>
      <div className="bg-bg-card p-6 rounded-xl shadow-pubg-card border border-zinc-800">
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded bg-red-500/20 border border-red-500/50 text-red-400 text-sm">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm text-zinc-300 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded bg-bg border border-zinc-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-white"
              required
            />
            <p className="text-xs text-zinc-400 mt-1">Use a valid email service (Gmail, Hotmail, etc.)</p>
          </div>
          <div>
            <label className="block text-sm text-zinc-300 mb-1">Password (min 6 characters)</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded bg-bg border border-zinc-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-white"
              minLength={6}
              required
            />
          </div>
          <div>
            <label className="block text-sm text-zinc-300 mb-1">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+90 5xx xxx xx xx"
              className="w-full px-4 py-2 rounded bg-bg border border-zinc-700 focus:border-primary focus:ring-1 focus:ring-primary outline-none text-white"
              required
            />
            <p className="text-xs text-zinc-400 mt-1">Required for WhatsApp communication</p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded bg-primary hover:bg-primary-dark text-black font-semibold disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>
        <p className="mt-4 text-zinc-400 text-sm text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}
