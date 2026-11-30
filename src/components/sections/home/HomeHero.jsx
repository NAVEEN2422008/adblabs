import React from 'react';
import BannerSlideshow from '../../BannerSlideshow';
import InfiniteMarquee from '../../home/InfiniteMarquee';

export default function HomeHero() {
  return (
    <section className="relative bg-transparent border-b border-white/10 overflow-hidden">
      {/* Full-Width Edge-to-Edge Hero Slideshow (Starts on Slide 1, fills Left to Right) */}
      <BannerSlideshow fullBleed />

      {/* Sliding Text Marquee Strip */}
      <InfiniteMarquee />
    </section>
  );
}
