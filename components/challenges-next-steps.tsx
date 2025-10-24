import { ArrowRight } from "lucide-react"

export default function ChallengesNextSteps() {
  return (
    <section className="relative overflow-hidden bg-black py-12 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/20 to-black" />

      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="absolute top-20 right-10 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-40 left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-12 leading-tight">
          Where We're Stuck (and What's Next)
        </h2>

        <div className="max-w-3xl mx-auto mb-8">
          <div className="p-6 md:p-8 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm">
            <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-4">
              Since UPI is government-controlled and tightly integrated with NPCI systems, the key challenges ahead are:
            </p>
            <ul className="space-y-3 text-sm md:text-base text-gray-300">
              <li className="flex gap-3">
                <span className="text-emerald-400 font-bold flex-shrink-0">•</span>
                <span>Simulating and testing UPI flows in a safe dev environment</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-400 font-bold flex-shrink-0">•</span>
                <span>Choosing a stack compatible with both AI risk analysis and blockchain logging</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-400 font-bold flex-shrink-0">•</span>
                <span>Integrating risk scoring without breaking the native UPI user experience</span>
              </li>
              <li className="flex gap-3">
                <span className="text-emerald-400 font-bold flex-shrink-0">•</span>
                <span>Navigating potential compliance or regulatory hurdles early</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="max-w-2xl mx-auto p-6 md:p-8 rounded-2xl border border-emerald-500/20 bg-black/40 backdrop-blur-sm text-center">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-3">Join Us in Building UPI Shield</h3>
          <p className="text-sm md:text-base text-gray-300 mb-6">
            We're seeking collaborators, mentors, and domain experts to refine the next stage of UPI Shield.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://twitter.com/sawant_arnav"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-emerald-400 hover:bg-emerald-500 text-black font-semibold transition-colors text-sm md:text-base"
            >
              @sawant_arnav
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com/furiyash"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-emerald-400 hover:bg-emerald-500 text-black font-semibold transition-colors text-sm md:text-base"
            >
              @furiyash
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com/UPI_Shield"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-emerald-400 hover:bg-emerald-500 text-black font-semibold transition-colors text-sm md:text-base"
            >
              @UPI_Shield
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
