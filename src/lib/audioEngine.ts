/**
 * Opt-in Web Audio API studio sound engine.
 * - Never auto-plays: starts strictly on explicit user gesture.
 * - Generates a warm, low-level analog fifths drone (sawtooth + sine through resonant LPF)
 *   plus subtle mechanical console click micro-interactions.
 * - Exposes real-time normalized spectral energy (0..1) for R3F shader reactivity.
 */

class StudioAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private freqBins: Uint8Array<ArrayBuffer> | null = null;
  private running = false;

  public async enable(): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.0001;

        this.filter = this.ctx.createBiquadFilter();
        this.filter.type = 'lowpass';
        this.filter.frequency.value = 340;
        this.filter.Q.value = 3.2;

        this.analyser = this.ctx.createAnalyser();
        this.analyser.fftSize = 128;
        this.analyser.smoothingTimeConstant = 0.85;
        this.freqBins = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

        // Warm analog fifths pad (D2 + A2 + subtle detuned D3)
        const voices = [
          { type: 'sawtooth' as OscillatorType, freq: 73.42, gain: 0.24, detune: -4 },
          { type: 'triangle' as OscillatorType, freq: 110.0, gain: 0.2, detune: 3 },
          { type: 'sine' as OscillatorType, freq: 146.83, gain: 0.16, detune: 0 },
        ];

        for (const v of voices) {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = v.type;
          osc.frequency.value = v.freq;
          osc.detune.value = v.detune;
          g.gain.value = v.gain;
          osc.connect(g);
          g.connect(this.filter);
          osc.start();
        }

        // Slow LFO breathing across the low-pass filter cutoff
        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.value = 0.12;
        lfoGain.gain.value = 135;
        lfo.connect(lfoGain);
        lfoGain.connect(this.filter.frequency);
        lfo.start();

        this.filter.connect(this.masterGain);
        this.masterGain.connect(this.analyser);
        this.analyser.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      if (this.masterGain && this.ctx) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.085, now, 0.35);
      }

      this.running = true;
      this.playClick(520);
      return true;
    } catch {
      return false;
    }
  }

  public disable(): void {
    if (!this.ctx || !this.masterGain) {
      this.running = false;
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.2);
    this.running = false;
  }

  public setToneCutoff(hz: number): void {
    if (!this.ctx || !this.filter || !this.running) return;
    const clamped = Math.max(180, Math.min(1100, hz));
    this.filter.frequency.setTargetAtTime(clamped, this.ctx.currentTime, 0.25);
  }

  public playClick(freq = 660): void {
    if (!this.ctx || !this.running) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.48, now + 0.045);

      gain.gain.setValueAtTime(0.045, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    } catch {
      // Ignore transient Web Audio errors
    }
  }

  public sampleEnergy(): number {
    if (!this.running || !this.analyser || !this.freqBins) return 0;
    this.analyser.getByteFrequencyData(this.freqBins);
    let sum = 0;
    const count = Math.min(20, this.freqBins.length);
    for (let i = 0; i < count; i++) {
      sum += this.freqBins[i];
    }
    return Math.min(1, sum / (count * 180));
  }

  public isRunning(): boolean {
    return this.running;
  }
}

export const studioAudio = new StudioAudioEngine();
