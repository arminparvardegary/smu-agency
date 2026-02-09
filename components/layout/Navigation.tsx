'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Button from '../ui/Button'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-eggshell shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold font-heading text-midnight hover:text-gulf-blue transition-colors">
              SMU Agency
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-700 hover:text-gulf-blue font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-eggshell transition-colors"
          >
            <svg className="w-6 h-6 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? <path d="M6 18L18 6M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-6 space-y-4">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="block py-2 text-gray-700" onClick={() => setIsOpen(false)}>
                {link.name}
              </a>
            ))}
            <Button variant="primary" size="sm" className="w-full">Get Started</Button>
          </div>
        )}
      </div>
    </nav>
  )
}
