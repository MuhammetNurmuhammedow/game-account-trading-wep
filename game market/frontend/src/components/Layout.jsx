import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Layout() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/listings')
  }

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      <header className="bg-bg-soft border-b border-zinc-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-primary hover:text-primary-dark">
            GamePazar
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/listings" className="text-zinc-300 hover:text-primary text-sm">
              Listings
            </Link>
            <Link to="/uc" className="text-zinc-300 hover:text-primary text-sm">
              UC Topup
            </Link>
            <Link to="/other-games" className="text-zinc-300 hover:text-primary text-sm">
              Other Games
            </Link>
            {user ? (
              <>
                <Link to="/dashboard" className="text-zinc-300 hover:text-primary text-sm">
                  Dashboard
                </Link>
                <Link to="/listings/add" className="text-zinc-300 hover:text-primary text-sm">
                  Add Listing
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="text-primary hover:text-primary-dark font-semibold text-sm">
                    Admin
                  </Link>
                )}
                <span className="text-zinc-400 text-xs px-2">
                  {user.email}
                </span>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-3 py-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-sm">
                  Login
                </Link>
                <Link to="/register" className="px-3 py-1.5 rounded bg-primary hover:bg-primary-dark text-black text-sm font-semibold">
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>
      <footer className="bg-bg-soft border-t border-zinc-800 py-4 text-center text-zinc-500 text-sm">
        GamePazar © Game Account Marketplace & UC Topup Service
      </footer>
    </div>
  )
}
