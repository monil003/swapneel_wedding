import React from 'react';
import { Instagram } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { useInView } from '../hooks/useInView';

export const FooterSection: React.FC = () => {
  const { ref, inView } = useInView<HTMLDivElement>(0.16);

  return (
    <section id="instagram" className="footer-section">
      <div ref={ref} className={`insta-card reveal-fade-up ${inView ? 'in-view' : ''}`}>
        <p className="insta-eyebrow">FOLLOW OUR CELEBRATIONS</p>
        <h3 className="insta-hashtag">{weddingData.instagram.hashtag}</h3>
        <p className="insta-desc">
          Share your favorite moments, reels, and wedding memories with us on Instagram!
        </p>

        <a
          href={weddingData.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="insta-btn"
        >
          <Instagram size={17} strokeWidth={2} />
          <span>@{weddingData.instagram.handle}</span>
        </a>
      </div>
    </section>
  );
};
