'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { portfolioData } from '@/data/portfolioData'

export function Navbar({ onEnterRange }: { onEnterRange?: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'Overview', href: '#overview' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Arsenal', href: '#arsenal' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled ? 'apple-nav shadow-sm' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-apple mx-auto px-4 sm:px-8 h-12 flex items-center justify-between">
        {/* Monogram Brand */}
        <Link
          href="#overview"
          className="flex items-center gap-2 text-apple-text"
        >
          <span className="w-6 h-6 rounded-md bg-apple-text/5 flex items-center justify-center text-caption font-medium text-apple-text">
            SB
          </span>
          <span className="text-body font-medium text-apple-text">
            {portfolioData.profile.handle}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-caption text-apple-text-secondary hover:text-apple-text transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Action */}
        <div className="hidden sm:flex items-center gap-4">
          {onEnterRange && (
            <button
              onClick={onEnterRange}
              className="text-caption text-apple-text-secondary hover:text-apple-text transition-colors"
              title="Play the interactive 3D shooting-range portfolio"
            >
              Enter the range
            </button>
          )}
          <a
            href="mailto:ayubsubagiya@gmail.com"
            className="apple-btn-primary !h-8 !px-4 !text-caption"
          >
            <span>Get in touch</span>
            <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-md text-apple-text-secondary hover:text-apple-text transition-colors"
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden apple-nav px-4 py-4 space-y-1">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-body text-apple-text-secondary hover:text-apple-text py-2 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 space-y-2">
            {onEnterRange && (
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  onEnterRange()
                }}
                className="w-full h-10 rounded-lg border border-apple-border text-caption transition-colors"
              >
                Enter the range
              </button>
            )}
            <a
              href="mailto:ayubsubagiya@gmail.com"
              className="apple-btn-primary w-full !h-10 text-caption justify-center"
            >
              Get in touch
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
