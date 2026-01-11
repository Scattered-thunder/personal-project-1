import { Link } from 'react-router-dom'

export default function Register() {
  return (
    <section className="mx-auto w-full max-w-sm space-y-6">
      <header className="space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Register</h1>
        <p className="text-sm text-muted-foreground">Create your account to get started.</p>
      </header>
      <form className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">Name</label>
          <input id="name" type="text" className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-ring" placeholder="Jane Doe" />
        </div>
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">Email</label>
          <input id="email" type="email" className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-ring" placeholder="name@example.com" />
        </div>
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">Password</label>
          <input id="password" type="password" className="w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-ring" placeholder="••••••••" />
        </div>
        <button type="submit" className="w-full rounded-md bg-foreground px-3 py-2 text-background transition hover:opacity-90">Create account</button>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        Already have an account? <Link to="/login" className="underline">Login</Link>
      </p>
    </section>
  )
}
