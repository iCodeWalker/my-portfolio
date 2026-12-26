import { useEffect, useRef } from 'react';

const speed = 32; // CSS pixels per second
const resumeDelay = 1800;

export default function useTileAutoplay(motion) {
  const ref = useRef(null);

  useEffect(() => {
    if (!motion) return;
    const strip = ref.current;
    const first = strip.querySelector('.project-tile');
    const copy = strip.querySelector('[aria-hidden] .project-tile');
    let frame,
      previous,
      cycle = 0,
      position = 0,
      resumeAt = 0;
    let visible = false,
      touching = false;

    function play(now) {
      const seconds = Math.min(now - previous, 64) / 1000;
      previous = now;
      if (touching || now < resumeAt || strip.matches(':has(:focus-visible)')) {
        position = strip.scrollLeft;
      } else {
        position = (position + speed * seconds) % cycle;
        strip.scrollLeft = position;
      }
      frame = requestAnimationFrame(play);
    }

    function sync() {
      cancelAnimationFrame(frame);
      // The mobile layout places two identical sets in a single scrollable row.
      cycle = copy.getBoundingClientRect().left - first.getBoundingClientRect().left;
      if (!visible || cycle <= 0 || getComputedStyle(strip).overflowX !== 'auto') return;
      position = strip.scrollLeft;
      previous = performance.now();
      frame = requestAnimationFrame(play);
    }

    function pause() {
      touching = true;
    }
    function resume() {
      touching = false;
      resumeAt = performance.now() + resumeDelay;
    }
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(sync);
    intersection.observe(strip);
    resize.observe(strip);
    strip.addEventListener('touchstart', pause, { passive: true });
    strip.addEventListener('touchend', resume);
    strip.addEventListener('touchcancel', resume);
    strip.addEventListener('wheel', resume, { passive: true });
    return () => {
      intersection.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      strip.removeEventListener('touchstart', pause);
      strip.removeEventListener('touchend', resume);
      strip.removeEventListener('touchcancel', resume);
      strip.removeEventListener('wheel', resume);
    };
  }, [motion]);

  return ref;
}
