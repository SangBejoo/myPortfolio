'use client'

import { Layers } from 'lucide-react'
import { portfolioData, TechItem } from '@/data/portfolioData'

export function TechArsenalSection() {
  const categories: TechItem['category'][] = [
    'Languages',
    'Cloud & DevOps',
    'Databases & Cache',
    'Frameworks',
  ]

  return (
    <section id="arsenal" className="py-16 border-b border-apple-border">
      <div className="max-w-apple mx-auto px-4 sm:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-caption text-apple-text-secondary">
              <Layers size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Stack</span>
            </p>
            <h2 className="text-title1 font-medium text-apple-text">
              Technical stack
            </h2>
          </div>
          <p className="text-caption text-apple-text-secondary">
            Core stack for concurrency, memory efficiency, and distributed scale
          </p>
        </div>

        {/* Categorized Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat) => {
            const items = portfolioData.techStack.filter((t) => t.category === cat)
            return (
              <div
                key={cat}
                className="apple-card p-5 space-y-4"
              >
                <h3 className="text-caption font-medium text-apple-text border-b border-apple-border pb-2">
                  {cat}
                </h3>

                <ul className="space-y-3">
                  {items.map((tech) => (
                    <li
                      key={tech.name}
                      className="flex items-center justify-between gap-4 text-body"
                    >
                      <span className="font-normal text-apple-text">
                        {tech.name}
                      </span>
                      {tech.level && (
                        <span className="text-caption font-mono text-apple-text-tertiary text-right">
                          {tech.level}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
