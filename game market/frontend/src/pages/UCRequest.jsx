import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { ordersAPI } from '../api/axios'

const UCPackages = [
  { id: '60', label: '60 UC', price: 20 },
  { id: '325', label: '325 UC', price: 90 },
  { id: '660', label: '660 UC', price: 170 },
  { id: '1800', label: '1800 UC', price: 430 },
]

export default function UCRequest() {
  const { user } = useAuth()
  const [form, setForm] = useState({
    uid: '',
    nickname: '',
    phone: user?.phone || '',
    packageId: '60',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)
  const [error, setError] = useState(null)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSuccess(null)
    setError(null)
    setLoading(true)

    try {
      await ordersAPI.createUC({
        uid: form.uid,
        nickname: form.nickname,
        phone: form.phone,
        packageId: form.packageId,
      })
      setSuccess(
        'Your request has been created! We will contact you via WhatsApp soon. Payment information will be shared via WhatsApp.'
      )
      setForm((prev) => ({ ...prev, uid: '', nickname: '' }))
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create request')
    } finally {
      setLoading(false)
    }
  }

  const selectedPackage = UCPackages.find((p) => p.id === form.packageId)

  return (
    <div className="max-w-2xl mx-auto">
      <div className="pubg-gradient rounded-xl p-6 shadow-pubg-card mb-6">
        <h2 className="text-2xl font-bold mb-2 text-white">PUBG Mobile UC Topup Request</h2>
        <p className="text-zinc-200 text-sm">
          Payment information and entire process is done manually via WhatsApp. System does not display IBAN; admin team will contact you.
        </p>
      </div>

      <div className="bg-bg-card p-6 rounded-xl shadow-pubg-card border border-zinc-800">
        {success && (
          <div className="mb-4 p-3 rounded bg-green-500/20 border border-green-500/50 text-green-400 text-sm">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-4 p-3 rounded bg-red-500/20 border border-red-500/50 text-red-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1 text-zinc-300">PUBG UID</label>
              <input
                name="uid"
                type="text"
                value={form.uid}
                onChange={handleChange}
                required
                placeholder="E.g: 1234567890"
                className="w-full bg-bg border border-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary text-white"
              />
            </div>
            <div>
              <label className="block text-sm mb-1 text-zinc-300">PUBG Nickname</label>
              <input
                name="nickname"
                type="text"
                value={form.nickname}
                onChange={handleChange}
                required
                placeholder="Your in-game name"
                className="w-full bg-bg border border-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1 text-zinc-300">Your Phone Number</label>
            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="+90 5xx xxx xx xx"
              className="w-full bg-bg border border-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary text-white"
            />
            <p className="text-xs text-zinc-400 mt-1">
              This number is only used to reach you via WhatsApp.
            </p>
          </div>

          <div>
            <label className="block text-sm mb-1 text-zinc-300">UC Package</label>
            <select
              name="packageId"
              value={form.packageId}
              onChange={handleChange}
              className="w-full bg-bg border border-zinc-700 rounded px-3 py-2 text-sm focus:outline-none focus:border-primary text-white"
            >
              {UCPackages.map((pkg) => (
                <option key={pkg.id} value={pkg.id}>
                  {pkg.label} - {pkg.price}₺
                </option>
              ))}
            </select>
          </div>

          {selectedPackage && (
            <div className="p-4 rounded bg-bg-soft border border-zinc-700">
              <div className="flex justify-between items-center">
                <span className="text-zinc-300">Total Amount:</span>
                <span className="text-xl font-bold text-primary">{selectedPackage.price}₺</span>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-black font-semibold py-2 px-6 rounded hover:bg-primary-dark transition disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Create Request'}
          </button>
        </form>
      </div>
    </div>
  )
}
