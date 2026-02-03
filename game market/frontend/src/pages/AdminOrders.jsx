import { useEffect, useState } from 'react'
import { adminAPI } from '../api/axios'

const statusOptions = ['Under Review', 'Contacted', 'Awaiting Payment', 'Completed']

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    try {
      const res = await adminAPI.orders()
      setOrders(res.data.orders || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (orderId, status) => {
    try {
      await adminAPI.updateOrder(orderId, { status })
      loadOrders()
    } catch (err) {
      alert(err.response?.data?.error || 'Güncellenemedi')
    }
  }

  const buildWhatsAppLink = (phone, order) => {
    const internationalPhone = phone.replace(/^0/, '+90').replace(/\s/g, '')
    const text = encodeURIComponent(
      `Hello, I'm contacting you about your UC request from GamePazar.\n\n` +
        `UID: ${order.uid}\nNickname: ${order.nickname}\nPackage: ${order.packageLabel}\nStatus: ${order.status}`
    )
    return `https://wa.me/${internationalPhone}?text=${text}`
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
      <h1 className="text-2xl font-bold text-primary mb-6">UC Orders</h1>

      <div className="overflow-x-auto border border-zinc-800 rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-bg-soft">
            <tr>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Date</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">UID</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Nickname</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Phone</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Package</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Price</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Status</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-bg-soft/70">
                <td className="px-4 py-3 border-b border-zinc-800 text-zinc-300">
                  {new Date(o.createdAt).toLocaleString('en-US')}
                </td>
                <td className="px-4 py-3 border-b border-zinc-800 text-zinc-300">{o.uid}</td>
                <td className="px-4 py-3 border-b border-zinc-800 text-zinc-300">{o.nickname}</td>
                <td className="px-4 py-3 border-b border-zinc-800 text-zinc-300">{o.phone || o.userPhone}</td>
                <td className="px-4 py-3 border-b border-zinc-800 text-zinc-300">{o.packageLabel}</td>
                <td className="px-4 py-3 border-b border-zinc-800 text-primary font-semibold">{o.amount}₺</td>
                <td className="px-4 py-3 border-b border-zinc-800">
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o.id, e.target.value)}
                    className="bg-bg border border-zinc-700 rounded px-2 py-1 text-xs text-white"
                  >
                    {statusOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3 border-b border-zinc-800">
                  <a
                    href={buildWhatsAppLink(o.phone || o.userPhone, o)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block px-2 py-1 text-xs rounded bg-green-500 text-white font-semibold hover:bg-green-400"
                  >
                    WhatsApp
                  </a>
                </td>
              </tr>
            ))}
            {orders.length === 0 && !loading && (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-zinc-400 text-sm">
                  No orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
