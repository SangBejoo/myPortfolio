'use client'

import { ArrowUp } from 'lucide-react'
import { portfolioData } from '@/data/portfolioData'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-apple-border bg-apple-surface-subtle py-10 text-caption text-apple-text-tertiary">
      <div className="max-w-apple mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span>© {new Date().getFullYear()} {portfolioData.profile.name}</span>
          <span className="hidden sm:inline">•</span>
          <span>Staff Web Programmer @ Penerbit Erlangga</span>
        </div>

        <div className="flex items-center gap-4">
          <span>Backend · Cloud · Distributed systems</span>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1 rounded-md bg-apple-text/5 hover:bg-apple-text/10 text-apple-text-secondary hover:text-apple-text transition-colors"
            aria-label="Scroll back to top"
          >
            <span>Top</span>
            <ArrowUp size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
