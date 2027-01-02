import React from 'react';
import { weddingData } from '../data/weddingData';
import { LotusDivider } from './Ornaments';
import { useInView } from '../hooks/useInView';

export const FinaleSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLDivElement>(0.18);

  return (
    <section
      id="finale"
      className="finale-section"
      style={{ backgroundImage: `url(${weddingData.media.finaleBg})` }}
    >
      <div className="finale-top-fade" aria-hidden="true" />
      <div className="finale-bottom-mist" aria-hidden="true" />

      <div ref={ref} className={`finale-content reveal-fade-up ${inView ? 'in-view' : ''}`}>
        <LotusDivider variant="rose" />
        <p className="finale-quote">{weddingData.finale.quote}</p>
        <p className="finale-subnote">{weddingData.finale.subNote}</p>
      </div>
    </section>
  );
};
