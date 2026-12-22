import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { AdventDay } from '../data/adventData';
import { musicEngine } from '../lib/romanticAudio';

interface DaySurpriseModalProps {
  item: AdventDay;
  isFavorite: boolean;
  onToggleFavorite: (day: number) => void;
  onClose: () => void;
  onNavigate: (day: number) => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export function DaySurpriseModal({
  item,
  isFavorite,
  onToggleFavorite,
  onClose,
  onNavigate,
  hasPrev,
  hasNext,
}: DaySurpriseModalProps) {
  const [videoMuted, setVideoMuted] = useState(true);
  const [reacted, setReacted] = useState(false);

  useEffect(() => {
    setReacted(false);
    setVideoMuted(true);
  }, [item.day]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasPrev) onNavigate(item.day - 1);
      if (e.key === 'ArrowRight' && hasNext) onNavigate(item.day + 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item.day, hasPrev, hasNext, onClose, onNavigate]);

  const handleHeartReaction = () => {
    setReacted(true);
    musicEngine.playChime();
    confetti({
      particleCount: 55,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#C81D3A', '#E6BE73', '#FAF4EC', '#FF8BA7'],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-sm p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="surprise-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-2xl border border-[#E6BE73]/30 bg-[#150F1A] shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar sorpresa"
          className="absolute top-3.5 right-3.5 z-20 flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black/55 text-[#FAF4EC] hover:bg-black/80 transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left media showcase */}
        <div className="relative lg:col-span-6 bg-[#0B080E] flex items-center justify-center min-h-[280px] sm:min-h-[380px] lg:min-h-[540px] max-h-[48vh] lg:max-h-[92vh] overflow-hidden">
          {item.mediaType === 'video' ? (
            <>
              <video
                src={item.mediaSrc}
                poster={item.posterSrc}
                autoPlay
                loop
                playsInline
                muted={videoMuted}
                controls
                className="h-full w-full object-contain bg-[#0B080E]"
              />
              <button
                type="button"
                onClick={() => setVideoMuted((m) => !m)}
                aria-label={videoMuted ? 'Activar audio del video' : 'Silenciar audio del video'}
                className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-medium text-[#FAF4EC] hover:bg-black/80 cursor-pointer"
              >
                {videoMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-[#E6BE73]" />}
                <span>{videoMuted ? 'Escuchar video' : 'Silenciar'}</span>
              </button>
            </>
          ) : (
            <img
              src={item.mediaSrc}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain lg:object-cover object-center bg-[#0B080E]"
            />
          )}
        </div>

        {/* Right love letter & controls */}
        <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 lg:p-10 overflow-y-auto">
          <div className="space-y-5">
            {/* Editorial metadata */}
            <div className="flex items-center gap-2 text-xs text-[#E6BE73] font-medium pr-10">
              <span className="tabular-nums">Día {String(item.day).padStart(2, '0')} de diciembre</span>
              {item.characterName && (
                <>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span>{item.characterName}</span>
                </>
              )}
            </div>

            <div className="space-y-1.5">
              <h2
                id="surprise-modal-title"
                className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF4EC] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                {item.title}
              </h2>
              <p className="text-sm text-[#CBBEB2]">{item.subtitle}</p>
            </div>

            <div className="h-px w-full bg-white/10" />

            <p className="text-sm sm:text-[15.5px] leading-[1.75] text-[#F1E8DF]">
              {item.message}
            </p>

            <p className="font-display italic text-xl text-[#E6BE73] pt-1">
              {item.closingNote}
            </p>
          </div>

          {/* Bottom actions */}
          <div className="mt-8 pt-5 border-t border-white/10 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleHeartReaction}
                className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#C81D3A] px-5 py-3 text-xs sm:text-sm font-semibold text-[#FAF4EC] hover:bg-[#ac1730] transition-colors cursor-pointer"
              >
                <Heart className={`h-4 w-4 ${reacted ? 'fill-current' : ''}`} />
                <span>{reacted ? '¡Recibido con mucho amor!' : item.interactivePrompt}</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleFavorite(item.day)}
                aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
                className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isFavorite
                    ? 'border-[#C81D3A]/60 bg-[#C81D3A]/18 text-[#FAF4EC]'
                    : 'border-white/15 bg-white/5 text-[#CBBEB2] hover:text-[#FAF4EC]'
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-[#C81D3A] text-[#C81D3A]' : ''}`} />
                <span>{isFavorite ? 'Favorito' : 'Guardar'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={() => onNavigate(item.day - 1)}
                className="inline-flex items-center gap-1.5 text-[#CBBEB2] hover:text-[#FAF4EC] disabled:opacity-30 transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Día anterior</span>
              </button>

              <button
                type="button"
                disabled={!hasNext}
                onClick={() => onNavigate(item.day + 1)}
                className="inline-flex items-center gap-1.5 text-[#CBBEB2] hover:text-[#FAF4EC] disabled:opacity-30 transition-colors cursor-pointer"
              >
                <span>Siguiente día</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
