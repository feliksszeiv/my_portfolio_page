import { useState } from 'react';
import { useMusic } from '../hooks/useMusic';

const NoteIcon = ({ muted }: { muted: boolean }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 18V5l11-2v13" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="17.5" cy="16" r="2.5" />
    {muted && <path d="M3 3l18 18" strokeWidth="2.2" />}
  </svg>
);

export default function MusicPlayer() {
  const music = useMusic();
  const [open, setOpen] = useState(false);
  const silent = music.muted || !music.started;
  const waiting = !music.started && !music.muted;
  const label = !music.started ? 'Start music' : music.muted ? 'Unmute music' : 'Mute music';

  return (
    <aside
      className={`music ${open ? 'music--open' : ''} ${music.silentByScroll && !silent ? 'music--faded' : ''}`}
      data-music-widget
      aria-label="Music player"
    >
      <div className="music__bar">
        <button
          type="button"
          className={`music__icon ${!silent ? 'music__icon--on' : ''} ${waiting ? 'music__icon--hint' : ''}`}
          onClick={music.toggleMute}
          aria-label={label}
          aria-pressed={!silent}
          title={label}
        >
          <NoteIcon muted={music.muted} />
        </button>
        {waiting && <span className="music__hint">Click for music</span>}
        <button
          type="button"
          className="music__more"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="music-panel"
          aria-label="Music settings"
          title="Change song / volume"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      <div className="music__panel" id="music-panel" hidden={!open}>
        <p className="music__now">
          <span>Now playing</span>
          {music.track.name}
        </p>
        <div className="music__tracks" role="group" aria-label="Choose a song">
          <button type="button" onClick={() => music.selectTrack(music.trackIndex - 1)} aria-label="Previous song">
            ‹
          </button>
          <ul>
            {music.tracks.map((t, i) => (
              <li key={t.id}>
                <button
                  type="button"
                  className={i === music.trackIndex ? 'is-active' : ''}
                  onClick={() => music.selectTrack(i)}
                  aria-current={i === music.trackIndex}
                >
                  {t.name}
                </button>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => music.selectTrack(music.trackIndex + 1)} aria-label="Next song">
            ›
          </button>
        </div>
        <label className="music__volume">
          <span>Volume</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={music.volume}
            onChange={(e) => music.setVolume(Number(e.target.value))}
          />
        </label>
        <p className="music__note">Music fades out as you scroll down.</p>
      </div>
    </aside>
  );
}
