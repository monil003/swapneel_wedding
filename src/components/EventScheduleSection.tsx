import React, { useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';
import { LotusDivider, SideFloralVines, TimelineLotus, ToranGarland } from './Ornaments';
import { useInView } from '../hooks/useInView';

export const EventScheduleSection: React.FC = () => {
  const { ref: headerRef, inView: headerInView } = useInView<HTMLDivElement>(0.18);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const spineFillRef = useRef<HTMLDivElement | null>(null);
  const lotusRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleCards, setVisibleCards] = useState<boolean[]>(() =>
    weddingData.events.map(() => false)
  );

  useEffect(() => {
    let rafId: number | null = null;
    let currentLineProgress = 0;
    let targetLineProgress = 0;

    const handleScroll = () => {
      const vh = window.innerHeight || 800;
      const triggerY = vh * 0.78; // Each card pops in cleanly as it enters the lower-middle screen

      // Step-by-step reveal check for each individual event card
      setVisibleCards((prev) => {
        let changed = false;
        const next = prev.slice();

        rowRefs.current.forEach((rowEl, idx) => {
          if (!rowEl) return;
          const rect = rowEl.getBoundingClientRect();
          // Reveal once the card top rises above 78% of viewport height
          // Hide again if user scrolls way back above it (rect.top > vh * 0.96) for replayable polish
          if (!next[idx] && rect.top <= triggerY) {
            next[idx] = true;
            changed = true;
          } else if (next[idx] && rect.top > vh * 0.98) {
            next[idx] = false;
            changed = true;
          }
        });

        return changed ? next : prev;
      });

      // Continuous vertical spine growth + gliding lotus progress
      const timeline = timelineRef.current;
      if (timeline) {
        const rect = timeline.getBoundingClientRect();
        const start = vh * 0.82;
        const total = Math.max(rect.height, 1);
        const raw = (start - rect.top) / total;
        targetLineProgress = Math.min(Math.max(raw, 0), 1);
      }
    };

    const tick = () => {
      const diff = targetLineProgress - currentLineProgress;
      if (Math.abs(diff) > 0.0015) {
        currentLineProgress += diff * 0.12;
        if (spineFillRef.current) {
          spineFillRef.current.style.transform = `translateX(-50%) scaleY(${currentLineProgress.toFixed(4)})`;
        }
        if (lotusRef.current) {
          const clampedPct = Math.min(Math.max(currentLineProgress * 100, 4), 96);
          lotusRef.current.style.top = `${clampedPct.toFixed(2)}%`;
          lotusRef.current.style.opacity = currentLineProgress > 0.02 ? '1' : '0';
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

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

        <div ref={timelineRef} className="timeline-wrapper">
          {/* Subtle faint track + active scroll-drawn golden spine */}
          <div className="timeline-spine-track" aria-hidden="true" />
          <div ref={spineFillRef} className="timeline-spine-fill" aria-hidden="true" />

          {/* Glowing lotus glides smoothly down the growing timeline */}
          <div ref={lotusRef} className="timeline-lotus-anchor">
            <TimelineLotus />
          </div>

          <div className="timeline-list">
            {weddingData.events.map((event, index) => {
              const isVisible = visibleCards[index];
              return (
                <div
                  key={event.id}
                  ref={(el) => {
                    rowRefs.current[index] = el;
                  }}
                  className={`timeline-row ${
                    event.side === 'left'
                      ? 'timeline-row-left event-pop-left'
                      : 'timeline-row-right event-pop-right'
                  } ${isVisible ? 'in-view' : ''}`}
                >
                  <span
                    className={`timeline-node-dot ${isVisible ? 'is-lit' : ''}`}
                    aria-hidden="true"
                  />
                  <article className="event-card">
                    <h3 className="event-card-title">{event.title}</h3>
                    <p className="event-card-time">{event.dateTime}</p>
                    {event.venue && <p className="event-card-venue">{event.venue}</p>}
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
