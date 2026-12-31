import React, { useEffect, useRef, useState } from 'react';
import { weddingData } from '../data/weddingData';
import { LotusDivider, SideFloralVines, ToranGarland } from './Ornaments';

export const InvitationScrollSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const [maxHeight, setMaxHeight] = useState<number>(28);
  const [unrollProgress, setUnrollProgress] = useState<number>(0);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const sheetHeightRef = useRef(490);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const measureSheet = () => {
      if (sheetRef.current) {
        const h = sheetRef.current.scrollHeight;
        if (h > 100) {
          sheetHeightRef.current = h + 8;
        }
      }
    };

    const updateTarget = () => {
      const el = sectionRef.current;
      if (!el) return;
      measureSheet();

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Starts unrolling when the top enters the bottom 86% of the viewport
      // and reaches 100% fully unrolled by the time it reaches 28% from the top.
      const startY = vh * 0.88;
      const endY = vh * 0.28;
      const raw = (startY - rect.top) / Math.max(startY - endY, 1);
      const clamped = Math.min(Math.max(raw, 0), 1);

      // Keep smooth easing curve while allowing reverse rolling when scrolling back up
      targetProgressRef.current = clamped;
    };

    const tick = () => {
      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) > 0.002) {
        currentProgressRef.current += diff * 0.12;
        const p = currentProgressRef.current;
        // Cubic ease-out for velvety scroll unroll
        const eased = 1 - Math.pow(1 - p, 2.4);
        const h = Math.round(24 + eased * Math.max(sheetHeightRef.current - 24, 380));
        setMaxHeight(h);
        setUnrollProgress(eased);
      }
      rafRef.current = window.requestAnimationFrame(tick);
    };

    measureSheet();
    updateTarget();
    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget);
    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const contentOpacity = Math.min(1, Math.max(0.15, (unrollProgress - 0.08) * 1.35));

  return (
    <section id="invitation" ref={sectionRef} className="scroll-section">
      <ToranGarland position="top" />
      <SideFloralVines />

      <div className="section-inner">
        <div id="section-scroll" className="parchment-scroll-wrap">
          <div className="scroll-rod scroll-rod--top" aria-hidden="true">
            <span className="scroll-knob scroll-knob--left" />
            <span className="scroll-knob scroll-knob--right" />
            <span className="scroll-tassel scroll-tassel--left" />
            <span className="scroll-tassel scroll-tassel--right" />
          </div>

          <div
            className="parchment-scroll-viewport"
            style={{ maxHeight: `${maxHeight}px` }}
          >
            <div
              ref={sheetRef}
              className="parchment-scroll-sheet"
              style={{ opacity: contentOpacity }}
            >
              <div className="parchment-paper-grain" aria-hidden="true" />
              <div className="parchment-inner-filigree" aria-hidden="true" />

              <span className="section-eyebrow" style={{ color: 'rgb(158, 61, 82)' }}>
                {weddingData.invitation.eyebrow}
              </span>
              <p className="scroll-lead-headline">{weddingData.invitation.lead}</p>
              <LotusDivider variant="rose" />

              <p className="scroll-letter-body">{weddingData.invitation.message}</p>

              <div className="scroll-rule" aria-hidden="true" />

              <div className="scroll-families-note">
                {weddingData.invitation.hosts.map((host) => (
                  <div key={host}>{host}</div>
                ))}
              </div>

              <div className="scroll-signature">{weddingData.invitation.signature}</div>
            </div>
          </div>

          <div className="scroll-rod scroll-rod--bottom" aria-hidden="true">
            <span className="scroll-knob scroll-knob--left" />
            <span className="scroll-knob scroll-knob--right" />
            <span className="scroll-tassel scroll-tassel--left" />
            <span className="scroll-tassel scroll-tassel--right" />
          </div>
        </div>
      </div>
    </section>
  );
};
