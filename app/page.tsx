import { LoginPortal } from "@/components/login-portal"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Timetable Scheduling System</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Access your portal to manage schedules and leave requests
            </p>
          </div>
          <LoginPortal />
        </div>
      </div>
    </main>
  )
}
