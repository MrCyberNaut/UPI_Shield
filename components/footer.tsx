export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-emerald-500/20 py-8 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/10 to-black -z-10" />

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        <p className="text-base md:text-lg font-semibold text-white mb-2">
          Built for the future of trust in Indian payments
        </p>
        <p className="text-xs md:text-sm text-gray-400">&copy; 2025 UPI Shield. All rights reserved.</p>
      </div>
    </footer>
  )
}
