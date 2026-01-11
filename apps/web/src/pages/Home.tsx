import { useAuth } from '@/contexts/AuthContext'

export default function Home() {
  const { user } = useAuth()

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Welcome back, {user?.name}!</h1>
      <p className="text-muted-foreground">This is your inventory management dashboard. You're successfully authenticated.</p>
    </section>
  )
}
