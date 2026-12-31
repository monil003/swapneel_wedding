import React from 'react';
import { weddingData } from '../data/weddingData';
import { LotusDivider, SideFloralVines, TimelineLotus, ToranGarland } from './Ornaments';
import { useInView } from '../hooks/useInView';

export const EventScheduleSection: React.FC = () => {
  const { ref: headerRef, inView: headerInView } = useInView<HTMLDivElement>(0.15);
  const { ref: timelineRef, inView: timelineInView } = useInView<HTMLDivElement>(0.1);

  return (
    <section
      id="schedule"
      className="schedule-section"
      style={{ backgroundImage: `url(${weddingData.media.blueBg})` }}
    >
      <ToranGarland position="top" />
      <SideFloralVines />

      <div className="section-inner">
        <div
          ref={headerRef}
          className={`reveal-fade-up ${headerInView ? 'in-view' : ''}`}
        >
          <p className="eyebrow-blue">CELEBRATIONS</p>
          <h2 className="heading-blue">Event Schedule</h2>
          <LotusDivider variant="blue" />
        </div>

        <div
          ref={timelineRef}
          className={`timeline-wrapper ${timelineInView ? 'is-active' : ''}`}
        >
          <div className="timeline-spine" aria-hidden="true" />
          <div className="timeline-lotus-anchor">
            <TimelineLotus />
          </div>

          <div className="timeline-list">
            {weddingData.events.map((event, index) => (
              <div
                key={event.id}
                className={`timeline-row ${
                  event.side === 'left'
                    ? 'timeline-row-left reveal-from-left'
                    : 'timeline-row-right reveal-from-right'
                } ${timelineInView ? 'in-view' : ''}`}
                style={{ transitionDelay: `${index * 120}ms` }}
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
