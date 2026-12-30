'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Music, VolumeX } from 'lucide-react';
import { usePathname } from '@/i18n/routing';

const BEAT = 0.32;
const C = 523.25, D = 587.33, E = 659.25, F = 698.46, G = 783.99;

// Jingle Bells chorus (1857, public domain) as [frequency, beats]
const opening: [number, number][] = [
  [E, 1], [E, 1], [E, 2], [E, 1], [E, 1], [E, 2],
  [E, 1], [G, 1], [C, 1.5], [D, 0.5], [E, 4],
  [F, 1], [F, 1], [F, 1.5], [F, 0.5], [F, 1], [E, 1], [E, 1], [E, 0.5], [E, 0.5],
];
const melody: [number, number][] = [
  ...opening, [E, 1], [D, 1], [D, 1], [E, 1], [D, 2], [G, 2],
  ...opening, [G, 1], [G, 1], [F, 1], [D, 1], [C, 4], [0, 4],
];

function bell(ctx: AudioContext, out: AudioNode, frequency: number, at: number) {
  // A bell is a fundamental plus quieter, faster-fading overtones
  for (const [ratio, level, decay] of [[1, 0.5, 1.4], [2, 0.18, 0.8], [2.76, 0.1, 0.45]]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = frequency * ratio;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + decay);
    osc.connect(gain).connect(out);
    osc.start(at);
    osc.stop(at + decay);
  }
}

/** Off until tapped: browsers block autoplay, and shoppers may be somewhere quiet. */
export function ChristmasMusic() {
  const t = useTranslations('common');
  const pathname = usePathname();
  const [playing, setPlaying] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);

  const stop = useCallback(() => {
    stopRef.current?.();
    stopRef.current = null;
    setPlaying(false);
  }, []);

  const start = () => {
    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = 0.22;
    master.connect(ctx.destination);
    void ctx.resume();

    let index = 0;
    let nextAt = ctx.currentTime + 0.1;
    const timer = window.setInterval(() => {
      // Christmas ended while the music was on
      if (document.documentElement.dataset.season !== 'christmas') return stop();
      while (nextAt < ctx.currentTime + 0.4) {
        const [frequency, beats] = melody[index];
        if (frequency) bell(ctx, master, frequency, nextAt);
        nextAt += beats * BEAT;
        index = (index + 1) % melody.length;
      }
    }, 100);

    const onVisibility = () => void (document.hidden ? ctx.suspend() : ctx.resume());
    document.addEventListener('visibilitychange', onVisibility);

    stopRef.current = () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
      void ctx.close();
    };
    setPlaying(true);
  };

  useEffect(() => () => stopRef.current?.(), []);
  useEffect(() => {
    if (pathname.startsWith('/admin')) stop();
  }, [pathname, stop]);

  const label = playing ? t('stopMusic') : t('playMusic');

  return (
    <button
      type="button"
      onClick={playing ? stop : start}
      aria-label={label}
      title={label}
      className="season-only fixed bottom-4 start-4 z-40 w-12 h-12 inline-flex items-center justify-center rounded-full bg-primary-800 text-pistachio-300 border border-pistachio-300 shadow-lg hover:bg-primary-900 transition-colors"
    >
      {playing ? <VolumeX className="w-5 h-5" /> : <Music className="w-5 h-5" />}
    </button>
  );
}
