import { useState } from 'react';
import { Music2, Pause, Play, SkipForward, Volume2, VolumeX, ChevronDown, ChevronUp } from 'lucide-react';
import { ROMANTIC_TRACKS } from '../lib/romanticAudio';

interface MusicPlayerProps {
  isPlaying: boolean;
  trackIndex: number;
  volume: number;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onSelectTrack: (idx: number) => void;
  onVolumeChange: (val: number) => void;
}

export function MusicPlayer({
  isPlaying,
  trackIndex,
  volume,
  onTogglePlay,
  onNextTrack,
  onSelectTrack,
  onVolumeChange,
}: MusicPlayerProps) {
  const [expanded, setExpanded] = useState(false);
  const current = ROMANTIC_TRACKS[trackIndex] ?? ROMANTIC_TRACKS[0];

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)]">
      <div className="rounded-xl border border-[#E6BE73]/25 bg-[#140E18]/92 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.55)] text-[#FAF4EC] overflow-hidden transition-all duration-200">
        {/* Compact single bar */}
        <div className="flex items-center gap-3 px-3.5 py-2.5">
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#C81D3A] text-[#FAF4EC] hover:bg-[#a91630] transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-0.5" />}
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="min-w-0 flex-1 text-left cursor-pointer"
            aria-expanded={expanded}
          >
            <div className="flex items-center gap-2">
              <span className="truncate text-xs font-semibold tracking-wide text-[#FAF4EC]">
                {current.title}
              </span>
              {isPlaying && (
                <span aria-hidden="true" className="flex items-end gap-[2px] h-3 shrink-0">
                  <span className="eq-bar w-[2px] h-full bg-[#E6BE73]" style={{ animationDelay: '0s' }} />
                  <span className="eq-bar w-[2px] h-full bg-[#E6BE73]" style={{ animationDelay: '0.25s' }} />
                  <span className="eq-bar w-[2px] h-full bg-[#E6BE73]" style={{ animationDelay: '0.45s' }} />
                </span>
              )}
            </div>
            <p className="truncate text-[11px] text-[#CBBEB2]">
              {isPlaying ? current.mood : 'Música romántica pausada'}
            </p>
          </button>

          <button
            type="button"
            onClick={onNextTrack}
            aria-label="Siguiente melodía"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#CBBEB2] hover:text-[#FAF4EC] hover:bg-white/5 transition-colors cursor-pointer"
          >
            <SkipForward className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Contraer reproductor' : 'Opciones de música'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#CBBEB2] hover:text-[#FAF4EC] hover:bg-white/5 transition-colors cursor-pointer"
          >
            {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
        </div>

        {/* Expanded track selector + volume */}
        {expanded && (
          <div className="border-t border-white/10 px-3.5 py-3 space-y-3 w-72">
            <div className="space-y-1">
              {ROMANTIC_TRACKS.map((track, idx) => {
                const active = idx === trackIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectTrack(idx)}
                    className={`w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C81D3A]/20 text-[#FAF4EC] border border-[#E6BE73]/30'
                        : 'text-[#CBBEB2] hover:bg-white/5 hover:text-[#FAF4EC] border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Music2 className={`h-3.5 w-3.5 shrink-0 ${active ? 'text-[#E6BE73]' : 'text-[#CBBEB2]'}`} />
                      <span className="truncate font-medium">{track.title}</span>
                    </span>
                    <span className="text-[11px] text-[#E6BE73] shrink-0">
                      {active ? (isPlaying ? 'Sonando' : 'Elegida') : 'Oír'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onVolumeChange(volume > 0 ? 0 : 0.85)}
                aria-label={volume > 0 ? 'Silenciar' : 'Activar volumen'}
                className="text-[#CBBEB2] hover:text-[#FAF4EC] cursor-pointer"
              >
                {volume > 0 ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                aria-label="Volumen de la música"
                className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-white/15 accent-[#E6BE73]"
              />
              <span className="text-[11px] tabular-nums text-[#CBBEB2] w-8 text-right">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
