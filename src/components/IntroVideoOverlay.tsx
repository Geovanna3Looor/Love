import { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  ArrowRight,
  X,
} from 'lucide-react';
import { ASSETS, INTRO_SCENES } from '../data/adventData';
import { RomanticCandle } from './RomanticCandle';
import { ChristmasCountdown } from './ChristmasCountdown';
import { musicEngine } from '../lib/romanticAudio';

interface IntroVideoOverlayProps {
  isOpen: boolean;
  onEnterCalendar: (startMusic: boolean) => void;
  onClose?: () => void;
  isReplay?: boolean;
  musicPlaying: boolean;
  onToggleMusic: () => void;
}

export function IntroVideoOverlay({
  isOpen,
  onEnterCalendar,
  onClose,
  isReplay = false,
  musicPlaying,
  onToggleMusic,
}: IntroVideoOverlayProps) {
  const [phase, setPhase] = useState<'candle' | 'playing' | 'finale'>(isReplay ? 'playing' : 'candle');
  const [tapCount, setTapCount] = useState(0);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const startTimeRef = useRef<number>(Date.now());
  const elapsedBeforePauseRef = useRef<number>(0);
  const lastTapRef = useRef<number>(0);
  const tapResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      setPhase(isReplay ? 'playing' : 'candle');
      setTapCount(0);
      setSceneIdx(0);
      setPaused(false);
      setProgress(0);
      startTimeRef.current = Date.now();
      elapsedBeforePauseRef.current = 0;
    }
    return () => {
      if (tapResetTimerRef.current !== null) {
        window.clearTimeout(tapResetTimerRef.current);
      }
    };
  }, [isOpen, isReplay]);

  // Scene progression timer for replay movie mode
  useEffect(() => {
    if (!isOpen || phase !== 'playing' || paused) return;

    const currentScene = INTRO_SCENES[sceneIdx];
    const duration = currentScene.durationMs;
    startTimeRef.current = Date.now() - elapsedBeforePauseRef.current;

    const interval = window.setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);

      if (elapsed >= duration) {
        elapsedBeforePauseRef.current = 0;
        if (sceneIdx < INTRO_SCENES.length - 1) {
          setSceneIdx((prev) => prev + 1);
          setProgress(0);
        } else {
          setPhase('finale');
          setProgress(100);
          confetti({
            particleCount: 80,
            spread: 90,
            origin: { y: 0.55 },
            colors: ['#C81D3A', '#F97316', '#FACC15', '#FAF4EC'],
          });
        }
      }
    }, 60);

    return () => window.clearInterval(interval);
  }, [isOpen, phase, sceneIdx, paused]);

  if (!isOpen) return null;

  const scene = INTRO_SCENES[sceneIdx];

  // Clean double-tap / double-click handler for the pure candle intro (works on mobile & desktop!)
  const handleCandleTap = () => {
    const now = Date.now();
    const withinWindow = now - lastTapRef.current < 900;

    if (tapResetTimerRef.current !== null) {
      window.clearTimeout(tapResetTimerRef.current);
    }

    if (withinWindow || tapCount >= 1) {
      // Second tap! Start romantic music, burst warm heart confetti, and enter seamlessly!
      setTapCount(2);
      musicEngine.playChime();
      confetti({
        particleCount: 75,
        spread: 85,
        origin: { y: 0.48 },
        colors: ['#E11D48', '#F97316', '#FDE047', '#FAF4EC'],
      });
      onEnterCalendar(true);
    } else {
      // First tap! Play gentle chime & show warm hint for second tap
      lastTapRef.current = now;
      setTapCount(1);
      musicEngine.playChime();
      tapResetTimerRef.current = window.setTimeout(() => {
        setTapCount(0);
      }, 1100);
    }
  };

  const handleTogglePause = () => {
    if (paused) {
      startTimeRef.current = Date.now() - elapsedBeforePauseRef.current;
      setPaused(false);
    } else {
      elapsedBeforePauseRef.current = Date.now() - startTimeRef.current;
      setPaused(true);
    }
  };

  const handleJump = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(INTRO_SCENES.length - 1, nextIdx));
    elapsedBeforePauseRef.current = 0;
    startTimeRef.current = Date.now();
    setSceneIdx(clamped);
    setProgress(0);
    setPhase('playing');
    setPaused(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55 }}
      className="fixed inset-0 z-50 bg-[#09060C] text-[#FAF4EC] overflow-y-auto flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={phase === 'candle' ? 'Velita encendida para Joel' : 'Video especial de Navidad para Joel'}
    >
      {/* Subtle warm film grain */}
      <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-20 opacity-30" />

      <AnimatePresence mode="wait">
        {phase === 'candle' && (
          <motion.button
            key="candle-intro"
            type="button"
            onClick={handleCandleTap}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.65 }}
            aria-label="Toca dos veces la velita para entrar"
            className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-10 text-center cursor-pointer select-none touch-manipulation focus:outline-none overflow-hidden"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(249,115,22,0.22) 0%, rgba(185,28,28,0.16) 30%, rgba(15,8,16,0.96) 68%, #070509 100%)',
            }}
          >
            {/* Floating warm glowing hearts around the candle (zero photos!) */}
            {[
              { left: '16%', top: '28%', delay: 0, size: 14 },
              { left: '82%', top: '24%', delay: 1.2, size: 16 },
              { left: '22%', top: '68%', delay: 0.6, size: 12 },
              { left: '78%', top: '66%', delay: 1.8, size: 13 },
              { left: '50%', top: '14%', delay: 0.9, size: 11 },
              { left: '34%', top: '20%', delay: 2.2, size: 9 },
              { left: '66%', top: '76%', delay: 1.5, size: 10 },
            ].map((h, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.25, 0.85, 0.25],
                  scale: [0.9, 1.18, 0.9],
                }}
                transition={{
                  duration: 3.8 + i * 0.4,
                  repeat: Infinity,
                  delay: h.delay,
                  ease: 'easeInOut',
                }}
                className="pointer-events-none absolute z-10"
                style={{ left: h.left, top: h.top }}
              >
                <Heart
                  style={{ width: h.size, height: h.size }}
                  className="fill-[#F97316] text-[#FDE047] drop-shadow-[0_0_12px_rgba(255,160,50,0.85)]"
                />
              </motion.span>
            ))}

            {/* Pure Candle Centerpiece */}
            <div className="relative z-30 flex flex-col items-center space-y-6 max-w-md w-full">
              <motion.div
                animate={
                  tapCount === 1
                    ? { scale: [1, 1.09, 1.03] }
                    : { scale: [1, 1.02, 1] }
                }
                transition={{
                  duration: tapCount === 1 ? 0.35 : 3.2,
                  repeat: tapCount === 1 ? 0 : Infinity,
                  ease: 'easeInOut',
                }}
              >
                <RomanticCandle size="lg" />
              </motion.div>

              <div className="space-y-2.5">
                <p className="font-display italic text-3xl sm:text-4xl text-[#FAF4EC] tracking-tight">
                  Para ti, Joel
                </p>

                {/* Live Ecuador Christmas Countdown right below the candle */}
                <ChristmasCountdown variant="compact" />
              </div>

              {/* Clean, minimal double-tap cue */}
              <motion.div
                animate={{ opacity: [0.55, 1, 0.55] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="pt-2 space-y-2"
              >
                <div className="flex items-center justify-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                      tapCount >= 1 ? 'bg-[#FDE047] shadow-[0_0_10px_#FDE047]' : 'bg-white/30'
                    }`}
                  />
                  <span
                    className={`h-2 w-2 rounded-full transition-colors duration-200 ${
                      tapCount >= 2 ? 'bg-[#FDE047] shadow-[0_0_10px_#FDE047]' : 'bg-white/30'
                    }`}
                  />
                </div>
                <p className="text-xs sm:text-sm tracking-[0.14em] text-[#F6C86E]">
                  {tapCount === 1 ? 'Toca una vez más...' : 'Toca dos veces'}
                </p>
              </motion.div>
            </div>
          </motion.button>
        )}

        {phase === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative flex-1 min-h-screen flex flex-col justify-between"
          >
            {/* Full-bleed animated scene background */}
            <AnimatePresence mode="wait">
              <motion.div
                key={scene.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75 }}
                className="absolute inset-0 overflow-hidden bg-[#0A070D]"
              >
                {scene.mediaType === 'image' ? (
                  <img
                    src={scene.mediaSrc}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover blur-2xl scale-110 opacity-35"
                  />
                ) : (
                  <video
                    src={scene.mediaSrc}
                    muted
                    autoPlay
                    loop
                    playsInline
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover blur-2xl scale-110 opacity-35"
                  />
                )}

                <div className="absolute inset-0 flex items-center justify-center">
                  {scene.mediaType === 'image' ? (
                    <img
                      src={scene.mediaSrc}
                      alt={scene.headline}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full max-w-4xl object-contain md:object-cover ${
                        scene.motion === 'zoom-in' ? 'animate-ken-burns' : 'animate-ken-burns-reverse'
                      }`}
                      style={{ objectPosition: scene.objectPosition ?? 'center' }}
                    />
                  ) : (
                    <video
                      key={scene.mediaSrc}
                      src={scene.mediaSrc}
                      muted
                      autoPlay
                      loop
                      playsInline
                      className="h-full max-h-[82vh] w-auto max-w-[92vw] object-contain rounded-xl shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
                    />
                  )}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#0A070D]/95 via-[#0A070D]/28 to-[#0A070D]/72" />
              </motion.div>
            </AnimatePresence>

            {/* Top cinema progress bars + controls */}
            <div className="relative z-30 px-4 sm:px-8 pt-5 space-y-4">
              <div className="flex items-center gap-1.5 max-w-5xl mx-auto">
                {INTRO_SCENES.map((s, idx) => {
                  const fill = idx < sceneIdx ? 100 : idx === sceneIdx ? progress : 0;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleJump(idx)}
                      aria-label={`Ir a la escena ${idx + 1}: ${s.headline}`}
                      className="h-1 flex-1 rounded-full bg-white/25 overflow-hidden cursor-pointer hover:bg-white/35 transition-colors"
                    >
                      <span
                        className="block h-full bg-[#E6BE73] transition-[width] duration-75"
                        style={{ width: `${fill}%` }}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between max-w-5xl mx-auto">
                <div className="text-xs sm:text-sm text-[#E4D8CC] tabular-nums">
                  <span className="font-semibold text-[#E6BE73]">Nuestra Película</span>
                  <span className="mx-2 opacity-50">·</span>
                  <span>
                    Escena {sceneIdx + 1} de {INTRO_SCENES.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onToggleMusic}
                    aria-label={musicPlaying ? 'Silenciar música' : 'Activar música'}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/40 text-[#FAF4EC] hover:bg-black/65 transition-colors cursor-pointer"
                  >
                    {musicPlaying ? <Volume2 className="h-4 w-4 text-[#E6BE73]" /> : <VolumeX className="h-4 w-4" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => (onClose ? onClose() : onEnterCalendar(true))}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#F6C86E]/40 bg-black/55 px-3.5 py-2 text-xs font-semibold text-[#FAF4EC] hover:bg-[#C81D3A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Volver</span>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom romantic subtitles & playback bar */}
            <div className="relative z-30 px-5 sm:px-10 pb-8 pt-6">
              <div className="max-w-3xl mx-auto text-center space-y-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={scene.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-2.5"
                  >
                    <p className="text-xs sm:text-sm tracking-[0.18em] text-[#E6BE73] font-medium">
                      {scene.eyebrow}
                    </p>
                    <h2
                      className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold text-[#FAF4EC] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
                      style={{ textWrap: 'balance' }}
                    >
                      {scene.headline}
                    </h2>
                    <p className="mx-auto max-w-2xl text-sm sm:text-lg text-[#F4EAE0] leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                      {scene.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleJump(sceneIdx - 1)}
                    disabled={sceneIdx === 0}
                    aria-label="Escena anterior"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black/45 text-[#FAF4EC] hover:bg-white/10 disabled:opacity-35 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleTogglePause}
                    aria-label={paused ? 'Reanudar video' : 'Pausar video'}
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#C81D3A] px-5 text-xs font-semibold text-[#FAF4EC] hover:bg-[#ad1731] transition-colors cursor-pointer"
                  >
                    {paused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4" />}
                    <span>{paused ? 'Reanudar' : 'Pausar'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (sceneIdx < INTRO_SCENES.length - 1) {
                        handleJump(sceneIdx + 1);
                      } else {
                        setPhase('finale');
                        confetti({
                          particleCount: 80,
                          spread: 90,
                          origin: { y: 0.55 },
                          colors: ['#C81D3A', '#F97316', '#FACC15', '#FAF4EC'],
                        });
                      }
                    }}
                    aria-label="Siguiente escena"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black/45 text-[#FAF4EC] hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {phase === 'finale' && (
          <motion.div
            key="finale"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="relative flex-1 min-h-screen flex items-center justify-center p-6 md:p-12"
          >
            <img
              src={ASSETS.comicSiempre}
              alt="Tú y yo siempre, Joel"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A070D] via-[#0A070D]/76 to-[#0A070D]/80" />

            <div className="relative z-30 max-w-2xl w-full text-center space-y-5">
              <RomanticCandle size="md" />

              <h2
                className="font-display text-5xl sm:text-6xl font-semibold text-[#FAF4EC] leading-[1.05]"
                style={{ textWrap: 'balance' }}
              >
                Te amo demasiado, Joel
              </h2>

              <p className="mx-auto max-w-lg text-sm sm:text-base text-[#EAE0D5] leading-relaxed">
                Mientras esta velita brille, recuerda que siempre tienes mi amor, mi apoyo y mi corazón entero. Ahora abre las 24 puertitas que hice con tanto cariño para ti.
              </p>

              <p className="font-display italic text-2xl text-[#F6C86E]">
                — Con todo mi amor, Geovanna
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
                <button
                  type="button"
                  onClick={() => onEnterCalendar(musicPlaying)}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#C81D3A] px-8 py-4 text-sm font-semibold text-[#FAF4EC] shadow-[0_12px_36px_rgba(200,29,58,0.45)] hover:bg-[#ad1731] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Abrir mi Calendario</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleJump(0)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-4 text-sm font-medium text-[#FAF4EC] hover:bg-white/5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ver otra vez</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
