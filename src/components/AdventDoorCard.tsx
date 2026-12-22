import { motion } from 'framer-motion';
import { Film, Gift, Heart, Sparkles } from 'lucide-react';
import type { AdventDay } from '../data/adventData';

interface AdventDoorCardProps {
  item: AdventDay;
  isOpened: boolean;
  isFavorite: boolean;
  onOpen: (item: AdventDay) => void;
  index: number;
}

const ACCENT_SURFACE: Record<AdventDay['themeAccent'], { closed: string; ribbon: string; number: string }> = {
  cranberry: {
    closed: 'bg-gradient-to-br from-[#3D121E] via-[#270D17] to-[#170A12] border-[#C81D3A]/40 hover:border-[#E6BE73]/65',
    ribbon: 'bg-[#C81D3A]/80',
    number: 'text-[#FAF4EC]',
  },
  pine: {
    closed: 'bg-gradient-to-br from-[#16332A] via-[#10241F] to-[#0B1715] border-[#2F7D62]/45 hover:border-[#E6BE73]/65',
    ribbon: 'bg-[#E6BE73]/75',
    number: 'text-[#FAF4EC]',
  },
  gold: {
    closed: 'bg-gradient-to-br from-[#382A16] via-[#231A10] to-[#14100C] border-[#E6BE73]/45 hover:border-[#E6BE73]/85',
    ribbon: 'bg-[#C81D3A]/85',
    number: 'text-[#E6BE73]',
  },
  crimson: {
    closed: 'bg-gradient-to-br from-[#451421] via-[#280D15] to-[#160A10] border-[#D93654]/45 hover:border-[#E6BE73]/70',
    ribbon: 'bg-[#E6BE73]/75',
    number: 'text-[#FAF4EC]',
  },
};

function getCategoryLabel(cat: AdventDay['category']) {
  switch (cat) {
    case 'amor':
      return 'Carta especial';
    case 'personaje':
      return 'Personaje';
    case 'video':
      return 'Video recuerdo';
    default:
      return 'Recuerdo';
  }
}

export function AdventDoorCard({ item, isOpened, isFavorite, onOpen, index }: AdventDoorCardProps) {
  const palette = ACCENT_SURFACE[item.themeAccent];
  const isDay24 = item.day === 24;
  const previewSrc = item.mediaType === 'video' ? item.posterSrc ?? '' : item.mediaSrc;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay: Math.min(index * 0.03, 0.35), ease: [0.16, 1, 0.3, 1] }}
      className={`${isDay24 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
    >
      <motion.button
        type="button"
        onClick={() => onOpen(item)}
        whileHover={{ y: -5, scale: 1.015 }}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        aria-label={
          isOpened
            ? `Día ${item.day} abierto: ${item.title}`
            : `Abrir sorpresa del día ${item.day}: ${item.title}`
        }
        className={`group relative w-full text-left overflow-hidden rounded-2xl border transition-colors duration-200 cursor-pointer ${
          isDay24 ? 'min-h-[250px] sm:min-h-[268px]' : 'aspect-[4/4.35] sm:aspect-[4/4.25]'
        } ${
          isOpened
            ? 'border-[#E6BE73]/45 bg-[#16101B]'
            : palette.closed
        } shadow-[0_14px_34px_rgba(0,0,0,0.38)]`}
      >
        {!isOpened ? (
          /* Unopened festive gift door */
          <div className="relative h-full w-full p-5 flex flex-col justify-between">
            {/* Subtle cross-ribbon lines */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1.5px] opacity-25 group-hover:opacity-45 transition-opacity ${palette.ribbon}`}
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1.5px] opacity-25 group-hover:opacity-45 transition-opacity ${palette.ribbon}`}
            />

            {/* Soft hover glow */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(230,190,115,0.16),transparent_62%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            {/* Top row */}
            <div className="relative z-10 flex items-start justify-between gap-2">
              <span className="text-[11px] font-medium tracking-wide text-[#E4D8CC]/80">
                Dic {String(item.day).padStart(2, '0')}
              </span>
              {item.mediaType === 'video' ? (
                <Film className="h-4 w-4 text-[#E6BE73]/85 shrink-0" />
              ) : isDay24 ? (
                <Sparkles className="h-4 w-4 text-[#E6BE73] shrink-0" />
              ) : (
                <Gift className="h-4 w-4 text-[#E6BE73]/75 shrink-0" />
              )}
            </div>

            {/* Center giant editorial day number */}
            <div className="relative z-10 my-auto text-center">
              <div
                className={`font-display font-semibold tabular-nums leading-none tracking-tight transition-transform duration-300 group-hover:scale-110 ${
                  isDay24 ? 'text-7xl sm:text-8xl' : 'text-6xl sm:text-[4.25rem]'
                } ${palette.number}`}
              >
                {item.day}
              </div>
              {isDay24 && (
                <p className="mt-2 font-display italic text-xl text-[#E6BE73]">
                  Sorpresa final de Navidad
                </p>
              )}
            </div>

            {/* Bottom quiet callout */}
            <div className="relative z-10 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
              <span className="truncate text-xs text-[#E4D8CC]/90">
                {getCategoryLabel(item.category)}
              </span>
              <span className="text-xs font-medium text-[#E6BE73] shrink-0 group-hover:translate-x-0.5 transition-transform">
                Abrir
              </span>
            </div>
          </div>
        ) : (
          /* Opened door reveals image / video memory */
          <div className="relative h-full w-full">
            {previewSrc ? (
              <img
                src={previewSrc}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#3D121E] to-[#120D17]" />
            )}

            {/* Measured dark scrim for crisp text */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B080E]/94 via-[#0B080E]/38 to-[#0B080E]/20" />

            {/* Top day number + favorite icon */}
            <div className="absolute top-3.5 inset-x-4 flex items-center justify-between">
              <span className="font-display text-2xl font-semibold tabular-nums text-[#E6BE73] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                {String(item.day).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5">
                {item.mediaType === 'video' && (
                  <Film className="h-4 w-4 text-[#FAF4EC] drop-shadow" />
                )}
                {isFavorite && (
                  <Heart className="h-4 w-4 fill-[#C81D3A] text-[#C81D3A] drop-shadow" />
                )}
              </div>
            </div>

            {/* Bottom revealed caption */}
            <div className="absolute bottom-0 inset-x-0 p-4 space-y-1">
              <p className="text-[11px] text-[#E6BE73] font-medium truncate">
                {item.characterName ?? getCategoryLabel(item.category)}
              </p>
              <h3 className="font-display text-xl sm:text-[1.4rem] font-semibold leading-tight text-[#FAF4EC] line-clamp-2">
                {item.title}
              </h3>
            </div>
          </div>
        )}
      </motion.button>
    </motion.div>
  );
}
