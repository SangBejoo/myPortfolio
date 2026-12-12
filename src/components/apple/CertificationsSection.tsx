'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Award, ExternalLink, X, ArrowUpRight } from 'lucide-react'
import { portfolioData, CertificationData } from '@/data/portfolioData'

export function CertificationsSection() {
  const [activeCert, setActiveCert] = useState<CertificationData | null>(null)

  return (
    <section id="certifications" className="py-16 border-b border-apple-border">
      <div className="max-w-apple mx-auto px-4 sm:px-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-caption text-apple-text-secondary">
              <Award size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Credentials</span>
            </p>
            <h2 className="text-title1 font-medium text-apple-text">
              Certifications
            </h2>
          </div>
          <p className="text-caption text-apple-text-secondary">
            Industry certifications and professional qualifications
          </p>
        </div>

        {/* 4-Col Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {portfolioData.certifications.map((cert) => (
            <div
              key={cert.id}
              onClick={() => setActiveCert(cert)}
              className="apple-card p-4 flex flex-col justify-between cursor-pointer group"
            >
              <div className="space-y-3">
                <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-apple-surface-subtle border border-apple-border">
                  <Image
                    src={cert.badgeImage}
                    alt={cert.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="space-y-1">
                  <h3 className="text-subhead font-medium text-apple-text line-clamp-2">
                    {cert.name}
                  </h3>
                  <p className="text-caption text-apple-text-secondary line-clamp-1">
                    {cert.issuer}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-2 border-t border-apple-border flex items-center justify-between text-caption">
                <span className="tabular-nums text-apple-text-tertiary">{cert.date}</span>
                <span className="text-apple-text-secondary flex items-center gap-1">
                  View
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Viewer Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1D1F]/45 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="relative max-w-xl w-full bg-[#FFFDF5] border-[3px] border-[#1D1D1F] rounded-appleModal p-6 shadow-[8px_8px_0_#1D1D1F] space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="apple-badge">
                {activeCert.issuer}
              </span>
              <button
                onClick={() => setActiveCert(null)}
                className="w-8 h-8 rounded-full bg-apple-text/5 hover:bg-apple-text/10 flex items-center justify-center text-apple-text-secondary hover:text-apple-text transition-colors"
                aria-label="Close"
              >
                <X size={16} strokeWidth={1.5} />
              </button>
            </div>

            <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-apple-surface-subtle border border-apple-border">
              <Image
                src={activeCert.badgeImage}
                alt={activeCert.name}
                fill
                className="object-contain"
              />
            </div>

            <div>
              <h3 className="text-title3 font-medium text-apple-text">
                {activeCert.name}
              </h3>
              <p className="text-caption text-apple-text-secondary mt-1">
                Issued {activeCert.date}
              </p>
              {activeCert.description && (
                <p className="text-body text-apple-text-secondary mt-2 leading-relaxed">
                  {activeCert.description}
                </p>
              )}
            </div>

            <div className="pt-2 flex justify-end gap-2">
              {activeCert.verifyUrl && (
                <a
                  href={activeCert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-btn-primary !h-8 !text-caption"
                >
                  <span>Verify credential</span>
                  <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              )}
              <button
                onClick={() => setActiveCert(null)}
                className="apple-btn-secondary !h-8 !text-caption"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
