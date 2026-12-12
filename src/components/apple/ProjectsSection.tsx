'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ExternalLink, Github, Code2 } from 'lucide-react'
import { portfolioData, ProjectData } from '@/data/portfolioData'
import { ProjectDetailModal } from './ProjectDetailModal'

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<string>('all')
  const [inspectProject, setInspectProject] = useState<ProjectData | null>(null)

  const filterTabs = [
    { id: 'all', label: 'All' },
    { id: 'erlangga', label: 'Penerbit Erlangga' },
    { id: 'bluebird', label: 'PT Blue Bird' },
    { id: 'bangkit', label: 'Bangkit' },
    { id: 'independent', label: 'Independent' },
  ]

  const filteredProjects =
    activeFilter === 'all'
      ? portfolioData.projects
      : portfolioData.projects.filter(
          (p) => p.organization.category === activeFilter
        )

  const flagship = filteredProjects.find((p) => p.boss)
  const rest = filteredProjects.filter((p) => !p.boss)

  return (
    <section id="projects" className="py-16 border-b border-apple-border">
      <div className="max-w-apple mx-auto px-4 sm:px-8 space-y-8">
        {/* Section Header & Segmented Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="flex items-center gap-2 text-caption text-apple-text-secondary">
              <Code2 size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Projects</span>
            </p>
            <h2 className="text-title1 font-medium text-apple-text">
              Selected projects
            </h2>
          </div>

          <div className="inline-flex p-1 rounded-lg bg-apple-surface-subtle border border-apple-border self-start md:self-auto overflow-x-auto max-w-full">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                aria-pressed={activeFilter === tab.id}
                className={`px-3 py-1 rounded-md text-caption whitespace-nowrap transition-colors border ${
                  activeFilter === tab.id
                    ? 'bg-apple-text text-white border-apple-text'
                    : 'border-transparent text-apple-text-secondary hover:text-apple-text'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Flagship — wide */}
        {flagship && (
          <article className="apple-card overflow-hidden group">
            <div
              className="relative aspect-video w-full bg-apple-surface-subtle cursor-pointer overflow-hidden border-b border-apple-border"
              onClick={() => setInspectProject(flagship)}
            >
              <Image
                src={flagship.images[0]}
                alt={flagship.name}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="apple-badge !bg-black/70 !text-white !border-white/20">
                  {flagship.organization.name}
                </span>
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                <span className="apple-btn-secondary !h-8 !text-caption">View details</span>
              </div>
            </div>
            <div className="p-6 flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <h3 className="text-title2 font-medium text-apple-text">{flagship.name}</h3>
                <p className="text-body text-apple-text-secondary leading-relaxed">{flagship.description}</p>
              </div>
              <div className="space-y-3 shrink-0">
                <div className="flex flex-wrap gap-2">
                  {flagship.stack.slice(0, 5).map((tech) => (
                    <span key={tech} className="px-2 py-1 rounded-md bg-apple-surface-subtle border border-apple-border text-caption text-apple-text-secondary">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <button onClick={() => setInspectProject(flagship)} className="text-caption text-apple-blue hover:underline transition-colors">
                    View details
                  </button>
                  {flagship.demoUrl && (
                    <a href={flagship.demoUrl} target="_blank" rel="noopener noreferrer" className="text-caption text-apple-text-secondary hover:text-apple-text transition-colors">
                      Live platform
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {rest.map((project) => (
            <div
              key={project.id}
              className="apple-card flex flex-col justify-between overflow-hidden group"
            >
              <div
                className="relative aspect-video w-full bg-apple-surface-subtle cursor-pointer overflow-hidden border-b border-apple-border"
                onClick={() => setInspectProject(project)}
              >
                <Image
                  src={project.images[0]}
                  alt={project.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="apple-badge !bg-black/70 !text-white !border-white/20 text-caption">
                    {project.organization.name}
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                  <span className="apple-btn-secondary !h-8 !text-caption">View details</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-title3 font-medium text-apple-text">{project.name}</h3>
                  <p className="text-caption text-apple-text-secondary">{project.subtitle}</p>
                  <p className="text-body text-apple-text-secondary leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded-md bg-apple-surface-subtle border border-apple-border text-caption text-apple-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 && (
                      <span className="px-2 py-1 text-caption text-apple-text-tertiary">
                        +{project.stack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-apple-border">
                    <button
                      onClick={() => setInspectProject(project)}
                      className="text-caption text-apple-blue hover:underline transition-colors"
                    >
                      View details
                    </button>

                    <div className="flex items-center gap-2">
                      {(project.codeLink || project.repoUrl) && (
                        <a
                          href={project.codeLink || project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                            className="p-2 rounded-md text-apple-text-secondary hover:text-apple-text transition-colors"
                            title="View repository"
                            aria-label={`View ${project.name} repository`}
                        >
                          <Github size={16} strokeWidth={1.5} />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-md text-apple-text-secondary hover:text-apple-text transition-colors"
                          title="Open live demo"
                          aria-label={`Open ${project.name} demo`}
                        >
                          <ExternalLink size={16} strokeWidth={1.5} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectDetailModal
        project={inspectProject}
        onClose={() => setInspectProject(null)}
      />
    </section>
  )
}
