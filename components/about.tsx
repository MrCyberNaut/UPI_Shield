import { Shield } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-black py-8 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/20 to-black" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl opacity-20" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">What is UPI Shield?</h2>

        <div className="mb-4 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-sm">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span className="text-sm text-white font-medium">Trust-based Security Layer</span>
        </div>

        <p className="text-base md:text-lg text-gray-300 leading-relaxed">
          UPI Shield is a conceptual framework to add a real-time, trust-based security layer over India's UPI
          infrastructure. It aims to proactively prevent fraud and social engineering scams by introducing a reputation
          score and risk-based transaction alerts. This solution empowers users to make safer payment decisions,
          especially in peer-to-peer transfers where trust and fraud risks are critical concerns.
        </p>
      </div>
    </section>
  )
}
