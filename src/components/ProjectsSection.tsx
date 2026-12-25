import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';
import { CONTACT_EMAIL, PROJECTS } from '../data/content';
import type { Project } from '../data/content';

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  onOpen: (project: Project) => void;
}

function ProjectCard({ project, index, total, progress, onOpen }: ProjectCardProps) {
  // Card i arrives at the top when the stack has scrolled i / total of its height.
  // It then shrinks to targetScale while the next card climbs over it.
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(
    progress,
    [index / total, (index + 1) / total],
    [1, targetScale],
  );

  return (
    <div className="project-panel" style={{ zIndex: index + 1 }}>
      <motion.article
        style={{
          scale,
          top: `calc(var(--proj-top) + ${index * 28}px)`,
          transformOrigin: 'top center',
        }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '50px', amount: 0 }}
        transition={{
          duration: 0.7,
          delay: index * 0.06,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className="project-card relative mx-auto flex w-full max-w-[1400px] flex-col rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 pt-7 sm:rounded-[50px] sm:p-6 sm:pt-7 md:rounded-[60px] md:p-8"
      >
          {/* Top row: number, category + name, ghost button */}
          <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
            <div className="flex min-w-0 items-end gap-3 sm:gap-5 md:gap-9">
              <span className="hero-heading inline-block shrink-0 text-[clamp(3rem,9vw,140px)] font-black leading-[0.78] tracking-tight">
                {project.number}
              </span>
              <div className="flex min-w-0 flex-col gap-1 pb-0.5 md:gap-2 md:pb-1.5">
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#D7E2EA]/55 sm:text-xs">
                  {project.category}
                </span>
                <h3 className="text-[clamp(1.15rem,2.4vw,2.5rem)] font-medium leading-[1.05] tracking-tight text-[#D7E2EA]">
                  {project.title}
                </h3>
              </div>
            </div>

            <div className="ml-auto shrink-0 md:self-center">
              <LiveProjectButton
                onClick={() => onOpen(project)}
                projectTitle={project.title}
              />
            </div>
          </div>

          {/* Bottom row: 40% stacked images / 60% tall image */}
          <div className="mt-4 grid grid-cols-[2fr_3fr] gap-3 sm:mt-5 sm:gap-4 md:mt-6 md:gap-5">
            <div className="flex min-w-0 flex-col gap-3 sm:gap-4 md:gap-5">
              <div className="project-media project-img-top rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
                <img
                  src={project.images.top}
                  alt={`${project.title} — detail view`}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="project-img"
                />
              </div>
              <div className="project-media project-img-bottom rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
                <img
                  src={project.images.bottom}
                  alt={`${project.title} — second composition`}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="project-img"
                />
              </div>
            </div>

            <div className="project-media min-h-0 rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
              <img
                src={project.images.tall}
                alt={`${project.title} — hero composition`}
                loading="lazy"
                decoding="async"
                draggable={false}
                className="project-img absolute inset-0"
              />
            </div>
          </div>
        </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end start'],
  });

  useEffect(() => {
    if (!activeProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      aria-label="Selected projects"
      className="relative z-10 -mt-10 w-full overflow-x-clip rounded-t-[40px] bg-[#0C0C0C] px-5 pb-6 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-28"
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading mb-10 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-14 md:mb-16"
      >
        Project
      </FadeIn>

      <div ref={stackRef} className="relative mx-auto max-w-[1400px]">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            total={PROJECTS.length}
            progress={scrollYProgress}
            onOpen={setActiveProject}
          />
        ))}
      </div>

      <footer className="relative z-20 mx-auto mt-14 flex w-full max-w-[1400px] flex-col items-center justify-between gap-3 border-t border-[#D7E2EA]/10 pb-6 pt-8 text-center sm:flex-row sm:text-left md:mt-20">
        <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D7E2EA]/45">
          © 2026 Amber — 3D Creator
        </span>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#D7E2EA]/60 transition-colors duration-200 hover:text-[#D7E2EA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
        >
          {CONTACT_EMAIL}
        </a>
      </footer>

      <AnimatePresence>
        {activeProject ? (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveProject(null)}
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[32px] border-2 border-[#D7E2EA]/70 bg-[#0C0C0C] p-5 sm:rounded-[44px] sm:p-8"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#D7E2EA]/55">
                    {activeProject.category} · {activeProject.number}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-2 text-[clamp(1.8rem,4vw,3.5rem)] font-semibold uppercase leading-none tracking-tight text-[#D7E2EA]"
                  >
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project gallery"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-[#D7E2EA]/70 text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                <img
                  src={activeProject.images.top}
                  alt={`${activeProject.title} — detail view`}
                  className="h-56 w-full rounded-[28px] object-cover sm:h-64 sm:rounded-[36px]"
                />
                <img
                  src={activeProject.images.bottom}
                  alt={`${activeProject.title} — second composition`}
                  className="h-56 w-full rounded-[28px] object-cover sm:h-64 sm:rounded-[36px]"
                />
                <img
                  src={activeProject.images.tall}
                  alt={`${activeProject.title} — hero composition`}
                  className="h-64 w-full rounded-[28px] object-cover sm:col-span-2 sm:h-[420px] sm:rounded-[36px]"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-md text-sm font-light leading-relaxed text-[#D7E2EA]/65">
                  A closer look at {activeProject.title} — a {activeProject.category.toLowerCase()}{' '}
                  project shaped to feel tactile, playful and unmistakably bold.
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    `Project enquiry: ${activeProject.title}`,
                  )}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#D7E2EA] px-6 py-3 text-xs font-medium uppercase tracking-widest text-[#0C0C0C] transition-transform duration-300 hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
                >
                  Start a project
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
