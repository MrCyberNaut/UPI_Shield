"use client"

import { Shield, Zap, Eye } from "lucide-react"

export default function Features() {
  const features = [
    {
      title: "Decentralized Trust Score (DTS)",
      description:
        "Each user's transaction behavior, complaint history, and network interactions help generate a dynamic trust profile stored on-chain for transparency and verifiability.",
      icon: Shield,
    },
    {
      title: "AI Risk Analysis Engine",
      description:
        "Machine learning analyzes transaction metadata — frequency, amount, counterpart identity, and historical anomalies — to flag or delay high-risk transfers.",
      icon: Zap,
    },
    {
      title: "User-facing Shield Status UI",
      description:
        "A lightweight, real-time interface to visualize risk, trust levels, and dispute history before approving UPI payments.",
      icon: Eye,
    },
  ]

  return (
    <section id="features" className="relative overflow-hidden bg-black py-8 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/20 to-black" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-40 left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">Key Features</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <div
                key={idx}
                className="p-6 md:p-8 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm"
              >
                <div className="mb-4 w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-emerald-400" />
                </div>

                <h3 className="text-lg md:text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-sm md:text-base text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
