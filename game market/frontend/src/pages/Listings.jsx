import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listingsAPI } from '../api/axios'
import { useAuth } from '../context/AuthContext'

const API_BASE = ''

export default function Listings() {
  const { user } = useAuth()
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    listingsAPI
      .list()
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
      <h1 className="text-2xl font-bold text-amber-400 mb-6">Game Account Listings</h1>
      {list.length === 0 ? (
        <p className="text-slate-400">No active listings yet.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((item) => (
            <Link
              key={item.id}
              to={`/listings/${item.id}`}
              className="block p-4 rounded-xl bg-slate-800 border border-slate-700 hover:border-amber-500/50 transition"
            >
              <div className="aspect-video bg-slate-700 rounded-lg overflow-hidden mb-3">
                {item.imagePath ? (
                  <img
                    src={API_BASE + item.imagePath}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 text-sm">
                    No image
                  </div>
                )}
              </div>
              <h3 className="font-semibold text-white truncate">{item.title}</h3>
              <p className="text-slate-400 text-sm">{item.game}</p>
              <p className="text-amber-400 font-semibold mt-1">₺{item.price?.toFixed(2)}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
