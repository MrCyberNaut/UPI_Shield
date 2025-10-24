import { Blocks, Code2, FileText } from "lucide-react"

export default function OnchainPrototype() {
  return (
    <section id="prototype" className="relative overflow-hidden bg-black py-10 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/20 to-black" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-40 right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Prototype Preview – Onchain Trust Simulation
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Currently live on Base Testnet — demonstrates decentralized trust score recording.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left - Features */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Blocks className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2">Base Blockchain</h3>
                  <p className="text-sm text-gray-300">All transactions recorded immutably on Base testnet</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <Code2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2">Smart Contracts</h3>
                  <p className="text-sm text-gray-300">Automated trust scoring and verification logic</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2">Transparent Audit Trail</h3>
                  <p className="text-sm text-gray-300">Complete transaction history visible on-chain</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Dashboard Preview */}
          <div className="p-8 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-white text-lg">Shield Dashboard</h3>
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-sm text-gray-400 mb-2">Trust Score</div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full w-4/5 bg-emerald-400"></div>
                    </div>
                    <span className="font-bold text-white">98.5%</span>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-sm text-gray-400 mb-2">Recent Transactions</div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white">Transaction #1</span>
                      <span className="text-emerald-400">✓ Verified</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white">Transaction #2</span>
                      <span className="text-emerald-400">✓ Verified</span>
                    </div>
                  </div>
                </div>

                <button className="w-full py-3 bg-emerald-400 text-black font-semibold rounded-lg hover:bg-emerald-500 transition-colors">
                  View on BaseScan
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
