import React from 'react';
import { weddingData } from '../data/weddingData';
import { LotusDivider, SideFloralVines, TimelineLotus, ToranGarland } from './Ornaments';

export const EventScheduleSection: React.FC = () => {
  return (
    <section
      id="schedule"
      className="schedule-section"
      style={{ backgroundImage: `url(${weddingData.media.blueBg})` }}
    >
      <ToranGarland position="top" />
      <SideFloralVines />

      <div className="section-inner">
        <p className="eyebrow-blue">CELEBRATIONS</p>
        <h2 className="heading-blue">Event Schedule</h2>
        <LotusDivider variant="blue" />

        <div className="timeline-wrapper">
          <div className="timeline-spine" aria-hidden="true" />
          <div className="timeline-lotus-anchor">
            <TimelineLotus />
          </div>

          <div className="timeline-list">
            {weddingData.events.map((event) => (
              <div
                key={event.id}
                className={`timeline-row ${
                  event.side === 'left' ? 'timeline-row-left' : 'timeline-row-right'
                }`}
              >
                <article className="event-card">
                  <h3 className="event-card-title">{event.title}</h3>
                  <p className="event-card-time">{event.dateTime}</p>
                  <p className="event-card-venue">{event.venue}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
