import { useRef } from 'react';
import { motion } from 'framer-motion';
import { profile, topPicks } from '../data/portfolio';
import { EASE, SectionHeading } from './fx';
import { PosterBackdrop } from './Poster';
import { RailButtons } from './Rail';

export default function TopPicks() {
  const rail = useRef<HTMLDivElement>(null);
  return (
    <>
      <SectionHeading kicker="Top 10 Today" title={`${profile.displayName}'s Top Picks`} />
      <div className="group/rail relative">
        <div ref={rail} className="rail gutter flex snap-x snap-mandatory gap-2 overflow-x-auto py-6">
          {topPicks.map((pick, i) => (
            <motion.div
              key={pick.title}
              className="group relative flex h-[260px] shrink-0 snap-start items-end sm:h-[300px]"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px -5% 0px 0px' }}
              transition={{ duration: 0.7, delay: Math.min(i, 5) * 0.06, ease: EASE }}
            >
              <span
                aria-hidden
                className="text-outline -mr-4 select-none font-display font-bold leading-[0.85] transition duration-500 group-hover:[-webkit-text-stroke-color:rgba(255,61,90,0.85)] sm:-mr-6"
                style={{ fontSize: i === 9 ? 'clamp(7.5rem, 17vw, 12rem)' : 'clamp(8.5rem, 19vw, 14rem)', letterSpacing: i === 9 ? '-0.08em' : '-0.04em' }}
              >
                {i + 1}
              </span>
              <div className="relative z-10 h-[85%] w-[150px] overflow-hidden rounded-lg shadow-[-12px_0_30px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition duration-500 group-hover:-translate-y-2 group-hover:ring-white/30 sm:w-[180px]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <PosterBackdrop palette={pick.palette} />
                </div>
                <div className="absolute inset-0 flex flex-col justify-between p-3.5">
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-bone/75">{pick.label}</span>
                  <div>
                    <p className="font-display text-xl font-bold leading-[1.08] tracking-tight text-bone">{pick.title}</p>
                    <p className="mt-1.5 text-[11px] leading-snug text-mist">{pick.detail}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <RailButtons rail={rail} />
      </div>
    </>
  );
}
