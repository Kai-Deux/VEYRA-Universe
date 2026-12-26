import soundtracks from "../../data/soundtracks";
let audioContext = null;
let masterGain = null;
let isMuted = true;
let activeSoundtrack = null;
let activeSoundtrackWorld = null;
const FADE_IN_DURATION = 2000;
const FADE_OUT_DURATION = 1500;

let soundtrackFadeFrame = null;

const AUDIO_STORAGE_KEY = "veyra-audio-muted";

try {
  const savedPreference = localStorage.getItem(AUDIO_STORAGE_KEY);

  if (savedPreference !== null) {
    isMuted = savedPreference === "true";
  }
} catch (error) {
  console.warn("Unable to retrieve audio preference", error);
}

export function getAudioText() {
  if (!audioContext) {
    audioContext = new window.AudioContext();

    masterGain = audioContext.createGain();
    masterGain.gain.value = isMuted ? 0 : 1;
    masterGain.connect(audioContext.destination);
  }

  return audioContext;
}

export async function initializeAudio() {
  const context = getAudioText();

  if (context.state === "suspended") {
    await context.resume();
  }

  return context;
}

export async function playCelestialChime() {
  const context = await initializeAudio();

  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const harmonic = context.createOscillator();
  const harmonicGain = context.createGain();
  const resonance = context.createOscillator();
  const resonanceGain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = 523.25;
  harmonic.type = "sine";
  harmonic.frequency.value = 1046.5;
  resonance.type = "sine";
  resonance.frequency.value = 783.99;
  oscillator.connect(gain);
  gain.connect(masterGain);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(masterGain);
  resonance.connect(resonanceGain);
  resonanceGain.connect(masterGain);

  const now = context.currentTime;

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.08, now + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
  harmonicGain.gain.setValueAtTime(0, now);
  harmonicGain.gain.linearRampToValueAtTime(0.025, now + 0.25);
  harmonicGain.gain.exponentialRampToValueAtTime(0.001, now + 2.4);
  resonanceGain.gain.setValueAtTime(0, now);
  resonanceGain.gain.linearRampToValueAtTime(0.035, now + 0.4);
  resonanceGain.gain.exponentialRampToValueAtTime(0.001, now + 3.2);

  oscillator.start(now);
  oscillator.stop(now + 1.8);
  harmonic.start(now);
  harmonic.stop(now + 2.4);
  resonance.start(now);
  resonance.stop(now + 3.2);
}

export async function playManuscriptClose() {
  const context = await initializeAudio();

  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";

  const now = context.currentTime;

  oscillator.frequency.setValueAtTime(523.25, now);
  oscillator.frequency.exponentialRampToValueAtTime(261.63, now + 1.2);
  oscillator.connect(gain);
  gain.connect(masterGain);
  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(0.04, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
  oscillator.start(now);
  oscillator.stop(now + 1.2);
}

export function setMuted(muted) {
  isMuted = muted;
  if (activeSoundtrack) {
    activeSoundtrack.muted = isMuted;
  }

  if (masterGain) {
    masterGain.gain.value = isMuted ? 0 : 1;
  }

  try {
    localStorage.setItem(AUDIO_STORAGE_KEY, String(isMuted));
  } catch (error) {
    console.warn("Unable to save audio preference", error);
  }
}

export function getMuted() {
  return isMuted;
}

function cancelSoundtrackFade() {
  if (soundtrackFadeFrame !== null) {
    cancelAnimationFrame(soundtrackFadeFrame);
    soundtrackFadeFrame = null;
  }
}

function fadeSoundtrack(audio, targetVolume, duration, onComplete) {
  cancelSoundtrackFade();

  const startVolume = audio.volume;
  const startTime = performance.now();

  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    audio.volume = startVolume + (targetVolume - startVolume) * progress;

    if (progress < 1) {
      soundtrackFadeFrame = requestAnimationFrame(animate);
    } else {
      soundtrackFadeFrame = null;

      if (onComplete) {
        onComplete();
      }
    }
  }
  
  soundtrackFadeFrame = requestAnimationFrame(animate);
}

export function stopSoundtrack() {
  cancelSoundtrackFade();

  if(activeSoundtrack) {
    activeSoundtrack.pause();
    activeSoundtrack.currentTime = 0;
  }

  activeSoundtrack = null;
  activeSoundtrackWorld = null;
}

export function fadeOutSoundtrack() {
  if (!activeSoundtrack) {
    return;
  }

  const currentSoundtrack = activeSoundtrack;
  activeSoundtrackWorld = null;

  if (currentSoundtrack.paused || currentSoundtrack.volume === 0) {
    stopSoundtrack();
    return;
  }

  fadeSoundtrack( currentSoundtrack, 0, FADE_OUT_DURATION, () => {
    if (activeSoundtrack === currentSoundtrack) {
      stopSoundtrack();
    }
  })
}




export async function playSoundtrack(worldId) {
  const soundtrack = soundtracks[worldId];

  if(!soundtrack || !soundtrack.src) {
    return false;
  }
  
  if (activeSoundtrackWorld === worldId && activeSoundtrack) {
    return true;
  }

  stopSoundtrack();

  activeSoundtrack = new Audio(soundtrack.src);
  activeSoundtrack.volume = 0;
  activeSoundtrack.loop = soundtrack.loop;
  activeSoundtrack.muted = isMuted;

  activeSoundtrackWorld = worldId;

  const currentSoundtrack = activeSoundtrack;

  try {
    await currentSoundtrack.play();

    if (activeSoundtrack !== currentSoundtrack || activeSoundtrackWorld !== worldId) {
      return false;
    }

    fadeSoundtrack( currentSoundtrack, soundtrack.volume, FADE_IN_DURATION);

    return true;
  } catch (error) {
    if (activeSoundtrack === currentSoundtrack) {
      console.warn("Soundtrack playback failed:", error);
      stopSoundtrack();
    }
    return false;
  }
}



