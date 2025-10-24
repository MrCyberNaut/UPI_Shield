import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import About from "@/components/about"
import Features from "@/components/features"
import ProblemStatement from "@/components/problem-statement"
import HowItWorks from "@/components/how-it-works"
import OnchainPrototype from "@/components/onchain-prototype"
import ChallengesNextSteps from "@/components/challenges-next-steps"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <Features />
      <ProblemStatement />
      <HowItWorks />
      <OnchainPrototype />
      <ChallengesNextSteps />
      <Footer />
    </main>
  )
}
