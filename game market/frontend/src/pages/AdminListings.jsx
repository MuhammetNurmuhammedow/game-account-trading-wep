import { useEffect, useState } from 'react'
import { adminAPI } from '../api/axios'

export default function AdminListings() {
  const [listings, setListings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadListings()
  }, [])

  const loadListings = async () => {
    try {
      const res = await adminAPI.pendingListings()
      setListings(res.data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (id) => {
    try {
      await adminAPI.approveListing(id)
      setListings((prev) => prev.filter((l) => l.id !== id))
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to approve')
    }
  }

  const handleReject = async (id) => {
    try {
      await adminAPI.rejectListing(id)
      setListings((prev) => prev.filter((l) => l.id !== id))
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to reject')
    }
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
      <h1 className="text-2xl font-bold text-primary mb-6">Pending Listings</h1>

      {listings.length === 0 ? (
        <div className="bg-bg-card p-6 rounded-xl border border-zinc-800 text-center">
          <p className="text-zinc-400">No pending listings.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {listings.map((l) => (
            <div key={l.id} className="p-4 rounded-xl bg-bg-card border border-zinc-800">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-lg mb-2">{l.title}</h3>
                  <div className="text-sm text-zinc-400 space-y-1">
                    <div>Game: <span className="text-zinc-300">{l.game}</span></div>
                    {l.rank && <div>Rank: <span className="text-zinc-300">{l.rank}</span></div>}
                    {l.level && <div>Level: <span className="text-zinc-300">{l.level}</span></div>}
                    {l.skinCount && <div>Skin Count: <span className="text-zinc-300">{l.skinCount}</span></div>}
                    <div>Price: <span className="text-primary font-semibold">{l.price?.toFixed(2)}₺</span></div>
                    {l.description && (
                      <div className="mt-2 text-zinc-300">{l.description}</div>
                    )}
                  </div>
                  {l.imagePath && (
                    <img
                      src={l.imagePath}
                      alt={l.title}
                      className="mt-3 max-w-xs rounded border border-zinc-800"
                    />
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleApprove(l.id)}
                    className="px-4 py-2 rounded bg-green-500 hover:bg-green-600 text-white font-semibold text-sm"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(l.id)}
                    className="px-4 py-2 rounded bg-red-500 hover:bg-red-600 text-white font-semibold text-sm"
                  >
                    Reject
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
