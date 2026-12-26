import { stackLayout } from './stackLayout';
import { useEffect, useState, useRef } from 'react';
import { motionKey, reducedMotionQuery } from '../../constants/site';

export default function useProjectCarousel() {
  const track = useRef(null);
  const stage = useRef(null);
  const [selected, setSelected] = useState(0);
  const [motion, setMotion] = useState(() => {
    const saved = sessionStorage.getItem(motionKey) ?? localStorage.getItem(motionKey);
    return saved === null ? !matchMedia(reducedMotionQuery).matches : saved === 'on';
  });
  const motionEnabled = useRef(motion);
  const controller = useRef(null);
  const goTo = (index) => controller.current?.(index);

  useEffect(() => {
    const panel = stage.current.querySelector('.project-panel');
    const slides = [...panel.querySelectorAll('.project-image')];
    const rows = [...panel.querySelectorAll('.project-rows button')];

    const last = slides.length - 1;
    const clamp = (n) => Math.max(0, Math.min(last, n));
    const leaving = (delta) => (target === last && delta > 0) || (target === 0 && delta < 0);
    let position = 0,
      target = 0,
      velocity = 0,
      active = 0;
    let frame, previous, snapTimer, restTimer, drag;
    let snapping = true;

    function paint() {
      const nearest = Math.round(position);
      if (active !== nearest) {
        active = nearest;
        setSelected(active);
      }
      const width = panel.clientWidth,
        height = panel.clientHeight;
      if (!width || !height) return;
      const offsets = slides.map((_, i) => i - position);
      const { stack, origin } = stackLayout(offsets, width, height, spread);
      for (const { index, d, w, h, center } of stack) {
        const slide = slides[index];
        rows[index].style.setProperty('--offset', d);
        const y = center - origin;
        const visible = Math.abs(y) < (height + h) / 2;
        slide.style.visibility = visible ? 'visible' : 'hidden';
        if (!visible) continue;
        const scale = Math.max(w / width, h / height);
        const xClip = Math.max(0, (width - w / scale) / 2);
        const yClip = Math.max(0, (height - h / scale) / 2);
        slide.style.transform = 'translate3d(0,' + y + 'px,0) scale(' + scale + ')';
        slide.style.clipPath = 'inset(' + yClip + 'px ' + xClip + 'px)';
      }
    }
    const resize = new ResizeObserver(paint);
    resize.observe(panel);
    let spread = 0,
      transition;
    function setStack(open) {
      if (transition?.open !== open) {
        transition = { open, from: spread, start: performance.now() };
        panel.classList.toggle('moving', open);
      }
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    function tick(now) {
      const elapsed = Math.max(0, Math.min(1, (now - transition.start) / 800));
      const ease = transition.open
        ? 1 - (1 - elapsed) ** 4
        : elapsed < 0.5
          ? 8 * elapsed ** 4
          : 1 - 8 * (1 - elapsed) ** 4;
      spread = transition.from + (Number(transition.open) - transition.from) * ease;
      const dt = Math.min(0.05, Math.max(0, (now - previous) / 1000));
      previous = now;
      const rate = snapping ? 7 : 16;
      // Exact critically damped spring step preserves velocity across input changes.
      const gap = position - target;
      const decay = Math.exp(-rate * dt);
      const slope = velocity + rate * gap;
      position = clamp(target + (gap + slope * dt) * decay);
      velocity = (velocity - rate * slope * dt) * decay;
      if (Math.abs(position - target) < 0.012 && !restTimer && snapping && !drag) {
        restTimer = setTimeout(() => setStack(false), 160);
      }
      if (Math.abs(position - target) < 0.0005 && Math.abs(velocity) < 0.002) {
        position = target;
        velocity = 0;
        frame = elapsed < 1 ? requestAnimationFrame(tick) : null;
      } else frame = requestAnimationFrame(tick);
      paint();
    }

    function move(next, snap) {
      clearTimeout(snapTimer);
      clearTimeout(restTimer);
      restTimer = null;
      snapping = snap;
      target = clamp(snap ? Math.round(next) : next);
      if (!snap && !drag) snapTimer = setTimeout(() => move(target, true), 140);
      if (!motionEnabled.current) {
        cancelAnimationFrame(frame);
        frame = null;
        velocity = 0;
        transition = null;
        spread = 1;
        panel.classList.add('moving');
        restTimer = setTimeout(() => {
          panel.classList.remove('moving');
          spread = 0;
          paint();
        }, 850);
        position = Math.round(target);
        paint();
        return;
      }
      setStack(true);
    }
    controller.current = (index) => move(index, true);

    let lastWheel = -Infinity;
    let startTarget = 0;
    function wheel(e) {
      if (
        e.ctrlKey ||
        !e.deltaY ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        e.target.closest('.project-details')
      )
        return;
      const top = track.current.getBoundingClientRect().top;
      if (Math.abs(top) > panel.clientHeight * 0.45) return;
      // Let native scrolling continue past either end without realigning the gallery.
      if (leaving(e.deltaY)) return;
      e.preventDefault();
      if (Math.abs(top) > 1) track.current.scrollIntoView({ block: 'start', behavior: 'instant' });
      const fresh = e.timeStamp - lastWheel > 140;
      lastWheel = e.timeStamp;
      if (fresh) startTarget = Math.round(target);
      const discrete =
        e.deltaMode !== 0 ||
        (Math.abs(e.deltaY) >= 50 &&
          Number.isInteger(e.deltaY) &&
          (Math.abs(e.deltaY) % 100 === 0 || (e.wheelDeltaY && e.wheelDeltaY % 120 === 0)));
      move(
        discrete ? Math.round(target) + Math.sign(e.deltaY) : target + e.deltaY / 420,
        !!discrete,
      );
      if (
        !discrete &&
        Math.round(target) === startTarget &&
        Math.abs(target - startTarget) >= 0.1
      ) {
        clearTimeout(snapTimer);
        snapTimer = setTimeout(
          () => move(startTarget + Math.sign(target - startTarget), true),
          140,
        );
      }
    }

    function down(e) {
      if (
        e.pointerType === 'mouse' ||
        drag ||
        e.target.closest('nav,.project-tools,.project-details')
      )
        return;
      drag = { id: e.pointerId, y: e.clientY, time: e.timeStamp, speed: 0, moved: false };
    }
    function swipe(e) {
      if (drag?.id !== e.pointerId) return;
      const dy = drag.y - e.clientY;
      if (!drag.moved && Math.abs(dy) < 8) return;
      if (!drag.moved) drag.page = leaving(dy);
      drag.moved = true;
      panel.setPointerCapture(e.pointerId);
      drag.speed = dy / Math.max(1, e.timeStamp - drag.time);
      drag.y = e.clientY;
      drag.time = e.timeStamp;
      if (drag.page) window.scrollBy({ top: dy, behavior: 'instant' });
      else move(target + dy / 360, false);
    }
    function release(e) {
      if (drag?.id !== e.pointerId) return;
      const gesture = drag;
      drag = null;
      if (gesture.moved && !gesture.page) {
        const projected =
          target + (e.timeStamp - gesture.time < 90 ? (gesture.speed * 260) / 360 : 0);
        move(
          Math.round(projected) === active && Math.abs(target - active) > 0.12
            ? active + Math.sign(target - active)
            : projected,
          true,
        );
      }
    }
    function update() {
      const top = track.current.getBoundingClientRect().top;
      document.body.classList.toggle('in-work', Math.abs(top) < 96);
    }
    paint();
    update();
    panel.addEventListener('wheel', wheel, { passive: false });
    panel.addEventListener('pointerdown', down);
    panel.addEventListener('pointermove', swipe);
    panel.addEventListener('pointerup', release);
    panel.addEventListener('pointercancel', release);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(snapTimer);
      clearTimeout(restTimer);
      panel.removeEventListener('wheel', wheel);
      panel.removeEventListener('pointerdown', down);
      panel.removeEventListener('pointermove', swipe);
      panel.removeEventListener('pointerup', release);
      panel.removeEventListener('pointercancel', release);
      window.removeEventListener('scroll', update);
      document.body.classList.remove('in-work');
    };
  }, []);
  function toggleMotion() {
    motionEnabled.current = !motion;
    setMotion(!motion);
    localStorage.setItem(motionKey, !motion ? 'on' : 'off');
    sessionStorage.removeItem(motionKey);
  }
  return { track, stage, selected, goTo, motion, toggleMotion };
}
