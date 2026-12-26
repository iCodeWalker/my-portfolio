import { useEffect, useRef, useState } from 'react';

export default function useGallerySound(selected) {
  const audio = useRef(null);
  const [sound, setSound] = useState(false);
  useEffect(
    () => () => {
      audio.current?.close();
      audio.current = null;
    },
    [],
  );
  useEffect(() => {
    const ctx = audio.current;
    if (!ctx || ctx.state !== 'running') return;
    const tick = ctx.createOscillator();
    const volume = ctx.createGain();
    tick.frequency.value = 950;
    volume.gain.setValueAtTime(0.045, ctx.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.045);
    tick.connect(volume).connect(ctx.destination);
    tick.start();
    tick.stop(ctx.currentTime + 0.05);
  }, [selected]);

  function toggleSound() {
    audio.current ??= new AudioContext();
    if (sound) audio.current.suspend();
    else audio.current.resume();
    setSound(!sound);
  }

  return { sound, toggleSound };
}
