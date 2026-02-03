import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { listingsAPI } from '../api/axios'
import { useAuth } from '../context/AuthContext'

const API_BASE = ''

export default function ListingDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(true)
  const [buying, setBuying] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    listingsAPI
      .getById(id)
      .then((res) => setListing(res.data))
      .catch(() => setListing(null))
      .finally(() => setLoading(false))
  }, [id])

  const handleBuy = async () => {
    if (!user) {
      navigate('/login', { state: { from: { pathname: `/listings/${id}` } } })
      return
    }
    setError('')
    setBuying(true)
    try {
      await listingsAPI.buy(id)
      setListing((prev) => (prev ? { ...prev, status: 'sold' } : null))
    } catch (err) {
      setError(err.response?.data?.error || 'Purchase failed')
    } finally {
      setBuying(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-500" />
      </div>
    )
  }
  if (!listing) {
    return (
      <div className="text-slate-400">
        Listing not found. <Link to="/listings" className="text-amber-400 hover:underline">Back to listings</Link>
      </div>
    )
  }

  const canBuy = user && listing.status === 'active' && listing.sellerId !== user.id

  return (
    <div className="max-w-2xl">
      <Link to="/listings" className="text-slate-400 hover:text-amber-400 text-sm mb-4 inline-block">
        ← Back to listings
      </Link>
      <div className="rounded-xl bg-slate-800 border border-slate-700 overflow-hidden">
        <div className="aspect-video bg-slate-700">
          {listing.imagePath ? (
            <img
              src={API_BASE + listing.imagePath}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-500">No image</div>
          )}
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-white">{listing.title}</h1>
              <p className="text-slate-400">{listing.game}</p>
            </div>
            <p className="text-2xl font-bold text-amber-400">₺{listing.price?.toFixed(2)}</p>
          </div>
          <p className="mt-4 text-slate-300 whitespace-pre-wrap">{listing.description || '—'}</p>
          <p className="mt-2 text-slate-500 text-sm">
            Status: {listing.status === 'active' ? 'Active' : listing.status === 'sold' ? 'Sold' : listing.status}
          </p>
          {error && (
            <div className="mt-3 p-3 rounded bg-red-900/50 border border-red-700 text-red-200 text-sm">
              {error}
            </div>
          )}
          {canBuy && (
            <button
              onClick={handleBuy}
              disabled={buying}
              className="mt-4 w-full py-2.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-900 font-medium disabled:opacity-50"
            >
              {buying ? 'Processing...' : 'Buy Now'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
