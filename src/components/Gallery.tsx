import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { galleryItems, type GalleryCategory, type GalleryItem } from '../data/portfolio';
import { useMedia } from '../hooks/useMedia';
import CircularCarousel from './CircularCarousel';
import { EASE, SectionHeading } from './fx';

const CATEGORIES: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Stills' },
  { id: 'gk-services', label: 'GK Services 3D' },
  { id: 'glamistry', label: 'Glamistry Makeover' },
  { id: 'stackly', label: 'Stackly Real Estate' },
  { id: 'odoo', label: 'Odoo ERP' },
  { id: 'pbi', label: 'Power BI Analytics' },
  { id: 'blood', label: 'Blood Donor Bridge' },
  { id: 'leadership', label: 'GAIT & Leadership' },
];

/** Curated highlights across all projects so the 3D cylinder maintains crisp card sizing in "All Stills". */
const FEATURED_RING_IDS = new Set([
  'gk-1',
  'gk-3',
  'glam-1',
  'glam-2',
  'stack-1',
  'stack-3',
  'odoo-1',
  'pbi-1',
  'blood-1',
  'gait-lead',
]);

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<GalleryCategory>('all');
  const [viewMode, setViewMode] = useState<'ring' | 'grid'>('ring');
  const [ringIndex, setRingIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const isSmall = useMedia('(max-width: 639px)');

  const filtered = useMemo(
    () => (activeTab === 'all' ? galleryItems : galleryItems.filter((item) => item.category === activeTab)),
    [activeTab],
  );

  const ringItems = useMemo(() => {
    if (activeTab === 'all') {
      const picks = filtered.filter((item) => FEATURED_RING_IDS.has(item.id));
      return picks.length >= 3 ? picks : filtered.slice(0, 10);
    }
    return filtered;
  }, [activeTab, filtered]);

  const canShowRing = viewMode === 'ring' && ringItems.length >= 3;
  const activeRingItem: GalleryItem | undefined = ringItems[ringIndex] ?? ringItems[0];

  const openLightbox = (index: number) => setLightboxIndex(index);
  const openLightboxForItem = (item: GalleryItem) => {
    const idx = filtered.findIndex((entry) => entry.id === item.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };
  const closeLightbox = () => setLightboxIndex(null);

  const handleTabChange = (cat: GalleryCategory) => {
    setActiveTab(cat);
    setRingIndex(0);
  };

  const prev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const next = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  return (
    <>
      <SectionHeading
        kicker="Production Stills"
        title="Project Gallery"
        aside={
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <p className="max-w-xs text-sm text-mist sm:text-right">
              Behind-the-scenes interface captures, live deployments, and leadership moments.
            </p>
            <div className="inline-flex rounded-full border border-white/10 bg-ink-2 p-1" role="group" aria-label="Gallery layout">
              <button
                type="button"
                onClick={() => setViewMode('ring')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition ${
                  viewMode === 'ring' ? 'bg-crimson text-white shadow-[0_0_18px_rgba(229,19,43,0.45)]' : 'text-mist hover:text-bone'
                }`}
              >
                3D Ring
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide transition ${
                  viewMode === 'grid' ? 'bg-bone text-ink' : 'text-mist hover:text-bone'
                }`}
              >
                Grid View ({filtered.length})
              </button>
            </div>
          </div>
        }
      />

      {/* category tabs */}
      <div className="gutter mb-8 flex gap-2 overflow-x-auto rail" role="tablist" aria-label="Gallery categories">
        {CATEGORIES.map((cat) => {
          const count = cat.id === 'all' ? galleryItems.length : galleryItems.filter((i) => i.category === cat.id).length;
          const isActive = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => handleTabChange(cat.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
                isActive ? 'text-white' : 'text-mist hover:text-bone'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="gallery-pill"
                  className="absolute inset-0 rounded-full bg-crimson shadow-[0_0_20px_rgba(229,19,43,0.4)]"
                  transition={{ duration: 0.4, ease: EASE }}
                />
              )}
              <span className="relative flex items-center gap-1.5">
                {cat.label}
                <span className={`text-[10px] rounded-full px-1.5 py-0.2 ${isActive ? 'bg-black/30 text-white' : 'bg-white/10 text-mist'}`}>
                  {count}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* 3D Ring Carousel or Grid */}
      <div className="gutter">
        {canShowRing ? (
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(229,19,43,0.1),rgba(6,7,9,0.96))] pb-5">
            <div className="relative h-[430px] w-full sm:h-[520px]">
              <CircularCarousel
                items={ringItems}
                preset="cylinder"
                intro="rise"
                cardWidth={isSmall ? 230 : 300}
                aspectRatio={1.55}
                curve={0.5}
                speed={11}
                depthFade={0.42}
                fadeColor="#060709"
                captions
                pauseOnHover
                parallax={0.35}
                onChange={setRingIndex}
                onItemClick={(item) => openLightboxForItem(item)}
              />
            </div>

            {activeRingItem && (
              <div className="mt-1 flex flex-wrap items-center justify-center gap-3 px-4">
                <button
                  type="button"
                  onClick={() => openLightboxForItem(activeRingItem)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-bone backdrop-blur transition hover:bg-bone hover:text-ink"
                >
                  <span>🔍 Expand Still</span>
                </button>
                {activeRingItem.link && (
                  <a
                    href={activeRingItem.link}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="link"
                    className="inline-flex items-center gap-1.5 rounded-full bg-crimson px-4 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-crimson-2"
                  >
                    Open Live ↗
                  </a>
                )}
                {activeTab === 'all' && filtered.length > ringItems.length && (
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className="inline-flex items-center gap-1 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-mist transition hover:border-white/30 hover:text-bone"
                  >
                    See all {filtered.length} stills in Grid →
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <AnimatePresence>
              {filtered.map((item, index) => (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.94, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, delay: Math.min(index, 8) * 0.03, ease: EASE }}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-ink-2 shadow-lg transition duration-300 hover:border-crimson-2/60 hover:shadow-[0_14px_36px_rgba(0,0,0,0.85)]"
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    aria-label={`Expand ${item.title}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-black text-left focus:outline-none"
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-100 brightness-100 transition-transform duration-500 ease-[var(--ease-cine)] group-hover:scale-105"
                    />
                    {item.badge && (
                      <span className="absolute left-2.5 top-2.5 rounded-full border border-white/25 bg-black/80 px-2.5 py-0.5 text-[9px] font-bold tracking-wider text-bone shadow-md backdrop-blur-sm">
                        {item.badge}
                      </span>
                    )}
                    <span className="pointer-events-none absolute right-2.5 top-2.5 rounded-full border border-white/20 bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-bone opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                      ⤢ Zoom
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between border-t border-white/10 bg-ink-2 p-3.5">
                    <div>
                      <h4 className="font-display text-lg leading-tight tracking-wide text-bone sm:text-xl">{item.title}</h4>
                      <p className="mt-0.5 line-clamp-1 text-xs text-mist">{item.subtitle}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openLightbox(index)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-bone transition hover:bg-bone hover:text-ink"
                      >
                        <span>🔍 Expand Still</span>
                      </button>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-crimson-2 hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Live ↗
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && filtered[lightboxIndex] && (
          <motion.div
            className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl text-bone transition hover:bg-white/25"
            >
              ✕
            </button>

            <div className="relative max-h-[82vh] max-w-5xl overflow-hidden rounded-xl border border-white/20 shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].title}
                className="max-h-[80vh] w-auto max-w-full object-contain"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-crimson-2">
                      {filtered[lightboxIndex].badge || 'Still'}
                    </span>
                    <h3 className="font-display text-2xl text-bone sm:text-3xl">{filtered[lightboxIndex].title}</h3>
                    <p className="text-xs text-mist sm:text-sm">{filtered[lightboxIndex].subtitle}</p>
                  </div>
                  {filtered[lightboxIndex].link && (
                    <a
                      href={filtered[lightboxIndex].link}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-md bg-crimson px-4 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-crimson-2"
                    >
                      Open Live Site ↗
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Lightbox Controls */}
            <div className="mt-4 flex items-center gap-4 text-bone">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-lg transition hover:bg-white/20"
              >
                ←
              </button>
              <span className="text-xs text-mist">
                {lightboxIndex + 1} of {filtered.length}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/50 text-lg transition hover:bg-white/20"
              >
                →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
