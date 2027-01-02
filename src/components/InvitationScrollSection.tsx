import React, { useEffect, useRef } from 'react';
import { weddingData } from '../data/weddingData';
import { LotusDivider, SideFloralVines, ToranGarland } from './Ornaments';

export const InvitationScrollSection: React.FC = () => {
  const trackRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const bottomRodRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;
    let targetProgress = 0;
    let currentProgress = 0;
    let fullHeight = 520;

    const measureSheet = () => {
      if (sheetRef.current) {
        const h = sheetRef.current.scrollHeight;
        if (h > 120) {
          fullHeight = h + 10;
        }
      }
    };

    const updateTarget = () => {
      const track = trackRef.current;
      if (!track) return;
      measureSheet();

      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const scrollable = Math.max(track.offsetHeight - vh, 1);

      // Sticky stage holds the scroll centered right in view while the user scrolls through the track:
      // 0.00 - 0.05: scroll arrives rolled tightly shut
      // 0.05 - 0.85: scroll slowly, visibly unrolls from top to bottom
      // 0.85 - 1.00: stays fully open for a calm moment before gliding down to R.S.V.P
      const scrolled = Math.min(Math.max(-rect.top, 0), scrollable);
      const raw = scrolled / scrollable;
      const unrollPhase = Math.min(Math.max((raw - 0.04) / 0.8, 0), 1);
      targetProgress = unrollPhase;
    };

    const applyVisuals = (p: number) => {
      // Smooth sine-in-out easing so the unrolling starts gently, flows steadily, and settles softly
      const eased = -(Math.cos(Math.PI * p) - 1) / 2;
      const minH = 14;
      const h = minH + eased * Math.max(fullHeight - minH, 360);

      if (viewportRef.current) {
        viewportRef.current.style.maxHeight = `${h.toFixed(1)}px`;
      }
      if (sheetRef.current) {
        const contentOpacity = Math.min(1, Math.max(0.18, eased * 1.3));
        sheetRef.current.style.opacity = contentOpacity.toFixed(3);
      }
      if (bottomRodRef.current) {
        // Subtle rolling highlight shift on the wooden cylinder as it unrolls
        bottomRodRef.current.style.backgroundPosition = `0% ${(eased * 100).toFixed(1)}%`;
      }
      if (hintRef.current) {
        const hintOpacity = Math.max(0, 1 - p * 3.8);
        hintRef.current.style.opacity = hintOpacity.toFixed(3);
      }
    };

    const tick = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) > 0.0008) {
        // Calm, velvety damping so you clearly watch every inch of the parchment unroll
        currentProgress += diff * 0.085;
        applyVisuals(currentProgress);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    measureSheet();
    updateTarget();
    applyVisuals(0);

    window.addEventListener('scroll', updateTarget, { passive: true });
    window.addEventListener('resize', updateTarget);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', updateTarget);
      window.removeEventListener('resize', updateTarget);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="invitation" ref={trackRef} className="scroll-section scroll-unroll-track">
      <div className="scroll-unroll-sticky">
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
              ref={viewportRef}
              className="parchment-scroll-viewport"
              style={{ maxHeight: '14px' }}
            >
              <div ref={sheetRef} className="parchment-scroll-sheet">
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

            <div ref={bottomRodRef} className="scroll-rod scroll-rod--bottom" aria-hidden="true">
              <span className="scroll-knob scroll-knob--left" />
              <span className="scroll-knob scroll-knob--right" />
              <span className="scroll-tassel scroll-tassel--left" />
              <span className="scroll-tassel scroll-tassel--right" />
            </div>
          </div>

          <p ref={hintRef} className="scroll-unroll-hint" aria-hidden="true">
            Scroll gently to unroll invitation
          </p>
        </div>
      </div>
    </section>
  );
};
