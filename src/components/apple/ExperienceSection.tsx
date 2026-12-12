'use client'

import Image from 'next/image'
import { Briefcase } from 'lucide-react'
import { portfolioData } from '@/data/portfolioData'

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 border-b border-apple-border">
      <div className="max-w-apple mx-auto px-4 sm:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-caption text-apple-text-secondary">
              <Briefcase size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Career</span>
            </p>
            <h2 className="text-title1 font-medium text-apple-text">
              Experience & training
            </h2>
          </div>
          <p className="text-caption text-apple-text-secondary">
            Production work at Erlangga and Blue Bird, plus Bangkit cloud cohort
          </p>
        </div>

        {/* Experience Cards */}
        <div className="space-y-4">
          {portfolioData.experiences.map((exp) => (
            <div
              key={exp.company}
              className="apple-card p-5 sm:p-6 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-4">
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-white border border-apple-border shrink-0">
                    <Image
                      src={exp.logo}
                      alt={exp.company}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                  <div>
                    <h3 className="text-subhead font-medium text-apple-text">
                      {exp.role}
                    </h3>
                    <div className="text-caption text-apple-text-secondary">
                      {exp.company}
                    </div>
                  </div>
                </div>

                <span className="text-caption tabular-nums text-apple-text-tertiary self-start sm:self-center">
                  {exp.period}
                </span>
              </div>

              <p className="text-body text-apple-text-secondary leading-relaxed">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                      className="px-2 py-1 rounded-md bg-apple-surface-subtle border border-apple-border text-caption text-apple-text-secondary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
