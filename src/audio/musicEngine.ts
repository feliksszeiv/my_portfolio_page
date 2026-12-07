export interface SynthPreset {
  /** Pad chord frequencies (Hz) */
  chord: number[];
  /** Notes used for the sparse bell melody (Hz) */
  bells: number[];
  cutoff: number;
  lfoRate: number;
  bellEveryMs: number;
}

export type Track =
  | { id: string; name: string; kind: 'file'; src: string }
  | { id: string; name: string; kind: 'synth'; preset: SynthPreset };

const fileModules = import.meta.glob('../music/*.{mp3,ogg,wav,m4a,flac}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const prettify = (path: string) =>
  decodeURIComponent(path.split('/').pop() ?? '')
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .trim();

const fileTracks: Track[] = Object.entries(fileModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, src]) => ({ id: `file:${path}`, name: prettify(path), kind: 'file', src }));

// Built-in generated ambience, used until songs are dropped into src/music
const synthTracks: Track[] = [
  {
    id: 'synth:nebula',
    name: 'Nebula Drift',
    kind: 'synth',
    preset: {
      chord: [110, 164.81, 196, 246.94],
      bells: [440, 493.88, 587.33, 659.25, 783.99],
      cutoff: 900,
      lfoRate: 0.07,
      bellEveryMs: 2800,
    },
  },
  {
    id: 'synth:ember',
    name: 'Ember Pulse',
    kind: 'synth',
    preset: {
      chord: [98, 146.83, 185, 220],
      bells: [392, 466.16, 523.25, 698.46, 783.99],
      cutoff: 1300,
      lfoRate: 0.13,
      bellEveryMs: 2200,
    },
  },
  {
    id: 'synth:void',
    name: 'Void Choir',
    kind: 'synth',
    preset: {
      chord: [82.41, 123.47, 164.81, 207.65],
      bells: [329.63, 415.3, 493.88, 622.25, 739.99],
      cutoff: 700,
      lfoRate: 0.05,
      bellEveryMs: 3600,
    },
  },
];

export const tracks: Track[] = [...fileTracks, ...synthTracks];

interface Playing {
  stop: () => void;
}

/** Plays one track at a time at a controllable volume. */
export class MusicEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private playing: Playing | null = null;
  private volume = 0;
  private generation = 0;

  private ensureContext() {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
    }
    return { ctx: this.ctx, master: this.master! };
  }

  /** Smoothly sets the output level (0-1). */
  setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.12);
    }
  }

  async play(track: Track): Promise<boolean> {
    const gen = ++this.generation;
    this.stop();
    try {
      const { ctx, master } = this.ensureContext();
      if (ctx.state === 'suspended') await ctx.resume();
      if (gen !== this.generation) return false;
      const playing =
        track.kind === 'file' ? await this.playFile(ctx, master, track.src) : this.playSynth(ctx, master, track.preset);
      if (gen !== this.generation) {
        playing.stop();
        return false;
      }
      this.playing = playing;
      return ctx.state === 'running';
    } catch {
      return false;
    }
  }

  stop() {
    this.playing?.stop();
    this.playing = null;
  }

  private async playFile(ctx: AudioContext, master: GainNode, src: string): Promise<Playing> {
    const el = new Audio(src);
    el.loop = true;
    const node = ctx.createMediaElementSource(el);
    node.connect(master);
    await el.play();
    return {
      stop: () => {
        el.pause();
        node.disconnect();
      },
    };
  }

  private playSynth(ctx: AudioContext, master: GainNode, p: SynthPreset): Playing {
    const out = ctx.createGain();
    out.gain.value = 0;
    out.gain.setTargetAtTime(0.5, ctx.currentTime, 1.5);
    out.connect(master);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = p.cutoff;
    filter.Q.value = 3;
    filter.connect(out);

    const lfo = ctx.createOscillator();
    const lfoDepth = ctx.createGain();
    lfo.frequency.value = p.lfoRate;
    lfoDepth.gain.value = p.cutoff * 0.5;
    lfo.connect(lfoDepth).connect(filter.frequency);

    const oscillators: OscillatorNode[] = [lfo];
    p.chord.forEach((freq, i) => {
      (['sawtooth', 'triangle'] as const).forEach((type, j) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        osc.detune.value = (j === 0 ? -1 : 1) * (5 + i * 2);
        g.gain.value = type === 'sawtooth' ? 0.05 : 0.09;
        osc.connect(g).connect(filter);
        oscillators.push(osc);
      });
    });

    // Dark, soft echo so the melody sits inside the pad instead of on top of it
    const delay = ctx.createDelay(2);
    const feedback = ctx.createGain();
    const echoTone = ctx.createBiquadFilter();
    delay.delayTime.value = 0.7;
    feedback.gain.value = 0.45;
    echoTone.type = 'lowpass';
    echoTone.frequency.value = 1100;
    delay.connect(echoTone).connect(feedback).connect(delay);
    echoTone.connect(out);

    const melodyTone = ctx.createBiquadFilter();
    melodyTone.type = 'lowpass';
    melodyTone.frequency.value = 1400;
    melodyTone.connect(out);
    melodyTone.connect(delay);

    oscillators.forEach((o) => o.start());

    // Slow, wandering melody: random walk over the scale, uneven timing, rests and the occasional two-note chord
    let step = Math.floor(p.bells.length / 2);
    const note = (index: number, when: number, level: number) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const pan = ctx.createStereoPanner();
      const octave = Math.random() < 0.3 ? 1 : 0.5;
      osc.type = 'sine';
      osc.frequency.value = p.bells[Math.max(0, Math.min(p.bells.length - 1, index))] * octave;
      pan.pan.value = Math.random() * 1.2 - 0.6;
      const attack = 0.9 + Math.random() * 0.9;
      const release = 4 + Math.random() * 3;
      g.gain.setValueAtTime(0, when);
      g.gain.linearRampToValueAtTime(level, when + attack);
      g.gain.exponentialRampToValueAtTime(0.0005, when + attack + release);
      osc.connect(g).connect(pan).connect(melodyTone);
      osc.start(when);
      osc.stop(when + attack + release + 0.1);
    };

    let timer = 0;
    const next = () => {
      if (Math.random() > 0.25) {
        step += Math.floor(Math.random() * 5) - 2;
        step = Math.max(0, Math.min(p.bells.length - 1, step));
        const t = ctx.currentTime + 0.05;
        note(step, t, 0.05);
        if (Math.random() < 0.25) note(step + 2, t + 0.4, 0.035);
      }
      timer = window.setTimeout(next, p.bellEveryMs * (0.6 + Math.random() * 1.8));
    };
    timer = window.setTimeout(next, 1500);
    return {
      stop: () => {
        window.clearTimeout(timer);
        const t = ctx.currentTime;
        out.gain.cancelScheduledValues(t);
        out.gain.setTargetAtTime(0, t, 0.25);
        window.setTimeout(() => {
          oscillators.forEach((o) => o.stop());
          out.disconnect();
          delay.disconnect();
        }, 1500);
      },
    };
  }
}
