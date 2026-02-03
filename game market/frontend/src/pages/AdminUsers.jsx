import { useEffect, useState } from 'react'
import { adminAPI } from '../api/axios'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingBalance, setEditingBalance] = useState(null)
  const [newBalance, setNewBalance] = useState('')

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = async () => {
    try {
      const res = await adminAPI.users()
      setUsers(res.data.users || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleBalanceUpdate = async (userId) => {
    try {
      await adminAPI.updateUserBalance(userId, parseFloat(newBalance))
      setEditingBalance(null)
      setNewBalance('')
      loadUsers()
    } catch (err) {
      alert(err.response?.data?.error || 'Bakiye güncellenemedi')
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
      <h1 className="text-2xl font-bold text-primary mb-6">Users</h1>

      <div className="overflow-x-auto border border-zinc-800 rounded-lg">
        <table className="min-w-full text-sm">
          <thead className="bg-bg-soft">
            <tr>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Email</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Phone</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Role</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Balance</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Registration Date</th>
              <th className="px-4 py-3 border-b border-zinc-800 text-left text-zinc-300">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-bg-soft/70">
                <td className="px-4 py-3 border-b border-zinc-800 text-zinc-300">{u.email}</td>
                <td className="px-4 py-3 border-b border-zinc-800 text-zinc-300">{u.phone}</td>
                <td className="px-4 py-3 border-b border-zinc-800">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      u.role === 'admin' ? 'bg-primary/20 text-primary' : 'bg-zinc-700 text-zinc-300'
                    }`}
                  >
                    {u.role === 'admin' ? 'Admin' : 'User'}
                  </span>
                </td>
                <td className="px-4 py-3 border-b border-zinc-800">
                  {editingBalance === u.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={newBalance}
                        onChange={(e) => setNewBalance(e.target.value)}
                        className="w-24 bg-bg border border-zinc-700 rounded px-2 py-1 text-xs text-white"
                        placeholder={u.balance}
                      />
                      <button
                        onClick={() => handleBalanceUpdate(u.id)}
                        className="px-2 py-1 text-xs rounded bg-primary text-black font-semibold hover:bg-primary-dark"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setEditingBalance(null)
                          setNewBalance('')
                        }}
                        className="px-2 py-1 text-xs rounded bg-zinc-700 text-white hover:bg-zinc-600"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-primary font-semibold">{u.balance?.toFixed(2) || '0.00'}₺</span>
                      <button
                        onClick={() => {
                          setEditingBalance(u.id)
                          setNewBalance(u.balance || '0')
                        }}
                        className="px-2 py-1 text-xs rounded bg-zinc-700 text-white hover:bg-zinc-600"
                      >
                        Edit
                      </button>
                    </div>
                  )}
                </td>
                <td className="px-4 py-3 border-b border-zinc-800 text-zinc-400 text-xs">
                  {new Date(u.createdAt).toLocaleDateString('en-US')}
                </td>
                <td className="px-4 py-3 border-b border-zinc-800">
                  {u.phone && (
                    <a
                      href={`https://wa.me/${u.phone.replace(/^0/, '+90').replace(/\s/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block px-2 py-1 text-xs rounded bg-green-500 text-white font-semibold hover:bg-green-400"
                    >
                      WhatsApp
                    </a>
                  )}
                </td>
              </tr>
            ))}
            {users.length === 0 && !loading && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-zinc-400 text-sm">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
