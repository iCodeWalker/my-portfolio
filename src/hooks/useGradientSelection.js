import { useEffect, useRef } from 'react';

// Native ::selection only paints solid colors. Draw one background per selected line.
export default function useGradientSelection() {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    function update() {
      const selection = window.getSelection();
      const lines = [];
      if (
        selection?.rangeCount &&
        !selection.isCollapsed &&
        selection.containsNode(element, true)
      ) {
        const range = selection.getRangeAt(0).cloneRange();
        if (!element.contains(range.startContainer)) range.setStart(element, 0);
        if (!element.contains(range.endContainer)) range.setEnd(element, element.childNodes.length);
        const bounds = element.getBoundingClientRect();
        for (const rect of range.getClientRects()) {
          if (!rect.width || !rect.height) continue;
          const line = lines.at(-1);
          if (line && Math.abs(line.top - rect.top) < 1) {
            line.right = Math.max(line.right, rect.right);
          } else {
            lines.push({ top: rect.top, left: rect.left, right: rect.right, height: rect.height });
          }
        }
        const layers = lines.map(
          ({ top, left, right, height }) =>
            `var(--green-gradient) ${left - bounds.left}px ${top - bounds.top}px / ${right - left}px ${height}px no-repeat`,
        );
        element.style.setProperty('--selection-lines', layers.join(','));
      }
      element.toggleAttribute('data-selection', lines.length > 0);
      if (!lines.length) element.style.removeProperty('--selection-lines');
    }
    const observer = new ResizeObserver(update);
    observer.observe(element);
    document.addEventListener('selectionchange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('selectionchange', update);
    };
  }, []);
  return ref;
}
