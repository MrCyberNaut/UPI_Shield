import { Database, Brain, Shield } from "lucide-react"

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Transaction Behavior Logged On-Chain",
      description: "Each UPI transaction contributes to a transparent, tamper-proof record on the Base blockchain.",
      icon: Database,
    },
    {
      number: "02",
      title: "AI Model Scores Trust in Real Time",
      description: "Risk scores are calculated instantly based on behavioral and metadata patterns.",
      icon: Brain,
    },
    {
      number: "03",
      title: "Users See a Shield Score Before Sending",
      description: "A friendly visual alert helps users decide whether to proceed or delay payment.",
      icon: Shield,
    },
  ]

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-black py-10 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/20 to-black" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-40 left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">How UPI Shield Works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon
            return (
              <div key={idx} className="p-6 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm">
                <div className="mb-6 w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-emerald-400" />
                </div>
                <div className="text-3xl font-bold text-emerald-400 mb-4">{step.number}</div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-300 leading-relaxed">{step.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
