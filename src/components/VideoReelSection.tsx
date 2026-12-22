import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { VIDEO_MEMORIES, type VideoMemory } from '../data/adventData';

export function VideoReelSection() {
  const [activeVideo, setActiveVideo] = useState<VideoMemory | null>(null);

  return (
    <section id="videos" className="py-16 sm:py-24 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs tracking-[0.18em] text-[#E6BE73] font-medium">
              Tus mejores momentos
            </p>
            <h2
              className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF4EC] leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Videos que guardo como tesoro
            </h2>
          </div>
          <p className="text-sm text-[#CBBEB2] max-w-sm">
            Haz clic en cualquiera para verlo en pantalla grande con sonido. Tus locuras son mi parte favorita del día.
          </p>
        </div>

        {/* Horizontal scrollable filmstrip on mobile, balanced grid on desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {VIDEO_MEMORIES.map((video, idx) => (
            <motion.button
              key={video.id}
              type="button"
              onClick={() => setActiveVideo(video)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.3) }}
              whileHover={{ y: -4 }}
              className="group relative aspect-[9/14] w-full overflow-hidden rounded-xl border border-white/12 bg-[#16101B] text-left cursor-pointer shadow-[0_12px_30px_rgba(0,0,0,0.4)]"
            >
              <video
                src={video.src}
                muted
                playsInline
                loop
                preload="metadata"
                onMouseEnter={(e) => {
                  void e.currentTarget.play().catch(() => {});
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.pause();
                }}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />

              {/* Play affordance */}
              <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 border border-white/25 text-[#FAF4EC] group-hover:bg-[#C81D3A] group-hover:border-[#C81D3A] transition-colors">
                <Play className="h-3.5 w-3.5 fill-current translate-x-[1px]" />
              </span>

              <div className="absolute bottom-0 inset-x-0 p-3.5 space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] text-[#E6BE73]">
                  <span>{video.tag}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{video.durationLabel}</span>
                </div>
                <h3 className="font-display text-lg font-semibold leading-tight text-[#FAF4EC]">
                  {video.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={() => setActiveVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#E6BE73]/30 bg-[#140E18] shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Cerrar video"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-lg bg-black/65 border border-white/20 text-[#FAF4EC] hover:bg-black cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <video
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="w-full max-h-[68vh] bg-black object-contain"
              />

              <div className="p-5 space-y-1.5">
                <p className="text-xs text-[#E6BE73]">
                  {activeVideo.tag} · {activeVideo.durationLabel}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#FAF4EC]">
                  {activeVideo.title}
                </h3>
                <p className="text-sm text-[#CBBEB2] leading-relaxed">
                  {activeVideo.note}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
