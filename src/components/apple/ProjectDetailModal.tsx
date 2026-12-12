'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { X, ExternalLink, Github, ChevronLeft, ChevronRight, Layers, Key } from 'lucide-react'
import { ProjectData } from '@/data/portfolioData'

interface ProjectDetailModalProps {
  project: ProjectData | null
  onClose: () => void
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [imgIdx, setImgIdx] = useState(0)

  useEffect(() => {
    setImgIdx(0)
  }, [project])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (project && project.images.length > 1) {
        if (e.key === 'ArrowLeft') {
          setImgIdx((prev) => (prev - 1 + project.images.length) % project.images.length)
        } else if (e.key === 'ArrowRight') {
          setImgIdx((prev) => (prev + 1) % project.images.length)
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, project])

  if (!project) return null

  const hasMultipleImages = project.images && project.images.length > 1

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1D1D1F]/45 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#FFFDF5] border-[3px] border-[#1D1D1F] rounded-appleModal shadow-[8px_8px_0_#1D1D1F] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Apple Sheet Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-apple-border bg-apple-surface-subtle">
          <div className="flex items-center gap-2">
            <span className="apple-badge">
              {project.organization.name}
            </span>
            {project.boss && (
              <span className="apple-badge">
                Flagship
              </span>
            )}
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-apple-text/5 hover:bg-apple-text/10 flex items-center justify-center text-apple-text-secondary hover:text-apple-text transition-colors"
            aria-label="Close"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Modal Scroll Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Title & Subtitle */}
          <div>
            <h2 className="text-title2 font-medium text-apple-text">
              {project.name}
            </h2>
            <p className="text-caption text-apple-text-secondary mt-1">
              {project.subtitle}
            </p>
          </div>

          {/* Screenshot Carousel */}
          {project.images && project.images.length > 0 && (
            <div className="space-y-2">
              <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-apple-surface-subtle border border-apple-border">
                <Image
                  src={project.images[imgIdx]}
                  alt={`${project.name} preview`}
                  fill
                  className="object-contain"
                  priority
                />

                {hasMultipleImages && (
                  <>
                    <button
                      onClick={() =>
                        setImgIdx((prev) => (prev - 1 + project.images.length) % project.images.length)
                      }
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={16} strokeWidth={1.5} />
                    </button>
                    <button
                      onClick={() =>
                        setImgIdx((prev) => (prev + 1) % project.images.length)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight size={16} strokeWidth={1.5} />
                    </button>
                    <div className="absolute bottom-4 right-4 px-2 py-1 rounded bg-black/70 text-caption font-mono tabular-nums text-white">
                      {imgIdx + 1} / {project.images.length}
                    </div>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {hasMultipleImages && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {project.images.map((src, i) => (
                    <button
                      key={src}
                      onClick={() => setImgIdx(i)}
                      className={`relative w-14 h-9 rounded-md overflow-hidden border shrink-0 transition-opacity ${
                        imgIdx === i
                          ? 'border-apple-blue opacity-100'
                          : 'border-apple-border opacity-60 hover:opacity-100'
                      }`}
                    >
                      <Image src={src} alt="thumbnail" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Architecture Overview */}
          <div className="p-4 rounded-lg bg-white border border-apple-border space-y-2">
            <p className="text-caption text-apple-text-secondary">Overview</p>
            <p className="text-body text-apple-text-secondary leading-relaxed">
              {project.description}
            </p>
            <p className="text-caption text-apple-text-secondary pt-1">
              Highlight: {project.highlight}
            </p>
          </div>

          {/* Demo Credentials if applicable */}
          {project.testCredentials && (
            <div className="p-4 rounded-lg bg-apple-surface-subtle border border-apple-border text-caption flex items-center gap-2">
              <Key size={16} strokeWidth={1.5} className="text-apple-text-secondary shrink-0" aria-hidden="true" />
              <div className="text-apple-text-secondary">
                <span className="text-apple-text">Demo access:</span> Email:{' '}
                <code className="text-apple-text">{project.testCredentials.email}</code> • Password:{' '}
                <code className="text-apple-text">{project.testCredentials.password}</code>
              </div>
            </div>
          )}

          {/* Tech Stack */}
          <div className="space-y-2">
            <p className="flex items-center gap-2 text-caption text-apple-text-secondary">
              <Layers size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Stack</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="px-2 py-1 rounded-md bg-apple-surface-subtle border border-apple-border text-caption text-apple-text-secondary"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="px-6 py-4 border-t border-apple-border bg-apple-surface-subtle flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-btn-primary !h-8 !text-caption"
              >
                <span>{project.demoText || 'Launch platform'}</span>
                <ExternalLink size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
            {(project.codeLink || project.repoUrl) && (
              <a
                href={project.codeLink || project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-btn-secondary !h-8 !text-caption"
              >
                <Github size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Source code</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="text-caption text-apple-text-tertiary hover:text-apple-text transition-colors"
          >
            Press Esc to close
          </button>
        </div>
      </div>
    </div>
  )
}
