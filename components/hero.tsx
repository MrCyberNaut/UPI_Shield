import { Iphone } from "./iphone"
import { AppMockup } from "./app-mockup"
import { ArrowRight, AlertTriangle, CheckCircle, Shield } from "lucide-react"

export default function Hero() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/20 to-black animate-gradient-shift" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl opacity-30 animate-pulse-slow" />
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl opacity-20 animate-pulse-slower" />
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-emerald-400/15 rounded-full blur-3xl opacity-25 animate-pulse-slow" />

      <div className="absolute top-10 left-1/4 w-1 h-1 bg-white rounded-full opacity-60" />
      <div className="absolute top-20 right-1/4 w-1 h-1 bg-white rounded-full opacity-40" />
      <div className="absolute bottom-1/3 right-10 w-1 h-1 bg-white rounded-full opacity-50" />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-sm hover:border-emerald-500/50 transition-all duration-300">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span className="text-sm text-white font-medium">New: Our AI integration just landed</span>
        </div>

        <h1 className="text-6xl md:text-7xl font-bold text-white text-center mb-6 max-w-4xl leading-tight">
          UPI Shield – Secure Your Payments, Detect Fraud Instantly
        </h1>

        <p className="text-lg text-gray-300 text-center max-w-2xl mb-12 leading-relaxed">
          With UPI Shield, protect yourself from fraud. Get real-time scam detection, verify sender authenticity, and
          transact with confidence. From daily payments to large transfers, enjoy the security and peace of mind you
          deserve.
        </p>

        <button className="mb-16 inline-flex items-center gap-2 px-8 py-3 rounded-full bg-emerald-400 hover:bg-emerald-500 text-black font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-emerald-500/50">
          Download App
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Left Column - Payment Successful Card */}
            <div className="flex flex-col gap-4">
              <div className="p-6 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm hover:border-emerald-500/40 hover:bg-black/60 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 hover:scale-105 group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-400/20 flex items-center justify-center group-hover:animate-pulse">
                    <div className="w-8 h-8 rounded-full bg-emerald-400 flex items-center justify-center">
                      <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
                <h3 className="text-white font-semibold mb-2">Payment Successful</h3>
                <p className="text-gray-400 text-sm">
                  Your booking is confirmed! Get ready to hit the road with Tripzy.
                </p>
              </div>
            </div>

            {/* Center Column - iPhone */}
            <div className="flex justify-center">
              <Iphone src="/images/design-mode/image_2025-10-25_031530603_v7ipgn.png">
              
              </Iphone>
            </div>

            {/* Right Column - Scam Detected & Sender Safe Cards */}
            <div className="flex flex-col gap-4">
              <div className="p-4 rounded-xl border border-red-500/30 bg-red-950/20 backdrop-blur-sm flex items-center justify-between hover:border-red-500/50 hover:bg-red-950/30 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/10 hover:scale-105 group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 group-hover:animate-pulse">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Scam Detected</p>
                    <p className="text-red-400 text-xs">Suspicious Activity</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm hover:border-emerald-500/40 hover:bg-black/60 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/10 hover:scale-105 group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center group-hover:animate-pulse">
                    <Shield className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Sender Safe</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 flex rounded-full bg-emerald-500/20 items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    </div>
                    <p className="text-sm text-green-500">Money transferred successfully!</p>
                  </div>
                  <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
