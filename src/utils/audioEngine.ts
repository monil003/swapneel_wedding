// Plays /media/wedding-music.mp3 if available, otherwise synthesizes a gentle,
// serene Indian wedding ambient drone & soft chime melody via Web Audio API.

class WeddingAudioEngine {
  private htmlAudio: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private synthTimer: number | null = null;
  private isPlaying = false;
  private mode: 'mp3' | 'synth' | 'unknown' = 'unknown';

  private async tryLoadMp3(src: string): Promise<boolean> {
    if (this.mode === 'mp3' && this.htmlAudio) return true;
    if (this.mode === 'synth') return false;

    try {
      const res = await fetch(src, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && (contentType.includes('audio') || contentType.includes('octet-stream'))) {
        const audio = new Audio(src);
        audio.loop = true;
        audio.volume = 0.45;
        this.htmlAudio = audio;
        this.mode = 'mp3';
        return true;
      }
    } catch {
      // Fall back to ambient synth
    }
    this.mode = 'synth';
    return false;
  }

  private startAmbientSynth() {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.audioCtx) {
      this.audioCtx = new AudioCtx();
    }
    if (this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }

    const ctx = this.audioCtx;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 1.4);
    master.connect(ctx.destination);
    this.masterGain = master;

    // Warm Raag Yaman inspired pentatonic/lydian ambient plucks (D major / Sa-Ga-Pa-Ni)
    const droneFreqs = [146.83, 220.0, 293.66]; // D3, A3, D4 soft tanpura pad
    droneFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      filter.type = 'lowpass';
      filter.frequency.value = 520;
      gain.gain.value = idx === 0 ? 0.16 : 0.06;
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start();
    });

    const notes = [587.33, 659.25, 739.99, 880.0, 987.77, 1108.73, 1174.66];
    let step = 0;

    const pluckNote = () => {
      if (!this.audioCtx || !this.masterGain || !this.isPlaying) return;
      const now = this.audioCtx.currentTime;
      const freq = notes[(step * 2 + (step % 3)) % notes.length];
      step += 1;

      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 2.9);
    };

    pluckNote();
    this.synthTimer = window.setInterval(pluckNote, 2400);
  }

  private stopAmbientSynth() {
    if (this.synthTimer !== null) {
      window.clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
    if (this.audioCtx && this.masterGain) {
      const now = this.audioCtx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // Ignore ramp edge cases
      }
      const oldCtx = this.audioCtx;
      this.audioCtx = null;
      this.masterGain = null;
      window.setTimeout(() => {
        void oldCtx.close();
      }, 520);
    }
  }

  async play(mp3Src: string): Promise<boolean> {
    if (this.isPlaying) return true;
    this.isPlaying = true;
    const hasMp3 = await this.tryLoadMp3(mp3Src);
    if (!this.isPlaying) return false;

    if (hasMp3 && this.htmlAudio) {
      try {
        await this.htmlAudio.play();
        return true;
      } catch {
        this.isPlaying = false;
        return false;
      }
    } else {
      this.startAmbientSynth();
      return true;
    }
  }

  pause() {
    this.isPlaying = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
    this.stopAmbientSynth();
  }

  async toggle(mp3Src: string): Promise<boolean> {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    return this.play(mp3Src);
  }
}

export const weddingAudio = new WeddingAudioEngine();
