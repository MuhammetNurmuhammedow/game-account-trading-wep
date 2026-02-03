import { useEffect, useState } from 'react'
import { ordersAPI } from '../api/axios'

const statusLabel = (s) => {
  const map = {
    'İnceleniyor': 'Under Review',
    'İletişime Geçildi': 'Contacted',
    'Ödeme Bekleniyor': 'Awaiting Payment',
    'Tamamlandı': 'Completed',
  }
  return map[s] || s
}

export default function MyOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ordersAPI
      .myOrders()
      .then((res) => setOrders(res.data || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary" />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-primary mb-2">My UC Orders</h1>
      <p className="text-zinc-400 mb-6">Your PUBG Mobile UC topup requests.</p>

      <h2 className="text-lg font-semibold text-white mb-3">UC Requests</h2>
      {orders.length === 0 ? (
        <div className="bg-bg-card p-6 rounded-xl border border-zinc-800 text-center">
          <p className="text-zinc-400 mb-4">No UC orders yet.</p>
          <a
            href="/uc"
            className="inline-block px-4 py-2 rounded bg-primary text-black font-semibold hover:bg-primary-dark"
          >
            Create UC Request
          </a>
        </div>
      ) : (
        <ul className="space-y-3">
          {orders.map((o) => (
            <li
              key={o.id}
              className="p-4 rounded-xl bg-bg-card border border-zinc-800"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <span className="font-semibold text-primary text-lg">{o.packageLabel || 'UC Package'}</span>
                  <span className="text-zinc-400 mx-2">·</span>
                  <span className="text-zinc-300">{o.amount?.toFixed(2)}₺</span>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${
                  o.status === 'Tamamlandı' ? 'bg-green-500/20 text-green-400' :
                  o.status === 'Ödeme Bekleniyor' ? 'bg-yellow-500/20 text-yellow-400' :
                  o.status === 'İletişime Geçildi' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-zinc-700 text-zinc-300'
                }`}>
                  {statusLabel(o.status)}
                </span>
              </div>
              <div className="text-sm text-zinc-400 space-y-1">
                <div>UID: <span className="text-zinc-300">{o.uid}</span></div>
                <div>Nickname: <span className="text-zinc-300">{o.nickname}</span></div>
                <div>Date: <span className="text-zinc-300">{new Date(o.createdAt).toLocaleString('en-US')}</span></div>
              </div>
              {o.adminNote && (
                <div className="mt-3 p-2 rounded bg-bg-soft text-zinc-300 text-sm">
                  <span className="text-zinc-500">Admin Note: </span>
                  {o.adminNote}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
