import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowDown, Film, Heart, Play, RotateCcw, Sparkles } from 'lucide-react';
import {
  ADVENT_DAYS,
  ASSETS,
  PHOTO_MOSAIC,
  type AdventCategory,
  type AdventDay,
} from './data/adventData';
import { ROMANTIC_TRACKS, musicEngine } from './lib/romanticAudio';
import { SnowCanvas } from './components/SnowCanvas';
import { FairyLights } from './components/FairyLights';
import { MusicPlayer } from './components/MusicPlayer';
import { IntroVideoOverlay } from './components/IntroVideoOverlay';
import { AdventDoorCard } from './components/AdventDoorCard';
import { DaySurpriseModal } from './components/DaySurpriseModal';
import { VideoReelSection } from './components/VideoReelSection';
import { RomanticCandle } from './components/RomanticCandle';
import { ChristmasCountdown } from './components/ChristmasCountdown';

type FilterMode = 'all' | 'opened' | 'favorites' | AdventCategory;

const STORAGE_KEYS = {
  opened: 'joel_adviento_opened_v1',
  favorites: 'joel_adviento_favorites_v1',
};

function readNumberArray(key: string): number[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [isReplayIntro, setIsReplayIntro] = useState(false);

  const [openedDays, setOpenedDays] = useState<number[]>(() => readNumberArray(STORAGE_KEYS.opened));
  const [favoriteDays, setFavoriteDays] = useState<number[]>(() => readNumberArray(STORAGE_KEYS.favorites));

  const [selectedDay, setSelectedDay] = useState<AdventDay | null>(null);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [heroToggle, setHeroToggle] = useState(false);

  // Music state — boosted default volume for clear playback on phones & laptops
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.85);

  // Persist user progress in localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.opened, JSON.stringify(openedDays));
    } catch {
      // ignore storage errors
    }
  }, [openedDays]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favoriteDays));
    } catch {
      // ignore
    }
  }, [favoriteDays]);

  // Subtle hero portrait cycle every 7 seconds
  useEffect(() => {
    const id = window.setInterval(() => setHeroToggle((prev) => !prev), 7000);
    return () => window.clearInterval(id);
  }, []);

  // Stop music cleanly on unmount
  useEffect(() => {
    return () => musicEngine.stop();
  }, []);

  const handleToggleMusic = () => {
    if (musicPlaying) {
      musicEngine.stop();
      setMusicPlaying(false);
    } else {
      musicEngine.setVolume(volume);
      musicEngine.start(ROMANTIC_TRACKS[trackIndex].id);
      setMusicPlaying(true);
    }
  };

  const handleSelectTrack = (idx: number) => {
    setTrackIndex(idx);
    musicEngine.setVolume(volume);
    musicEngine.setTrack(ROMANTIC_TRACKS[idx].id);
    if (!musicPlaying) {
      musicEngine.start(ROMANTIC_TRACKS[idx].id);
      setMusicPlaying(true);
    }
  };

  const handleNextTrack = () => {
    const next = (trackIndex + 1) % ROMANTIC_TRACKS.length;
    handleSelectTrack(next);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    musicEngine.setVolume(val);
  };

  const handleEnterCalendar = (shouldStartMusic: boolean) => {
    setShowIntro(false);
    if (shouldStartMusic && !musicPlaying) {
      musicEngine.setVolume(volume);
      musicEngine.start(ROMANTIC_TRACKS[trackIndex].id);
      setMusicPlaying(true);
    }
  };

  const handleOpenDay = (item: AdventDay) => {
    const firstTime = !openedDays.includes(item.day);
    if (firstTime) {
      setOpenedDays((prev) => [...prev, item.day]);
      musicEngine.playChime();
      confetti({
        particleCount: item.day === 24 ? 110 : 48,
        spread: item.day === 24 ? 100 : 68,
        origin: { y: 0.58 },
        colors: ['#C81D3A', '#E6BE73', '#FAF4EC', '#FF8BA7'],
      });
    }
    setSelectedDay(item);
  };

  const handleOpenNext = () => {
    const next = ADVENT_DAYS.find((d) => !openedDays.includes(d.day)) ?? ADVENT_DAYS[0];
    document.getElementById('calendario')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => handleOpenDay(next), 320);
  };

  const handleToggleFavorite = (day: number) => {
    setFavoriteDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleOpenAll = () => {
    setOpenedDays(ADVENT_DAYS.map((d) => d.day));
    musicEngine.playChime();
    confetti({
      particleCount: 90,
      spread: 95,
      origin: { y: 0.45 },
      colors: ['#C81D3A', '#E6BE73', '#FAF4EC'],
    });
  };

  const handleResetAll = () => {
    setOpenedDays([]);
  };

  const filteredDays = useMemo(() => {
    return ADVENT_DAYS.filter((item) => {
      if (filter === 'all') return true;
      if (filter === 'opened') return openedDays.includes(item.day);
      if (filter === 'favorites') return favoriteDays.includes(item.day);
      return item.category === filter;
    });
  }, [filter, openedDays, favoriteDays]);

  const filterTabs: { id: FilterMode; label: string }[] = [
    { id: 'all', label: 'Todos (24)' },
    { id: 'personaje', label: 'Personajes' },
    { id: 'video', label: 'Videos' },
    { id: 'amor', label: 'Cartas' },
    { id: 'favorites', label: `Favoritas (${favoriteDays.length})` },
  ];

  const handleReplayIntro = () => {
    setIsReplayIntro(true);
    setShowIntro(true);
  };

  return (
    <div className="relative min-h-screen text-[#FAF4EC] overflow-x-clip">
      {/* Interactive Snow Canvas */}
      <SnowCanvas intensity={showIntro ? 'festive' : 'gentle'} />

      {/* Top Navigation Bar - clean 3-zone contract */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0C0910]/86 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 sm:px-8 py-4">
          {/* Zone 1: Single-line display wordmark */}
          <a
            href="#inicio"
            className="font-display text-2xl font-semibold tracking-tight text-[#FAF4EC] whitespace-nowrap shrink-0"
          >
            Para Joel
          </a>

          {/* Zone 2: 3 concise single-line links */}
          <nav className="hidden md:flex items-center gap-7 text-sm text-[#D8CCC0]">
            <a href="#calendario" className="hover:text-[#FAF4EC] transition-colors whitespace-nowrap shrink-0">
              Calendario
            </a>
            <a href="#videos" className="hover:text-[#FAF4EC] transition-colors whitespace-nowrap shrink-0">
              Videos
            </a>
            <a href="#nosotros" className="hover:text-[#FAF4EC] transition-colors whitespace-nowrap shrink-0">
              Nosotros
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleReplayIntro}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C81D3A] px-4 py-2 text-xs font-semibold text-[#FAF4EC] hover:bg-[#ad1630] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Ver video intro</span>
            </button>
          </div>
        </div>
      </header>

      {/* Delicate twinkling Christmas lights strand */}
      <FairyLights />

      <main id="inicio" className="relative z-20">
        {/* Split-Screen Editorial Hero */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-8 sm:pt-14 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left typographic column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center space-y-6"
            >
              <div className="flex items-center gap-4">
                <RomanticCandle size="sm" className="!mx-0 -my-4 shrink-0" />
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm tracking-[0.18em] text-[#F6C86E] font-medium">
                    Navidad 2026 · De Geovanna para Joel
                  </p>
                  <p className="font-display italic text-xl text-[#EED9C4]">
                    Una luz encendida por nuestro amor
                  </p>
                </div>
              </div>

              <h1
                className="font-display text-5xl sm:text-6xl xl:text-[4.25rem] font-semibold leading-[1.03] text-[#FAF4EC]"
                style={{ textWrap: 'balance' }}
              >
                24 días para recordarte cuánto te amo
              </h1>

              <p className="max-w-lg text-sm sm:text-base leading-[1.7] text-[#DFD3C7]">
                Armé este calendario de adviento con tus personajes favoritos, tus mejores videos y todos los mensajes bonitos que quiero que leas cada vez que te haga falta una sonrisa.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={handleOpenNext}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#C81D3A] px-6 py-3.5 text-sm font-semibold text-[#FAF4EC] shadow-[0_12px_30px_rgba(200,29,58,0.38)] hover:bg-[#ad1630] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Abrir siguiente sorpresa</span>
                </button>

                <button
                  type="button"
                  onClick={handleReplayIntro}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E6BE73]/35 px-5 py-3.5 text-sm font-medium text-[#FAF4EC] hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Film className="h-4 w-4 text-[#E6BE73]" />
                  <span>Ver película</span>
                </button>
              </div>
            </motion.div>

            {/* Right visual anchor: custom Miles & Gwen comic portraits of Joel & Geovanna */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <button
                type="button"
                onClick={() => setHeroToggle((prev) => !prev)}
                aria-label="Cambiar ilustración de portada"
                className="group relative block h-full min-h-[360px] sm:min-h-[460px] w-full overflow-hidden rounded-2xl border border-[#E6BE73]/30 bg-[#16101B] shadow-[0_24px_70px_rgba(0,0,0,0.6)] cursor-pointer text-left"
              >
                <AnimatePresence mode="wait">
                  <motion.img
                    key={heroToggle ? 'conexion' : 'siempre'}
                    src={heroToggle ? ASSETS.comicConexion : ASSETS.comicSiempre}
                    alt="Ilustración romántica de Joel y Geovanna estilo Spider-Verse"
                    referrerPolicy="no-referrer"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0910]/82 via-transparent to-transparent" />
                <div className="absolute bottom-5 inset-x-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#E6BE73] font-medium">
                      Dos universos, una conexión
                    </p>
                    <p className="font-display italic text-2xl text-[#FAF4EC]">
                      Tú y yo, siempre
                    </p>
                  </div>
                  <span className="text-xs text-[#E4D8CC]/85 group-hover:text-[#E6BE73] transition-colors whitespace-nowrap">
                    Toca para cambiar
                  </span>
                </div>
              </button>
            </motion.div>
          </div>

          {/* Live Ecuador Christmas Countdown Timer (counts forward once Dec 25 arrives!) */}
          <div className="mt-10 space-y-5">
            <ChristmasCountdown variant="full" />

            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
              <div className="bg-[#120D17] px-5 py-4 space-y-0.5">
                <p className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#FAF4EC]">
                  {openedDays.length} <span className="text-lg text-[#CBBEB2]">/ 24</span>
                </p>
                <p className="text-xs text-[#CBBEB2]">Sorpresas abiertas</p>
              </div>
              <div className="bg-[#120D17] px-5 py-4 space-y-0.5">
                <p className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#E6BE73]">
                  {favoriteDays.length}
                </p>
                <p className="text-xs text-[#CBBEB2]">Mensajes favoritos</p>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle animated marquee ribbon divider */}
        <div
          aria-hidden="true"
          className="border-y border-[#E6BE73]/18 bg-[#140E18]/75 py-3 overflow-hidden select-none"
        >
          <div className="animate-marquee flex whitespace-nowrap text-xs sm:text-sm tracking-[0.18em] text-[#E6BE73]/85 font-medium">
            {Array.from({ length: 2 }).map((_, loopIdx) => (
              <span key={loopIdx} className="inline-flex items-center gap-8 pr-8">
                <span>Te amo, Joel</span>
                <span>·</span>
                <span>Tú y yo, siempre</span>
                <span>·</span>
                <span>Feliz Navidad mi amor</span>
                <span>·</span>
                <span>Dos universos, una conexión</span>
                <span>·</span>
                <span>Mi superhéroe favorito</span>
                <span>·</span>
                <span>Con todo mi cariño, Geovanna</span>
                <span>·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Main 24-Day Interactive Advent Calendar */}
        <section id="calendario" className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs tracking-[0.18em] text-[#E6BE73] font-medium">
                1 al 24 de diciembre
              </p>
              <h2
                className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF4EC] leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Tu calendario de adviento
              </h2>
              <p className="text-sm text-[#CBBEB2]">
                Todas las puertas están listas para ti. Ábrelas en orden o elige el número que te llame más la atención.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleOpenAll}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6BE73]/35 bg-[#E6BE73]/10 px-4 py-2 text-xs font-semibold text-[#E6BE73] hover:bg-[#E6BE73]/18 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Abrir todas</span>
              </button>
              {openedDays.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-4 py-2 text-xs font-medium text-[#CBBEB2] hover:text-[#FAF4EC] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Volver a envolver</span>
                </button>
              )}
            </div>
          </div>

          {/* Interactive segmented filter bar */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#150F1A] border border-white/10 w-fit max-w-full">
            {filterTabs.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#C81D3A] text-[#FAF4EC]'
                      : 'text-[#CBBEB2] hover:text-[#FAF4EC] hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Advent Doors Grid */}
          {filteredDays.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {filteredDays.map((item, idx) => (
                <AdventDoorCard
                  key={item.day}
                  item={item}
                  index={idx}
                  isOpened={openedDays.includes(item.day)}
                  isFavorite={favoriteDays.includes(item.day)}
                  onOpen={handleOpenDay}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-[#140E18] p-12 text-center space-y-3">
              <Heart className="h-8 w-8 mx-auto text-[#C81D3A]/60" />
              <p className="font-display text-2xl text-[#FAF4EC]">
                Aún no tienes mensajes favoritos guardados
              </p>
              <p className="text-sm text-[#CBBEB2]">
                Abre cualquier puerta y toca el corazón para guardar aquí tus frases preferidas.
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-[#C81D3A] px-5 py-2.5 text-xs font-semibold text-[#FAF4EC] cursor-pointer"
              >
                <span>Ver las 24 puertas</span>
              </button>
            </div>
          )}

          {/* Subtle scroll prompt to videos */}
          <div className="flex justify-center pt-4">
            <a
              href="#videos"
              className="inline-flex items-center gap-2 text-xs text-[#E6BE73]/85 hover:text-[#E6BE73] transition-colors"
            >
              <span>Sigue bajando para ver tus videos</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </section>

        {/* Interactive Video Reel Memories Section */}
        <VideoReelSection />

        {/* Closing Gallery & Final Love Letter */}
        <section id="nosotros" className="border-t border-white/10 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-5">
                <RomanticCandle size="sm" className="!mx-0 -mb-2" />
                <p className="text-xs tracking-[0.18em] text-[#F6C86E] font-medium">
                  Carta final de Navidad
                </p>
                <h2
                  className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF4EC] leading-[1.06]"
                  style={{ textWrap: 'balance' }}
                >
                  Gracias por existir en mi vida
                </h2>
                <p className="text-sm sm:text-[15.5px] leading-[1.75] text-[#E0D4C8]">
                  Quería hacerte algo distinto, algo que puedas abrir cuando estés feliz, cuando me extrañes o cuando solo quieras recordar cuánto te quiero. Nunca olvides lo especial que eres para mí, Joel. Eres mi persona favorita en este universo y en todos los demás.
                </p>
                <p className="font-display italic text-2xl text-[#E6BE73]">
                  Te amo muchísimo. — Geovanna
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {PHOTO_MOSAIC.map((photo, idx) => (
                  <motion.div
                    key={photo.src}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-white/12 bg-[#16101B]"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3">
                      <span className="text-xs text-[#FAF4EC] font-medium">
                        {photo.caption}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-20 border-t border-white/10 py-8 pb-24 sm:pb-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#CBBEB2]">
          <p>Hecho con todo mi amor para Joel · Navidad 2026</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={handleReplayIntro}
              className="hover:text-[#E6BE73] transition-colors cursor-pointer"
            >
              Repetir película
            </button>
            <a href="#calendario" className="hover:text-[#E6BE73] transition-colors">
              Volver arriba
            </a>
          </div>
        </div>
      </footer>

      {/* Persistent Romantic Music Player */}
      <MusicPlayer
        isPlaying={musicPlaying}
        trackIndex={trackIndex}
        volume={volume}
        onTogglePlay={handleToggleMusic}
        onNextTrack={handleNextTrack}
        onSelectTrack={handleSelectTrack}
        onVolumeChange={handleVolumeChange}
      />

      {/* Cinematic Intro Video Overlay */}
      <AnimatePresence>
        {showIntro && (
          <IntroVideoOverlay
            isOpen={showIntro}
            isReplay={isReplayIntro}
            onEnterCalendar={handleEnterCalendar}
            onClose={() => setShowIntro(false)}
            musicPlaying={musicPlaying}
            onToggleMusic={handleToggleMusic}
          />
        )}
      </AnimatePresence>

      {/* Day Surprise Detail Modal */}
      <AnimatePresence>
        {selectedDay && (
          <DaySurpriseModal
            item={selectedDay}
            isFavorite={favoriteDays.includes(selectedDay.day)}
            onToggleFavorite={handleToggleFavorite}
            onClose={() => setSelectedDay(null)}
            onNavigate={(nextDayNum) => {
              const target = ADVENT_DAYS.find((d) => d.day === nextDayNum);
              if (target) handleOpenDay(target);
            }}
            hasPrev={selectedDay.day > 1}
            hasNext={selectedDay.day < 24}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
