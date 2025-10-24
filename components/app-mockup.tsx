import { Shield, Lock, Zap, CheckCircle } from "lucide-react"

export function AppMockup() {
  return (
    <div className="w-full h-full bg-gradient-to-b from-black via-slate-900 to-black rounded-[55px] overflow-hidden flex flex-col">
      {/* Status Bar */}
      <div className="bg-black px-6 py-3 flex justify-between items-center text-white text-xs font-semibold">
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-white rounded-full" />
          <div className="w-1 h-1 bg-white rounded-full" />
        </div>
      </div>

      {/* Header */}
      <div className="bg-gradient-to-b from-slate-900 to-black px-6 py-6 border-b border-emerald-500/20">
        <h2 className="text-2xl font-bold text-white mb-1">UPI Shield</h2>
        <p className="text-xs text-gray-400">Secure Payments</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {/* Trust Score Card */}
        <div className="rounded-2xl border border-emerald-500/30 bg-black/60 backdrop-blur-sm p-5">
          <p className="text-xs text-gray-400 mb-3">Trust Score</p>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-4xl font-bold text-emerald-400">98</span>
            <span className="text-lg text-gray-400">/100</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-400">
            <CheckCircle className="w-3 h-3" />
            <span>Verified</span>
          </div>
        </div>

        {/* Last Transaction */}
        <div className="rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm p-5">
          <p className="text-xs text-gray-400 mb-4">Last Transaction</p>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-gray-500">Amount</p>
              <p className="text-lg font-semibold text-white">₹ 2,500</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Receiver</p>
              <p className="text-sm text-emerald-400">Riya Patel</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Status</p>
              <p className="text-sm text-emerald-400">✓ Verified</p>
            </div>
          </div>
        </div>

        {/* Security Features */}
        <div className="rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-white">Biometric Lock</span>
            </div>
            <div className="w-8 h-5 bg-emerald-500/30 rounded-full flex items-center justify-end pr-1">
              <div className="w-3 h-3 bg-emerald-400 rounded-full" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-white">Fraud Detection</span>
            </div>
            <div className="w-8 h-5 bg-emerald-500/30 rounded-full flex items-center justify-end pr-1">
              <div className="w-3 h-3 bg-emerald-400 rounded-full" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-white">On-Chain Logging</span>
            </div>
            <div className="w-8 h-5 bg-emerald-500/30 rounded-full flex items-center justify-end pr-1">
              <div className="w-3 h-3 bg-emerald-400 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
