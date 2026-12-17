// Piano-style synth for the caller page. Exposes window.playChordSound(midis).
(function () {
  let ctx = null;
  let noiseBuffer = null;

  function ensureAudio() {
    if (ctx) {
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    return ctx;
  }

  function getNoiseBuffer(audio) {
    if (noiseBuffer) return noiseBuffer;
    const length = Math.floor(audio.sampleRate * 0.12);
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    noiseBuffer = buffer;
    return buffer;
  }

  function addPartial({ audio, out, frequency, amplitude, decay, now }) {
    const osc = audio.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = frequency;
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(amplitude, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + decay * 3.2);
    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + decay * 3.4 + 0.05);
  }

  function playTone({ midi, audio, out, now }) {
    const freq = 440 * Math.pow(2, (midi - 69) / 12);
    const peak = 0.18;
    const partialCount = 8;
    const inharmonicity = 0.00025;
    let norm = 0;
    for (let n = 1; n <= partialCount; n++) norm += 1 / Math.pow(n, 1.35);
    const baseDecay = Math.min(3.4, Math.max(1.2, 2.4 * Math.pow(261.6 / freq, 0.35)));

    for (const cents of [-2, 2]) {
      const detune = Math.pow(2, cents / 1200);
      for (let n = 1; n <= partialCount; n++) {
        const stretched = n * Math.sqrt(1 + inharmonicity * n * n);
        const frequency = freq * stretched * detune;
        if (frequency > 8500) continue;
        const amplitude = peak * (1 / Math.pow(n, 1.35)) / norm * 0.5;
        const decay = baseDecay / (1 + 0.4 * (n - 1));
        addPartial({ audio, out, frequency, amplitude, decay, now });
      }
    }

    const noise = audio.createBufferSource();
    noise.buffer = getNoiseBuffer(audio);
    const knock = audio.createBiquadFilter();
    knock.type = 'bandpass';
    knock.frequency.value = Math.min(freq * 3, 5500);
    knock.Q.value = 0.7;
    const knockGain = audio.createGain();
    knockGain.gain.setValueAtTime(peak * 0.55, now);
    knockGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    noise.connect(knock);
    knock.connect(knockGain);
    knockGain.connect(out);
    noise.start(now);
    noise.stop(now + 0.09);
  }

  function playChordSound(midis) {
    const audio = ensureAudio();
    if (!audio) return;
    const now = audio.currentTime;
    const master = audio.createGain();
    master.gain.value = 0.9;
    master.connect(audio.destination);
    midis.forEach((midi) => playTone({ midi, audio, out: master, now }));
  }

window.playChordSound = playChordSound;
})();
