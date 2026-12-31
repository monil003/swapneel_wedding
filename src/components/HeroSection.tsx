import React from 'react';
import { ChevronDown } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { LotusCrest, LotusDivider } from './Ornaments';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="hero"
      className="hero-section"
      style={{ backgroundImage: `url(${weddingData.media.heroBg})` }}
    >
      <div className="hero-content">
        <LotusCrest />
        <p className="hero-blessing">{weddingData.blessing}</p>
        <LotusDivider variant="gold" />

        <div className="hero-names">
          <h1 className="hero-name">{weddingData.bride.firstName}</h1>
          <span className="hero-weds">weds</span>
          <h1 className="hero-name">{weddingData.groom.firstName}</h1>
        </div>

        <LotusDivider variant="gold" />
      </div>

      <a href="#countdown" className="hero-scroll-hint" aria-label="Scroll to countdown">
        <span>Scroll</span>
        <ChevronDown size={16} />
      </a>
    </section>
  );
};
