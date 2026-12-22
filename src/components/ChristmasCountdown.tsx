import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';

interface TimeParts {
  isChristmas: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ecuadorClock: string;
}

// Ecuador (America/Guayaquil) is strictly UTC-5 year-round (no DST).
function computeEcuadorChristmasState(): TimeParts {
  const nowMs = Date.now();
  const now = new Date(nowMs);

  // Format current clock in America/Guayaquil timezone
  const ecuadorClock = new Intl.DateTimeFormat('es-EC', {
    timeZone: 'America/Guayaquil',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(now);

  // Get current year/month/day in Ecuador
  const dateParts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Guayaquil',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(now);

  const ecYear = Number(dateParts.find((p) => p.type === 'year')?.value ?? now.getUTCFullYear());

  // Dec 25 00:00:00 UTC-5 == Dec 25 05:00:00 UTC
  const christmasThisYearMs = Date.UTC(ecYear, 11, 25, 5, 0, 0);
  const christmasLastYearMs = Date.UTC(ecYear - 1, 11, 25, 5, 0, 0);

  let isChristmas = false;
  let diffMs = 0;

  if (nowMs >= christmasThisYearMs) {
    // Christmas has arrived! Keep counting forward continuously!
    isChristmas = true;
    diffMs = nowMs - christmasThisYearMs;
  } else if (nowMs - christmasLastYearMs < 1000 * 60 * 60 * 24 * 12) {
    // Early January grace window: still counting forward since Dec 25
    isChristmas = true;
    diffMs = nowMs - christmasLastYearMs;
  } else {
    // Counting down to upcoming Dec 25 00:00 Ecuador time
    isChristmas = false;
    diffMs = Math.max(0, christmasThisYearMs - nowMs);
  }

  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return { isChristmas, days, hours, minutes, seconds, ecuadorClock };
}

interface ChristmasCountdownProps {
  variant?: 'full' | 'compact';
}

export function ChristmasCountdown({ variant = 'full' }: ChristmasCountdownProps) {
  const [time, setTime] = useState<TimeParts>(() => computeEcuadorChristmasState());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(computeEcuadorChristmasState());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  if (variant === 'compact') {
    return (
      <div className="text-center space-y-1.5 select-none">
        <p className="text-[11px] tracking-[0.18em] text-[#F6C86E]/90 font-medium">
          {time.isChristmas ? '¡Feliz Navidad, mi amor! · Sigue latiendo' : 'Falta para Navidad · Hora de Ecuador'}
        </p>
        <div className="inline-flex items-baseline gap-2 sm:gap-3 font-display tabular-nums text-[#FAF4EC]">
          <span className="text-2xl sm:text-3xl font-semibold">{pad(time.days)}</span>
          <span className="text-[11px] text-[#E4D8CC]/75 font-sans">d</span>
          <span className="text-2xl sm:text-3xl font-semibold">{pad(time.hours)}</span>
          <span className="text-[11px] text-[#E4D8CC]/75 font-sans">h</span>
          <span className="text-2xl sm:text-3xl font-semibold">{pad(time.minutes)}</span>
          <span className="text-[11px] text-[#E4D8CC]/75 font-sans">m</span>
          <span className="text-2xl sm:text-3xl font-semibold text-[#F6C86E]">{pad(time.seconds)}</span>
          <span className="text-[11px] text-[#E4D8CC]/75 font-sans">s</span>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#E6BE73]/28 bg-gradient-to-br from-[#1B111C] via-[#130D17] to-[#1A0E16] p-6 sm:p-8 shadow-[0_18px_50px_rgba(0,0,0,0.45)] space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-2 text-xs tracking-[0.18em] text-[#F6C86E] font-medium">
            {time.isChristmas ? (
              <Heart className="h-3.5 w-3.5 fill-[#C81D3A] text-[#C81D3A]" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-[#F6C86E]" />
            )}
            <span>
              {time.isChristmas
                ? '¡Llegó la Navidad, Joel! Y nuestro reloj sigue sumando'
                : 'Cuenta regresiva para Navidad'}
            </span>
          </p>
          <p className="text-xs text-[#CBBEB2]">
            Hora de Ecuador (Guayaquil) · <span className="tabular-nums text-[#FAF4EC]">{time.ecuadorClock}</span>
          </p>
        </div>

        {time.isChristmas && (
          <button
            type="button"
            onClick={() =>
              confetti({
                particleCount: 85,
                spread: 90,
                origin: { y: 0.55 },
                colors: ['#C81D3A', '#F97316', '#FACC15', '#FAF4EC'],
              })
            }
            className="inline-flex items-center gap-2 rounded-lg bg-[#C81D3A] px-4 py-2 text-xs font-semibold text-[#FAF4EC] hover:bg-[#ad1630] transition-colors cursor-pointer whitespace-nowrap w-fit"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Celebrar Navidad</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-4 gap-3 sm:gap-5">
        {[
          { value: pad(time.days), label: 'Días' },
          { value: pad(time.hours), label: 'Horas' },
          { value: pad(time.minutes), label: 'Minutos' },
          { value: pad(time.seconds), label: 'Segundos', highlight: true },
        ].map((unit) => (
          <div
            key={unit.label}
            className="rounded-xl border border-white/10 bg-black/30 py-4 px-2 sm:px-4 text-center space-y-1"
          >
            <div
              className={`font-display text-4xl sm:text-5xl md:text-6xl font-semibold tabular-nums leading-none ${
                unit.highlight ? 'text-[#F6C86E]' : 'text-[#FAF4EC]'
              }`}
            >
              {unit.value}
            </div>
            <div className="text-[11px] sm:text-xs text-[#CBBEB2]">{unit.label}</div>
          </div>
        ))}
      </div>

      <p className="text-center text-xs text-[#DFD3C7]/90">
        {time.isChristmas
          ? 'Ya es Navidad juntos, mi amor. El contador no se detiene para seguir celebrando cada segundo contigo.'
          : 'Cuando llegue el 25 de diciembre a las 00:00 en Ecuador, la Navidad empezará y el reloj seguirá contando cada instante juntos.'}
      </p>
    </div>
  );
}
