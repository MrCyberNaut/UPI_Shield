import { AlertTriangle, CheckCircle } from "lucide-react"

export default function ProblemStatement() {
  return (
    <section className="relative overflow-hidden bg-black py-10 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/20 to-black" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-8 leading-tight">
          The Problem We're Solving
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Problem Side */}
          <div className="p-8 rounded-2xl border border-red-500/20 bg-black/40 backdrop-blur-sm">
            <div className="mb-6 w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Current UPI Vulnerabilities</h3>
            <p className="text-gray-300 leading-relaxed">
              While UPI has revolutionized payments in India, it's also become a major target for phishing, QR scams,
              and fake merchant accounts. Users currently lack any real-time trust indicator or fraud signal before
              transferring money.
            </p>
          </div>

          {/* Solution Side */}
          <div className="p-8 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm">
            <div className="mb-6 w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">UPI Shield Solution</h3>
            <p className="text-gray-300 leading-relaxed">
              UPI Shield introduces a predictive, trust-first security layer to prevent fraud before it happens — not
              after. Real-time trust scoring and AI-powered risk analysis empower users to make safer payment decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
