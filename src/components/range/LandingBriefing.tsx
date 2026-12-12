'use client'

import { motion } from 'framer-motion'
import {
  Crosshair,
  Volume2,
  VolumeX,
  Eye,
  Play,
  Shield,
  Keyboard,
  MousePointer,
} from 'lucide-react'
import { portfolioData } from '@/data/portfolioData'

interface LandingBriefingProps {
  onEnterRange: () => void
  onSkipToNormal: () => void
  isMuted: boolean
  onToggleMute: () => void
  reducedMotion?: boolean
  isMobile?: boolean
}

export function LandingBriefing({
  onEnterRange,
  onSkipToNormal,
  isMuted,
  onToggleMute,
  reducedMotion = false,
  isMobile = false,
}: LandingBriefingProps) {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-[#F5F1E6] text-[#1D1D1F] overflow-hidden">
      {/* Paper grid */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(to right, rgba(29,29,31,0.07) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(29,29,31,0.07) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#1D1D1F]" />
      </div>

      {/* Main Card */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-2xl w-full bg-[#FFFDF5] border-2 border-[#1D1D1F] rounded-2xl p-6 sm:p-10 shadow-[6px_6px_0_#1D1D1F] flex flex-col items-center text-center space-y-6"
      >
        {/* Header */}
        <p className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-apple-surface-subtle border border-apple-border text-caption text-apple-text-secondary">
          <Crosshair size={16} strokeWidth={1.5} aria-hidden="true" />
          <span>Doodle shooting range</span>
        </p>

        {/* Title & Role */}
        <div className="space-y-2">
          <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-[#1D1D1F] leading-none">
            {portfolioData.profile.name}
          </h1>
          <p className="text-sm sm:text-base text-apple-blue font-normal">
            {portfolioData.profile.role}
          </p>
          <p className="text-sm text-[#6E6E73] max-w-lg mx-auto pt-2 leading-relaxed">
            Hand-drawn targets pop up one by one in a paper arena. Hit them all to unlock project details, certifications, and contact info. Or skip straight to the standard portfolio.
          </p>
        </div>

        {/* Instructions */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full pt-2 text-left">
          <div className="bg-white border border-apple-border rounded-lg p-4 space-y-2">
            <MousePointer size={16} strokeWidth={1.5} className="text-apple-text-secondary" aria-hidden="true" />
            <p className="text-caption font-medium text-apple-text">Aim</p>
            <p className="text-caption text-apple-text-secondary leading-relaxed">Move to aim, click to shoot</p>
          </div>

          <div className="bg-white border border-apple-border rounded-lg p-4 space-y-2">
            <Shield size={16} strokeWidth={1.5} className="text-apple-text-secondary" aria-hidden="true" />
            <p className="text-caption font-medium text-apple-text">Boss target</p>
            <p className="text-caption text-apple-text-secondary leading-relaxed">Intelecto LMS needs 3 hits</p>
          </div>

          <div className="bg-white border border-apple-border rounded-lg p-4 space-y-2">
            <Keyboard size={16} strokeWidth={1.5} className="text-apple-text-secondary" aria-hidden="true" />
            <p className="text-caption font-medium text-apple-text">Keyboard</p>
            <p className="text-caption text-apple-text-secondary leading-relaxed">Tab to cycle, Enter or Space to shoot</p>
          </div>
        </div>

        {/* Mobile notice */}
        {isMobile && (
          <p className="w-full rounded-lg border border-apple-border bg-apple-surface-subtle px-4 py-3 text-caption text-apple-text-secondary text-left leading-relaxed">
            The range is tuned for desktop mouse aim. Tap-to-shoot works, but the standard portfolio below is faster on mobile.
          </p>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 w-full pt-2">
          <button
            onClick={onEnterRange}
            className="flex-1 h-12 px-6 rounded-lg bg-[#0A84FF] hover:bg-[#0071E3] text-white text-sm font-medium flex items-center justify-center gap-2 border-2 border-[#1D1D1F] shadow-[3px_3px_0_#1D1D1F] transition-colors active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#1D1D1F]"
          >
            <Play size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Enter the range</span>
          </button>

          <button
            onClick={onSkipToNormal}
            className="h-12 px-6 rounded-lg bg-white hover:bg-[#F5F5F7] border-2 border-[#1D1D1F] text-[#1D1D1F] text-sm font-medium flex items-center justify-center gap-2 shadow-[3px_3px_0_#1D1D1F] transition-colors active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#1D1D1F]"
            title="Jump straight to the standard portfolio"
          >
            <Eye size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Standard portfolio</span>
          </button>
        </div>

        {/* Footer prefs */}
        <div className="flex items-center justify-between w-full pt-4 border-t border-apple-border text-caption text-apple-text-secondary">
          <button
            onClick={onToggleMute}
            className="flex items-center gap-2 hover:text-apple-text transition-colors"
            aria-pressed={!isMuted}
          >
            {isMuted ? <VolumeX size={16} strokeWidth={1.5} aria-hidden="true" /> : <Volume2 size={16} strokeWidth={1.5} aria-hidden="true" />}
            <span>Sound {isMuted ? 'off' : 'on'}</span>
          </button>

          <span className="hidden sm:inline">
            Three.js · Web Audio
          </span>
        </div>
      </motion.div>
    </div>
  )
}
