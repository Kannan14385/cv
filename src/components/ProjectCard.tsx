import { motion } from 'framer-motion';
import { profile, type Project } from '../data/portfolio';
import { EASE, Tilt } from './fx';
import { ProjectArt } from './Poster';

export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const isLongTitle = project.title.length > 26;
  const visibleStack = project.stack.slice(0, 4);
  const extraStackCount = project.stack.length - visibleStack.length;

  return (
    <motion.article
      className="w-[84vw] shrink-0 snap-start sm:w-[62vw] lg:w-[46vw] xl:w-[42vw]"
      initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px -10% 0px 0px' }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: EASE }}
    >
      <Tilt max={5} className="group rounded-2xl">
        <div
          role="button"
          tabIndex={0}
          data-cursor="view"
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpen();
            }
          }}
          aria-label={`Open ${project.title}`}
          className="focus-ring relative flex min-h-[470px] aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl p-5 ring-1 ring-white/10 transition duration-500 group-hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] group-hover:ring-white/25 sm:aspect-[16/12] sm:p-7 lg:aspect-auto lg:h-[68vh] lg:min-h-[520px]"
        >
          <motion.div layoutId={`art-${project.id}`} className="absolute inset-0 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.07]">
              <ProjectArt project={project} />
            </div>
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20"
            />
          </motion.div>

          <div className="relative z-10 flex shrink-0 items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="font-display text-xl leading-none text-crimson-2">{profile.firstName[0]}</span>
              <span className="text-[10px] font-bold tracking-[0.34em] text-bone/85">ORIGINAL</span>
            </div>
            <span className="rounded border border-white/30 bg-black/30 px-1.5 py-px text-[10px] font-bold text-bone backdrop-blur-sm">
              {project.year}
            </span>
          </div>

          <div className="relative z-10 mt-auto pt-4 [transform:translateZ(40px)]">
            <p className="mb-1.5 truncate text-[11px] font-semibold uppercase tracking-[0.22em] text-mist">{project.genre}</p>
            <motion.h3
              layoutId={`title-${project.id}`}
              className={`font-display font-bold tracking-tight text-bone ${
                isLongTitle ? 'text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.06]' : 'text-[clamp(1.85rem,3.4vw,3rem)] leading-[1.02]'
              }`}
            >
              {project.title}
            </motion.h3>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-bone/80 line-clamp-3 sm:text-[15px]">{project.logline}</p>
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {visibleStack.map((t) => (
                <span key={t} className="rounded-full border border-white/10 bg-black/45 px-2.5 py-1 text-[11px] font-medium text-bone/90 backdrop-blur">
                  {t}
                </span>
              ))}
              {extraStackCount > 0 && (
                <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-bone backdrop-blur">
                  +{extraStackCount}
                </span>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="flex min-h-11 items-center gap-2 rounded-md bg-bone px-5 text-sm font-bold text-ink transition group-hover:bg-white">
                ▶ View Project
              </span>
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-11 items-center gap-2 rounded-md bg-crimson px-4 text-sm font-semibold text-white shadow-[0_0_15px_rgba(229,19,43,0.4)] transition hover:bg-crimson-2"
                >
                  Live Demo ↗
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="link"
                  onClick={(e) => e.stopPropagation()}
                  className="flex min-h-11 items-center gap-2 rounded-md border border-white/25 bg-black/30 px-4 text-sm font-semibold text-bone backdrop-blur transition hover:border-bone"
                >
                  GitHub ↗
                </a>
              )}
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  );
}
