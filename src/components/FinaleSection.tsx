import React from 'react';
import { weddingData } from '../data/weddingData';
import { LotusDivider } from './Ornaments';

export const FinaleSection: React.FC = () => {
  return (
    <section
      id="finale"
      className="finale-section"
      style={{ backgroundImage: `url(${weddingData.media.finaleBg})` }}
    >
      <div className="finale-top-fade" aria-hidden="true" />
      <div className="finale-bottom-mist" aria-hidden="true" />

      <div className="finale-content">
        <LotusDivider variant="rose" />
        <p className="finale-quote">{weddingData.finale.quote}</p>
        <p className="finale-signoff">{weddingData.finale.signOff}</p>
      </div>
    </section>
  );
};
