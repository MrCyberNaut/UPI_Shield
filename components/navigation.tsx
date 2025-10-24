"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image src="/upi-shield-logo.png" alt="UPI Shield Logo" width={32} height={32} className="w-8 h-8" />
            <span className="font-bold text-lg text-foreground">UPI Shield</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="#about" className="text-sm text-muted-foreground">
              About
            </Link>
            <Link href="#features" className="text-sm text-muted-foreground">
              Features
            </Link>
            <Link href="#how-it-works" className="text-sm text-muted-foreground">
              How It Works
            </Link>
            <Link href="#prototype" className="text-sm text-muted-foreground">
              Prototype
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button className="px-6 py-2 text-sm font-medium text-foreground border border-border rounded-full">
              Learn More
            </button>
            <button className="px-6 py-2 text-sm font-medium text-white bg-primary rounded-full">Get Started</button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="#about" className="block px-4 py-2 text-sm text-muted-foreground">
              About
            </Link>
            <Link href="#features" className="block px-4 py-2 text-sm text-muted-foreground">
              Features
            </Link>
            <Link href="#how-it-works" className="block px-4 py-2 text-sm text-muted-foreground">
              How It Works
            </Link>
            <Link href="#prototype" className="block px-4 py-2 text-sm text-muted-foreground">
              Prototype
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
