'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Download, Github, Linkedin, MapPin, CheckCircle2 } from 'lucide-react'
import { portfolioData } from '@/data/portfolioData'

export function Hero() {
  const [photoIdx, setPhotoIdx] = useState(0)

  return (
    <section id="overview" className="pt-24 sm:pt-32 pb-16 border-b border-apple-border">
      <div className="max-w-apple mx-auto px-4 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Typographic Content Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Status */}
            <div className="flex items-center gap-2 text-caption text-apple-text-secondary">
              <span className="w-2 h-2 rounded-full bg-apple-green" aria-hidden="true" />
              <span>Staff Web Programmer</span>
              <span className="text-apple-text-tertiary" aria-hidden="true">•</span>
              <span className="text-apple-text">Penerbit Erlangga</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-title1 sm:text-largeTitle font-medium text-apple-text leading-tight">
                {portfolioData.profile.name}
              </h1>
              <p className="text-title3 sm:text-title2 text-apple-blue font-normal">
                {portfolioData.profile.role}
              </p>
            </div>

            {/* Concise Bio */}
            <p className="text-subhead text-apple-text-secondary max-w-2xl leading-relaxed">
              {portfolioData.profile.bio}
            </p>

            {/* Location & Quick Meta */}
            <div className="flex flex-wrap items-center gap-4 text-caption text-apple-text-secondary">
              <span className="flex items-center gap-2">
                <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                {portfolioData.profile.location}
              </span>
              <span aria-hidden="true">•</span>
              <span className="flex items-center gap-2">
                <CheckCircle2 size={16} strokeWidth={1.5} aria-hidden="true" />
                Open to backend roles
              </span>
              <span aria-hidden="true">•</span>
              <a
                href="https://github.com/sangbejoo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-apple-text transition-colors"
              >
                <Github size={16} strokeWidth={1.5} aria-hidden="true" />
                GitHub
              </a>
              <span aria-hidden="true">•</span>
              <a
                href="https://linkedin.com/in/ayub-subagiya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-apple-text transition-colors"
              >
                <Linkedin size={16} strokeWidth={1.5} aria-hidden="true" />
                LinkedIn
              </a>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a href="#projects" className="apple-btn-primary">
                <span>View projects</span>
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>

              <a
                href={portfolioData.profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-btn-secondary"
              >
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{portfolioData.profile.resumeLabel ?? 'Download CV'}</span>
              </a>
            </div>
          </div>

          {/* Compact Photo Card Column */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-appleCard overflow-hidden border border-apple-border bg-apple-surface shadow-md group">
              <Image
                src={portfolioData.profile.photos[photoIdx].src}
                alt={portfolioData.profile.photos[photoIdx].label}
                fill
                className="object-cover object-top"
                priority
              />
            </div>

            {/* Photo toggle */}
            <div className="flex gap-2 mt-4" role="tablist" aria-label="Photo">
              {portfolioData.profile.photos.map((p, idx) => (
                <button
                  key={p.src}
                  role="tab"
                  aria-selected={photoIdx === idx}
                  onClick={() => setPhotoIdx(idx)}
                  className={`px-3 py-1 rounded-lg text-caption transition-colors border ${
                    photoIdx === idx
                      ? 'bg-apple-text text-white border-apple-text'
                      : 'border-apple-border text-apple-text-secondary hover:text-apple-text'
                  }`}
                >
                  {idx === 0 ? 'Formal' : 'Field'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Compact Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-apple-border">
          {portfolioData.profile.stats.map((stat) => (
            <div key={stat.label} className="space-y-1">
              <div className="text-title2 font-medium tabular-nums text-apple-text">{stat.value}</div>
              <div className="text-caption text-apple-text-secondary">
                {stat.label}
                {stat.detail ? <span className="text-apple-text-tertiary"> · {stat.detail}</span> : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
