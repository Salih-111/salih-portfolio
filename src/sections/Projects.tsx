import { useState } from "react"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { FaGithub } from "react-icons/fa6"
import { projects } from "../data/projects"

const arrowStyle = {
  borderColor: "var(--accent)",
  backgroundColor: "color-mix(in srgb, var(--accent) 10%, var(--surface))",
  color: "var(--accent)",
}
const arrowClass = "flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_22px_rgba(99,102,241,0.35)]"

function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const project = projects[currentIndex]
  if (!project) return null

  function move(step: number) {
    setCurrentIndex(previous => (previous + step + projects.length) % projects.length)
  }

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="mb-3 font-code text-sm font-medium uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>
            Projects
          </p>
          <h2 id="projects-heading" className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--text)" }}>
            Things I've built.
          </h2>
          <p className="mt-4 text-base leading-7" style={{ color: "var(--text-muted)" }}>
            A look at some of the full-stack applications and projects I've worked on.
          </p>
        </div>

        <div key={project.title} className="project-slide mt-10 overflow-hidden rounded-3xl border"
          style={{ backgroundColor: "var(--surface)", borderColor: "var(--border)" }}>
          <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
            <div className="flex min-h-80 items-center justify-center p-6 sm:p-8 lg:min-h-115"
              style={{ backgroundColor: "var(--surface-soft)" }}>
              <img src={project.image} alt={project.title + " preview"}
                className="max-h-100 w-auto max-w-full rounded-2xl object-contain shadow-xl" loading="lazy" />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <p className="font-code text-sm" style={{ color: "var(--accent)" }}>Featured Project</p>
              <h3 className="mt-3 text-2xl font-bold sm:text-3xl" style={{ color: "var(--text)" }}>{project.title}</h3>
              <p className="mt-5 text-sm leading-7 sm:text-base" style={{ color: "var(--text-muted)" }}>
                {project.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {project.technologies.map(technology => (
                  <span key={technology} className="rounded-full border px-3 py-1.5 text-xs font-medium"
                    style={{ backgroundColor: "var(--surface-soft)", borderColor: "var(--border)", color: "var(--text-muted)" }}>
                    {technology}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-soft)", color: "var(--text)" }}>
                    <FaGithub size={17} /> GitHub
                  </a>
                )}
                <a href={project.live} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{ backgroundColor: "var(--accent)" }}>
                  <ExternalLink size={17} /> Live Demo
                </a>
              </div>
            </div>
          </div>
        </div>

        {projects.length > 1 && (
          <>
            <div className="relative mt-7 flex items-center justify-between">
              <button type="button" onClick={() => move(-1)} aria-label="Previous project" className={arrowClass} style={arrowStyle}>
                <ArrowLeft size={20} />
              </button>
              <span className="font-code text-sm" aria-live="polite" aria-atomic="true" style={{ color: "var(--text-muted)" }}>
                <span className="sr-only">{project.title} </span>
                {currentIndex + 1} / {projects.length}
              </span>
              <button type="button" onClick={() => move(1)} aria-label="Next project" className={arrowClass} style={arrowStyle}>
                <ArrowRight size={20} />
              </button>
            </div>
            <div className="mt-2 flex items-center justify-center">
              {projects.map((item, index) => (
                <button key={item.title} type="button" onClick={() => setCurrentIndex(index)}
                  aria-label={"Show " + item.title} aria-current={index === currentIndex ? "true" : undefined}
                  className="flex h-6 items-center justify-center px-1">
                  <span className="h-1.5 rounded-full transition-all duration-300" style={{
                    width: index === currentIndex ? "24px" : "6px",
                    backgroundColor: index === currentIndex ? "var(--accent)" : "var(--border)",
                  }} />
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default Projects
