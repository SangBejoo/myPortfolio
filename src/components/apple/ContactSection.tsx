'use client'

import { useState } from 'react'
import { Mail, Copy, Check, Linkedin, Github, FileText } from 'lucide-react'
import { portfolioData } from '@/data/portfolioData'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('ayubsubagiya@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-16">
      <div className="max-w-apple mx-auto px-4 sm:px-8">
        <div className="apple-card-elevated p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6">
          <div className="space-y-2">
            <h2 className="text-title1 font-medium text-apple-text">
              Contact
            </h2>
            <p className="text-subhead text-apple-text-secondary max-w-lg mx-auto leading-relaxed">
              Backend engineering, distributed microservices, and GCP cloud work. Email is fastest.
            </p>
          </div>

          {/* Email Box */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <div className="flex items-center gap-2 px-4 h-10 rounded-lg bg-white border border-apple-border text-body text-apple-text">
              <span>ayubsubagiya@gmail.com</span>
              <button
                onClick={handleCopyEmail}
                className="p-1 rounded text-apple-text-secondary hover:text-apple-text transition-colors"
                title="Copy email address"
                aria-label="Copy email"
              >
                {copied ? <Check size={16} strokeWidth={1.5} /> : <Copy size={16} strokeWidth={1.5} />}
              </button>
            </div>

            <a
              href="mailto:ayubsubagiya@gmail.com"
              className="apple-btn-primary w-full sm:w-auto"
            >
              <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Send email</span>
            </a>
          </div>

          {/* Secondary Channels */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-apple-border text-caption text-apple-text-secondary">
            <a
              href="https://linkedin.com/in/ayub-subagiya"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-apple-text transition-colors"
            >
              <Linkedin size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <span aria-hidden="true">•</span>

            <a
              href="https://github.com/sangbejoo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-apple-text transition-colors"
            >
              <Github size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <span aria-hidden="true">•</span>

            <a
              href={portfolioData.profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-apple-text transition-colors"
            >
              <FileText size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>{portfolioData.profile.resumeLabel ?? 'Resume'}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
