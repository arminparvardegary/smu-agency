import React from 'react'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-midnight shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-3xl font-bold font-heading text-sand tracking-wide">
            SMU
          </Link>
          <div className="flex gap-8">
            <Link href="/" className="text-eggshell hover:text-sand transition-colors font-medium">
              Home
            </Link>
            <Link href="/methodology" className="text-eggshell hover:text-sand transition-colors font-medium">
              Methodology
            </Link>
            <Link href="/services" className="text-eggshell hover:text-sand transition-colors font-medium">
              Services
            </Link>
            <Link href="/pricing" className="text-eggshell hover:text-sand transition-colors font-medium">
              Pricing
            </Link>
            <Link href="/contact" className="text-eggshell hover:text-sand transition-colors font-medium">
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
