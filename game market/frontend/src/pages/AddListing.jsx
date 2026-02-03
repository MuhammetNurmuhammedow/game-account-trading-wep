import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { listingsAPI } from '../api/axios'

export default function AddListing() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [game, setGame] = useState('')
  const [price, setPrice] = useState('')
  const [description, setDescription] = useState('')
  const [image, setImage] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const formData = new FormData()
    formData.append('title', title)
    formData.append('game', game)
    formData.append('price', String(price))
    formData.append('description', description)
    if (image) formData.append('image', image)
    try {
      await listingsAPI.create(formData)
      navigate('/my-listings', { replace: true })
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create listing')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-bold text-amber-400 mb-6">Add Listing</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded bg-red-900/50 border border-red-700 text-red-200 text-sm">
            {error}
          </div>
        )}
        <div>
          <label className="block text-sm text-slate-400 mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 rounded bg-slate-800 border border-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Game</label>
          <input
            type="text"
            value={game}
            onChange={(e) => setGame(e.target.value)}
            placeholder="E.g: Valorant, LoL, PUBG"
            className="w-full px-4 py-2 rounded bg-slate-800 border border-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Price (₺)</label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-4 py-2 rounded bg-slate-800 border border-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none"
            required
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full px-4 py-2 rounded bg-slate-800 border border-slate-600 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none resize-none"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
            className="w-full text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-amber-500 file:text-slate-900 file:font-medium"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-900 font-medium disabled:opacity-50"
        >
          {loading ? 'Submitting...' : 'Submit Listing'}
        </button>
      </form>
      <p className="mt-3 text-slate-500 text-sm">Listing will be published after admin approval.</p>
    </div>
  )
}
