import { useCallback, useEffect, useRef, useState } from 'react';
import { MusicEngine, tracks } from '../audio/musicEngine';

const STORAGE_KEY = 'cobalt-phoenix-music';

interface Saved {
  muted: boolean;
  volume: number;
  trackId: string;
}

const load = (): Saved => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') as Partial<Saved>;
    return {
      muted: raw.muted ?? false,
      volume: typeof raw.volume === 'number' ? raw.volume : 0.6,
      trackId: raw.trackId ?? tracks[0].id,
    };
  } catch {
    return { muted: false, volume: 0.6, trackId: tracks[0].id };
  }
};

/** Scroll position -> 1 (top of the page) .. 0 (hero is out of view) */
const scrollFade = () => Math.max(0, Math.min(1, 1 - window.scrollY / (window.innerHeight * 0.85)));

export function useMusic() {
  const [saved] = useState(load);
  const engine = useRef<MusicEngine | null>(null);
  const [muted, setMuted] = useState(saved.muted);
  const [volume, setVolume] = useState(saved.volume);
  const [trackIndex, setTrackIndex] = useState(() => Math.max(0, tracks.findIndex((t) => t.id === saved.trackId)));
  const [started, setStarted] = useState(false);
  const [silentByScroll, setSilentByScroll] = useState(false);
  const fade = useRef(1);
  const starting = useRef(false);
  const latest = useRef({ muted: saved.muted, volume: saved.volume, trackIndex });

  useEffect(() => {
    latest.current = { muted, volume, trackIndex };
  }, [muted, volume, trackIndex]);

  const getEngine = () => (engine.current ??= new MusicEngine());

  const applyVolume = useCallback(() => {
    const { muted: m, volume: v } = latest.current;
    getEngine().setVolume(m ? 0 : v * v * fade.current);
  }, []);

  const start = useCallback(
    async (index: number) => {
      applyVolume();
      const ok = await getEngine().play(tracks[index]);
      setStarted(ok);
      return ok;
    },
    [applyVolume],
  );

  // Browsers only allow audio after a gesture, so begin on the first one outside the music widget.
  useEffect(() => {
    if (started) return;
    const unlock = (e: Event) => {
      if ((e.target as Element | null)?.closest?.('[data-music-widget]')) return;
      if (latest.current.muted || starting.current) return;
      starting.current = true;
      void start(latest.current.trackIndex).finally(() => {
        starting.current = false;
      });
    };
    const events = ['pointerdown', 'keydown', 'touchend', 'click'] as const;
    events.forEach((n) => window.addEventListener(n, unlock));
    return () => events.forEach((n) => window.removeEventListener(n, unlock));
  }, [started, start]);

  useEffect(() => {
    const onScroll = () => {
      fade.current = scrollFade();
      setSilentByScroll(fade.current < 0.03);
      if (engine.current) applyVolume();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [applyVolume]);

  useEffect(() => {
    if (engine.current) applyVolume();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ muted, volume, trackId: tracks[trackIndex].id }));
  }, [muted, volume, trackIndex, applyVolume]);

  useEffect(() => () => engine.current?.stop(), []);

  const toggleMute = useCallback(() => {
    if (!started) {
      latest.current.muted = false;
      setMuted(false);
      void start(latest.current.trackIndex);
      return;
    }
    setMuted((m) => !m);
  }, [started, start]);

  const selectTrack = useCallback(
    (index: number) => {
      const next = (index + tracks.length) % tracks.length;
      latest.current.muted = false;
      latest.current.trackIndex = next;
      setTrackIndex(next);
      setMuted(false);
      void start(next);
    },
    [start],
  );

  return {
    tracks,
    track: tracks[trackIndex],
    trackIndex,
    muted,
    volume,
    started,
    silentByScroll,
    toggleMute,
    setVolume,
    selectTrack,
  };
}
