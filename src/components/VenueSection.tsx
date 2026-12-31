import React from 'react';
import { Compass, ExternalLink, MapPin } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { ToranGarland } from './Ornaments';
import { useInView } from '../hooks/useInView';

export const VenueSection: React.FC = () => {
  const { ref: revealRef, inView } = useInView<HTMLDivElement>(0.14);

  return (
    <section id="venue" className="venue-section">
      <div ref={revealRef} className={`section-inner reveal-fade-up ${inView ? 'in-view' : ''}`}>
        <p className="venue-eyebrow">
          <MapPin size={14} strokeWidth={2} />
          <span>DESTINATION VENUE</span>
        </p>

        <h2 className="venue-name">{weddingData.venue.name}</h2>
        <p className="venue-address">{weddingData.venue.address}</p>

        <div className="venue-card-border">
          <div className="venue-card">
            <div className="venue-map-wrap">
              <iframe
                title={`${weddingData.venue.name} Location Map`}
                src={weddingData.venue.osmEmbedUrl}
                className="venue-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="venue-card-body">
              <p className="venue-travel-note">{weddingData.venue.travelNote}</p>

              <a
                href={weddingData.venue.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="maps-cta-btn"
              >
                <span className="maps-dash" aria-hidden="true" />
                <Compass size={16} strokeWidth={1.9} />
                <span>OPEN VENUE IN GOOGLE MAPS</span>
                <ExternalLink size={14} strokeWidth={2} />
                <span className="maps-dash" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <ToranGarland position="bottom" />
    </section>
  );
};
