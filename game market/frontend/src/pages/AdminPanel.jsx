import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminPanel() {
  const { isAdmin } = useAuth()

  if (!isAdmin) {
    return (
        <div className="text-red-400">You don't have permission to access this page.</div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary mb-6">Admin Panel</h1>
      <p className="text-zinc-400 mb-8">Access admin management pages.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          to="/admin/orders"
          className="p-6 rounded-xl bg-bg-card border border-zinc-800 hover:border-primary transition"
        >
          <h2 className="text-lg font-semibold text-white mb-2">UC Orders</h2>
          <p className="text-zinc-400 text-sm">View and manage UC topup requests</p>
        </Link>

        <Link
          to="/admin/users"
          className="p-6 rounded-xl bg-bg-card border border-zinc-800 hover:border-primary transition"
        >
          <h2 className="text-lg font-semibold text-white mb-2">Users</h2>
          <p className="text-zinc-400 text-sm">User list and balance management</p>
        </Link>

        <Link
          to="/admin/listings"
          className="p-6 rounded-xl bg-bg-card border border-zinc-800 hover:border-primary transition"
        >
          <h2 className="text-lg font-semibold text-white mb-2">Listings</h2>
          <p className="text-zinc-400 text-sm">Approve or reject listings</p>
        </Link>
      </div>
    </div>
  )
}
