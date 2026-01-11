import { Link, NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import './App.css'

export default function App() {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-background">
        <div className="container mx-auto flex items-center justify-between py-4">
          <Link to={isAuthenticated ? "/home" : "/login"} className="text-lg font-semibold">Inventory Manager</Link>
          <nav className="flex items-center gap-6 text-sm">
            {isAuthenticated ? (
              <>
                <NavLink to="/home" className={({isActive}) => isActive ? 'font-medium text-foreground' : 'text-muted-foreground hover:text-foreground'}>Home</NavLink>
                <span className="text-muted-foreground">|</span>
                <span className="text-muted-foreground">{user?.name}</span>
                <button onClick={logout} className="text-muted-foreground hover:text-foreground">Logout</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={({isActive}) => isActive ? 'font-medium text-foreground' : 'text-muted-foreground hover:text-foreground'}>Login</NavLink>
                <NavLink to="/register" className={({isActive}) => isActive ? 'font-medium text-foreground' : 'text-muted-foreground hover:text-foreground'}>Register</NavLink>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="container mx-auto flex-1 py-8">
        <Outlet />
      </main>
      <footer className="border-t text-xs text-muted-foreground py-4">
        <div className="container mx-auto">© {new Date().getFullYear()} Inventory Manager</div>
      </footer>
    </div>
  )
}
