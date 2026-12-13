
import { Activity, Eye, BrainCircuit } from 'lucide-react'

function App() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold tracking-tight">
        NeuroChallenge
      </h1>

      <p className="mt-4 text-slate-400">
        Cognitive & Behavioral Analytics Platform
      </p>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center gap-3">
          <Activity size={32} />
          <span>EEG Analytics</span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <Eye size={32} />
          <span>Eye Tracking</span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <BrainCircuit size={32} />
          <span>AI-Assisted Reports</span>
        </div>
      </div>
    </main>
  )
}

export default App
