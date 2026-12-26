import React from 'react';
import useGradientSelection from '../hooks/useGradientSelection';
import PixelPortrait from './PixelPortrait';
import { email } from '../constants/site';

export default function Hero() {
  const heading = useGradientSelection();
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <div className="hero-disc" aria-hidden="true">
        <PixelPortrait />
      </div>
      <div className="hero-inner">
        <h1 ref={heading} aria-label="Hi there, I am Vaibhav Kadwey">
          Hi there,
          <br />
          <span className="intro-prefix">I am</span> Vaibhav
        </h1>
        <p className="hero-copy">
          I build web and mobile apps with React, React Native and Flutter. My work ranges from
          interactive 3D product configurators to payment flows for iOS and Android.
        </p>
        <a className="hero-contact" href={'mailto:' + email}>
          Get in touch <span aria-hidden="true">&#8599;</span>
        </a>
      </div>
    </section>
  );
}
