const gutter = 24;
const thumbnailWidth = 160;
const thumbnailHeight = 178;

export function stackLayout(offsets, width, height, spread) {
  const unit = Math.min(1, (width - 2 * gutter) / 480, height / 960);
  const expanded = Math.min(576 * unit, width - 2 * gutter);
  const centerWidth = width + (expanded - width) * spread;
  const centerHeight = height + ((expanded * thumbnailHeight) / thumbnailWidth - height) * spread;
  const stack = offsets
    .map((d, index) => {
      const t = Math.max(0, 1 - Math.abs(d));
      const focus = t * t * (3 - 2 * t);

      return {
        index,
        d,
        focus,
        w: thumbnailWidth * unit * (1 - focus) + centerWidth * focus,
        h: thumbnailHeight * unit * (1 - focus) + centerHeight * focus,
      };
    })
    .sort((a, b) => a.d - b.d);

  // Place adjacent edges first, then center between the two nearest cards.
  let cursor = 0,
    anchor = 0;
  stack.forEach((card, i) => {
    if (i) cursor += unit * (40 + 20 * Math.max(card.focus, stack[i - 1].focus));
    card.center = cursor + card.h / 2;
    cursor += card.h;
    if (card.d <= 0) anchor = i;
  });
  const current = stack[anchor];
  const origin =
    current.center - current.d * ((stack[anchor + 1]?.center ?? current.center) - current.center);

  return { stack, origin };
}
