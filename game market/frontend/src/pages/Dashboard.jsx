import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { listingsAPI, ordersAPI } from '../api/axios'

export default function Dashboard() {
  const { user, refreshUser } = useAuth()
  const [myListings, setMyListings] = useState([])
  const [myOrders, setMyOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([listingsAPI.myListings(), ordersAPI.myOrders()])
      .then(([listRes, orderRes]) => {
        setMyListings(listRes.data)
        setMyOrders(orderRes.data)
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    refreshUser()
  }, [refreshUser])

  const statusLabel = (s) => {
    const map = { pending: 'Pending', active: 'Active', sold: 'Sold', rejected: 'Rejected' }
    return map[s] || s
  }

  const orderStatusLabel = (s) => {
    const map = {
      'İnceleniyor': 'Under Review',
      'İletişime Geçildi': 'Contacted',
      'Ödeme Bekleniyor': 'Awaiting Payment',
      'Tamamlandı': 'Completed',
    }
    return map[s] || s
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <div>
      <div className="pubg-gradient rounded-xl p-6 shadow-pubg-card mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-zinc-200">Welcome, {user?.email}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 mb-8">
        <div className="p-6 rounded-xl bg-bg-card border border-zinc-800">
          <h2 className="text-lg font-semibold text-white mb-2">Quick Actions</h2>
          <div className="space-y-2">
            <Link
              to="/uc"
              className="block w-full px-4 py-2 rounded bg-primary hover:bg-primary-dark text-black font-semibold text-center"
            >
              UC Topup Request
            </Link>
            <Link
              to="/listings/add"
              className="block w-full px-4 py-2 rounded bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-center"
            >
              Add Game Account Listing
            </Link>
          </div>
        </div>
        <div className="p-6 rounded-xl bg-bg-card border border-zinc-800">
          <h2 className="text-lg font-semibold text-white mb-2">Statistics</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-400">Total Listings:</span>
              <span className="text-white font-semibold">{myListings.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-400">UC Requests:</span>
              <span className="text-white font-semibold">{myOrders.length}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-lg font-semibold text-white mb-3">My UC Requests</h2>
        {myOrders.length === 0 ? (
          <div className="bg-bg-card p-4 rounded-xl border border-zinc-800">
            <p className="text-zinc-400 text-sm">No UC requests yet.</p>
            <Link to="/uc" className="mt-2 inline-block text-primary hover:underline text-sm">
              Create UC request →
            </Link>
          </div>
        ) : (
          <ul className="space-y-2">
            {myOrders.slice(0, 5).map((o) => (
              <li key={o.id} className="flex items-center justify-between py-2 px-3 rounded bg-bg-card border border-zinc-800">
                <div>
                  <span className="text-primary font-semibold">{o.packageLabel || 'UC Paketi'}</span>
                  <span className="text-zinc-400 mx-2">·</span>
                  <span className="text-zinc-300">{o.amount?.toFixed(2)}₺</span>
                </div>
                <span className="text-zinc-400 text-sm">{orderStatusLabel(o.status)}</span>
              </li>
            ))}
          </ul>
        )}
        {myOrders.length > 0 && (
          <Link to="/my-orders" className="mt-2 inline-block text-primary hover:underline text-sm">
            All my UC requests →
          </Link>
        )}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-white mb-3">My Listings</h2>
        {myListings.length === 0 ? (
          <div className="bg-bg-card p-4 rounded-xl border border-zinc-800">
            <p className="text-zinc-400 text-sm">No listings yet.</p>
            <Link to="/listings/add" className="mt-2 inline-block text-primary hover:underline text-sm">
              Add listing →
            </Link>
          </div>
        ) : (
          <ul className="space-y-2">
            {myListings.slice(0, 5).map((l) => (
              <li key={l.id} className="flex items-center justify-between py-2 px-3 rounded bg-bg-card border border-zinc-800">
                <Link to={`/listings/${l.id}`} className="text-primary hover:underline">
                  {l.title}
                </Link>
                <span className="text-zinc-400 text-sm">{statusLabel(l.status)} · ₺{l.price?.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}
        {myListings.length > 0 && (
          <Link to="/my-listings" className="mt-2 inline-block text-primary hover:underline text-sm">
            All my listings →
          </Link>
        )}
      </div>
    </div>
  )
}
