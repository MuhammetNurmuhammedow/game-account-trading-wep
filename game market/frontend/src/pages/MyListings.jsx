import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listingsAPI } from '../api/axios'

const API_BASE = ''

const statusLabel = (s) => {
  const map = { pending: 'Pending', active: 'Active', sold: 'Sold', rejected: 'Rejected' }
  return map[s] || s
}

export default function MyListings() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    listingsAPI
      .myListings()
      .then((res) => setList(res.data))
      .catch(() => setList([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-amber-500" />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-amber-400 mb-6">My Listings</h1>
      {list.length === 0 ? (
        <p className="text-slate-400">You haven't added any listings yet. <Link to="/listings/add" className="text-amber-400 hover:underline">Add listing</Link></p>
      ) : (
        <div className="space-y-4">
          {list.map((item) => (
            <Link
              key={item.id}
              to={`/listings/${item.id}`}
              className="flex gap-4 p-4 rounded-xl bg-slate-800 border border-slate-700 hover:border-amber-500/50 transition"
            >
              <div className="w-24 h-24 flex-shrink-0 bg-slate-700 rounded-lg overflow-hidden">
                {item.imagePath ? (
                  <img src={API_BASE + item.imagePath} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">No image</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-white truncate">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.game}</p>
                <p className="text-amber-400 font-semibold">₺{item.price?.toFixed(2)} · {statusLabel(item.status)}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
