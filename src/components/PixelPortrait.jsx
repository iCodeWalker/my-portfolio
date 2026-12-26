import React from 'react';

export default function PixelPortrait() {
  return (
    <svg viewBox="0 0 24 24" shapeRendering="crispEdges">
      <path className="portrait-hair" d="M5 4h3V2h9v2h3v3h2v10h-3v3h-3v2H8v-2H5v-3H2V7h3z" />
      <path className="portrait-face" d="M6 9h4V7h3v2h5v4h2v3h-3v3h-2v1H9v-1H7v-3H4v-3h2z" />
      <path
        className="portrait-glasses"
        d="M5 11h6v1h2v-1h6v4h-6v-2h-2v2H5zm4 5h1v1h4v-1h1v2H9zM5 22h14v2H5z"
      />
      <path className="portrait-shine" d="M7 12h2v1H7zm8 0h2v1h-2z" />
    </svg>
  );
}
