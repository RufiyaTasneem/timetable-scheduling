import { SchedulingParametersForm } from "@/components/scheduling-parameters-form"

export default function AdminScheduling() {
  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">Timetable Scheduling System</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Configure your institution's parameters to generate optimized class schedules
            </p>
          </div>
          <SchedulingParametersForm />
        </div>
      </div>
    </main>
  )
}
