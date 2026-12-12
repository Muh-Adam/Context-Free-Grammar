/* Mesin SFX chiptune: semua suara disintesis langsung lewat Web Audio API,
   jadi tidak ada file audio yang perlu diunduh. */

export type SfxName =
  | "hover"
  | "click"
  | "confirm"
  | "back"
  | "step"
  | "page"
  | "locked"
  | "correct"
  | "wrong"
  | "hit"
  | "hurt"
  | "monsterDie"
  | "chest"
  | "artifact"
  | "levelUp"
  | "defeat"
  | "victory"
  | "push"
  | "pop"
  | "derive"
  | "coin"
  | "toggle";

type Wave = OscillatorType;

class Sfx {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private noiseBuf: AudioBuffer | null = null;
  sfxOn = true;
  musicOn = false;
  volume = 0.6;
  private ambientNodes: (OscillatorNode | AudioBufferSourceNode)[] = [];
  private dripTimer: number | null = null;
  private arpTimer: number | null = null;

  private ensure(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.5;
      this.musicGain.connect(this.master);
      const len = this.ctx.sampleRate;
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  /** Dipanggil pada gestur pengguna pertama supaya browser mengizinkan audio. */
  unlock() {
    this.ensure();
  }

  setVolume(v: number) {
    this.volume = v;
    if (this.master) this.master.gain.value = v;
  }

  private tone(
    freq: number,
    dur: number,
    type: Wave = "square",
    vol = 0.2,
    delay = 0,
    slideTo?: number,
    dest?: AudioNode,
  ) {
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(slideTo, 1), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(dest ?? this.master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  private noise(dur: number, vol = 0.2, cutoff = 2000, delay = 0, sweepTo?: number) {
    const ctx = this.ensure();
    if (!ctx || !this.master || !this.noiseBuf) return;
    const t0 = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.setValueAtTime(cutoff, t0);
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(Math.max(sweepTo, 20), t0 + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f);
    f.connect(g);
    g.connect(this.master);
    src.start(t0);
    src.stop(t0 + dur + 0.03);
  }

  play(name: SfxName) {
    if (!this.sfxOn) return;
    switch (name) {
      case "hover":
        this.tone(880, 0.04, "square", 0.05);
        break;
      case "click":
        this.tone(520, 0.05, "square", 0.12);
        this.tone(780, 0.06, "square", 0.1, 0.04);
        break;
      case "confirm":
        this.tone(523, 0.07, "square", 0.14);
        this.tone(784, 0.07, "square", 0.14, 0.07);
        this.tone(1047, 0.12, "square", 0.14, 0.14);
        break;
      case "back":
        this.tone(660, 0.06, "square", 0.12);
        this.tone(440, 0.09, "square", 0.12, 0.06);
        break;
      case "toggle":
        this.tone(700, 0.05, "triangle", 0.18);
        break;
      case "step":
        this.noise(0.07, 0.25, 700, 0, 200);
        this.tone(110, 0.06, "triangle", 0.18);
        break;
      case "page":
        this.noise(0.12, 0.12, 3000, 0, 800);
        break;
      case "locked":
        this.tone(160, 0.09, "square", 0.16);
        this.tone(120, 0.14, "square", 0.16, 0.1);
        break;
      case "correct":
        [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.1, "square", 0.14, i * 0.06));
        break;
      case "wrong":
        this.tone(220, 0.22, "sawtooth", 0.16, 0, 110);
        this.noise(0.18, 0.12, 900, 0, 200);
        break;
      case "hit":
        this.noise(0.16, 0.3, 4000, 0, 300);
        this.tone(420, 0.14, "square", 0.18, 0, 90);
        break;
      case "hurt":
        this.tone(180, 0.28, "triangle", 0.3, 0, 50);
        this.noise(0.2, 0.22, 600, 0, 120);
        break;
      case "monsterDie":
        this.noise(0.7, 0.28, 3500, 0, 100);
        [784, 659, 523, 392, 262].forEach((f, i) => this.tone(f, 0.14, "square", 0.14, i * 0.09));
        break;
      case "chest":
        this.tone(90, 0.35, "sawtooth", 0.14, 0, 180);
        this.noise(0.3, 0.08, 500, 0, 200);
        [1047, 1319, 1568, 2093, 1568, 2093].forEach((f, i) =>
          this.tone(f, 0.12, "triangle", 0.16, 0.35 + i * 0.07),
        );
        break;
      case "artifact":
        [392, 523, 659, 784, 1047, 1319].forEach((f, i) => {
          this.tone(f, 0.5, "triangle", 0.15, i * 0.1);
          this.tone(f * 2, 0.4, "sine", 0.07, i * 0.1 + 0.02);
        });
        break;
      case "levelUp":
        [523, 523, 659, 784, 659, 784, 1047].forEach((f, i) =>
          this.tone(f, 0.13, "square", 0.15, i * 0.09),
        );
        break;
      case "victory":
        [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) =>
          this.tone(f, 0.16, "square", 0.15, i * 0.1),
        );
        this.tone(262, 0.9, "triangle", 0.2, 0);
        break;
      case "defeat":
        [392, 349, 311, 262].forEach((f, i) => this.tone(f, 0.3, "triangle", 0.2, i * 0.22));
        this.tone(98, 0.9, "sawtooth", 0.12, 0.8, 60);
        break;
      case "push":
        this.tone(330, 0.07, "square", 0.14);
        this.tone(494, 0.09, "square", 0.14, 0.05);
        break;
      case "pop":
        this.tone(494, 0.07, "square", 0.14);
        this.tone(330, 0.09, "square", 0.14, 0.05);
        break;
      case "derive":
        this.tone(440, 0.05, "square", 0.12);
        this.tone(554, 0.05, "square", 0.12, 0.05);
        break;
      case "coin":
        this.tone(988, 0.07, "square", 0.13);
        this.tone(1319, 0.2, "square", 0.13, 0.07);
        break;
    }
  }

  setSfx(on: boolean) {
    this.sfxOn = on;
  }

  /** Ambient dungeon: dengung rendah + tetes air + denting lonceng minor. */
  setMusic(on: boolean) {
    this.musicOn = on;
    if (on) this.startAmbient();
    else this.stopAmbient();
  }

  private startAmbient() {
    const ctx = this.ensure();
    if (!ctx || !this.musicGain || this.ambientNodes.length) return;
    const mk = (freq: number, type: Wave, vol: number) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.value = freq;
      g.gain.value = vol;
      o.connect(g);
      g.connect(this.musicGain!);
      o.start();
      this.ambientNodes.push(o);
      return g;
    };
    mk(55, "triangle", 0.1);
    mk(82.4, "triangle", 0.06);
    const shimmer = mk(164.8, "sine", 0.025);
    const lfo = ctx.createOscillator();
    const lfoG = ctx.createGain();
    lfo.frequency.value = 0.18;
    lfoG.gain.value = 0.02;
    lfo.connect(lfoG);
    lfoG.connect(shimmer.gain);
    lfo.start();
    this.ambientNodes.push(lfo);

    const scale = [220, 261.6, 329.6, 392, 440, 523.3];
    const drip = () => {
      if (!this.musicOn) return;
      this.tone(1500 + Math.random() * 700, 0.09, "sine", 0.06, 0, 700, this.musicGain!);
      this.dripTimer = window.setTimeout(drip, 2500 + Math.random() * 4500);
    };
    const arp = () => {
      if (!this.musicOn) return;
      const f = scale[Math.floor(Math.random() * scale.length)];
      this.tone(f, 1.6, "triangle", 0.045, 0, undefined, this.musicGain!);
      this.arpTimer = window.setTimeout(arp, 2800 + Math.random() * 3500);
    };
    this.dripTimer = window.setTimeout(drip, 1500);
    this.arpTimer = window.setTimeout(arp, 800);
  }

  private stopAmbient() {
    this.ambientNodes.forEach((n) => {
      try {
        (n as OscillatorNode).stop();
      } catch {
        /* sudah berhenti */
      }
    });
    this.ambientNodes = [];
    if (this.dripTimer) window.clearTimeout(this.dripTimer);
    if (this.arpTimer) window.clearTimeout(this.arpTimer);
    this.dripTimer = null;
    this.arpTimer = null;
  }
}

export const sfx = new Sfx();
