import React from 'react';
import { Instagram } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { LotusDivider } from './Ornaments';

export const FooterSection: React.FC = () => {
  return (
    <footer className="footer-section">
      <div className="insta-card">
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

      <LotusDivider variant="rose" />
      <p className="footer-monogram">
        {weddingData.bride.firstName} &amp; {weddingData.groom.firstName}
      </p>
      <p className="footer-meta">
        {weddingData.dates.displayRange} • {weddingData.venue.name}
      </p>
    </footer>
  );
};
