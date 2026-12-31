import React, { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { LotusDivider, SideFloralVines, ToranGarland } from './Ornaments';
import { useInView } from '../hooks/useInView';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function traceHeartPath(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.beginPath();
  ctx.moveTo(w * 0.5, h * 0.25);
  ctx.bezierCurveTo(w * 0.45, h * 0.05, w * 0.08, h * 0.04, w * 0.08, h * 0.34);
  ctx.bezierCurveTo(w * 0.08, h * 0.58, w * 0.31, h * 0.76, w * 0.5, h * 0.94);
  ctx.bezierCurveTo(w * 0.69, h * 0.76, w * 0.92, h * 0.58, w * 0.92, h * 0.34);
  ctx.bezierCurveTo(w * 0.92, h * 0.04, w * 0.55, h * 0.05, w * 0.5, h * 0.25);
  ctx.closePath();
}

export const CountdownSection: React.FC = () => {
  const { ref: revealRef, inView } = useInView<HTMLDivElement>(0.15);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const scratchedPointsRef = useRef(0);
  const [isRevealed, setIsRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(weddingData.dates.countdownTargetISO)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(weddingData.dates.countdownTargetISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = 306;
    const height = 278;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Clip to heart silhouette
    ctx.save();
    traceHeartPath(ctx, width, height);
    ctx.clip();

    // Base rose-crimson metallic foil gradient
    const baseGrad = ctx.createLinearGradient(0, 0, width, height);
    baseGrad.addColorStop(0, '#f8a2be');
    baseGrad.addColorStop(0.32, '#eb5b84');
    baseGrad.addColorStop(0.72, '#d52553');
    baseGrad.addColorStop(1, '#b9123f');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, width, height);

    // Luminous sheen highlight on top-left lobe
    const glow = ctx.createRadialGradient(width * 0.34, height * 0.32, 6, width * 0.34, height * 0.32, 130);
    glow.addColorStop(0, 'rgba(255, 224, 236, 0.52)');
    glow.addColorStop(0.55, 'rgba(255, 180, 206, 0.14)');
    glow.addColorStop(1, 'rgba(255, 180, 206, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // Subtle horizontal foil ribbing lines (matching reference screenshot)
    ctx.strokeStyle = 'rgba(255, 236, 242, 0.22)';
    ctx.lineWidth = 1;
    for (let y = 14; y < height; y += 11) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Center prompt typography baked onto scratchable foil
    ctx.fillStyle = 'rgba(255, 250, 252, 0.96)';
    ctx.textAlign = 'center';
    ctx.font = '600 13px "Cinzel", Georgia, serif';
    ctx.fillText('SCRATCH THE HEART', width / 2, height * 0.52);

    ctx.fillStyle = 'rgba(255, 235, 242, 0.94)';
    ctx.font = 'italic 500 17px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('to unveil our date', width / 2, height * 0.61);

    ctx.restore();

    // Fine gold heart border
    traceHeartPath(ctx, width, height);
    ctx.strokeStyle = 'rgba(222, 178, 114, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    if (isRevealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 306;
    const y = ((clientY - rect.top) / rect.height) * 278;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    const brush = ctx.createRadialGradient(x, y, 4, x, y, 26);
    brush.addColorStop(0, 'rgba(0,0,0,1)');
    brush.addColorStop(0.7, 'rgba(0,0,0,0.85)');
    brush.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = brush;
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    scratchedPointsRef.current += 1;
    if (scratchedPointsRef.current >= 28) {
      setIsRevealed(true);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  return (
    <section
      id="countdown"
      className="countdown-section"
      style={{ backgroundImage: `url(${weddingData.media.blushBg})` }}
    >
      <ToranGarland position="top" />
      <SideFloralVines />

      <div ref={revealRef} className={`section-inner reveal-fade-up ${inView ? 'in-view' : ''}`}>
        <p className="eyebrow-rose">SAVE THE SACRED DATE</p>
        <h2 className="heading-rose">Countdown</h2>
        <LotusDivider variant="rose" />

        <p className="countdown-subtitle">
          {isRevealed
            ? 'Counting every cherished moment until we celebrate together'
            : 'Scratch the rose-crimson heart below to unveil the countdown'}
        </p>

        <div className="scratch-stage">
          {/* Revealed Heart Layer Underneath */}
          <div className="heart-revealed-layer">
            <svg
              className="heart-revealed-bg"
              viewBox="0 0 306 278"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M153 69.5C137.7 13.9 24.5 11.1 24.5 94.5C24.5 161.2 94.9 211.3 153 261.3C211.1 211.3 281.5 161.2 281.5 94.5C281.5 11.1 168.3 13.9 153 69.5Z"
                fill="url(#revealedHeartFill)"
                stroke="#ddb06f"
                strokeWidth="1.6"
              />
              <defs>
                <linearGradient id="revealedHeartFill" x1="153" y1="20" x2="153" y2="262" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#fff9fa" />
                  <stop offset="1" stopColor="#fde6ed" />
                </linearGradient>
              </defs>
            </svg>

            <div className="heart-revealed-content">
              <span className="revealed-label">Wedding Celebrations</span>
              <span className="revealed-date">{weddingData.dates.displayRange}</span>

              <div className="countdown-grid" aria-live="polite">
                <div className="countdown-unit">
                  <span className="countdown-value">{timeLeft.days}</span>
                  <span className="countdown-key">Days</span>
                </div>
                <div className="countdown-unit">
                  <span className="countdown-value">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="countdown-key">Hrs</span>
                </div>
                <div className="countdown-unit">
                  <span className="countdown-value">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="countdown-key">Mins</span>
                </div>
                <div className="countdown-unit">
                  <span className="countdown-value">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="countdown-key">Secs</span>
                </div>
              </div>

              <span className="revealed-venue-mini">{weddingData.venue.name}, Gujarat</span>
            </div>
          </div>

          {/* Interactive Scratch Canvas Layer */}
          <canvas
            ref={canvasRef}
            className={`scratch-canvas ${isRevealed ? 'is-revealed' : ''}`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Scratch heart to reveal wedding date countdown"
          />
        </div>

        {!isRevealed ? (
          <button
            type="button"
            className="tap-reveal-btn"
            onClick={() => setIsRevealed(true)}
          >
            <Sparkles size={15} />
            <span>Tap Heart to Reveal</span>
          </button>
        ) : (
          <div className="revealed-badge-pill">
            <Sparkles size={13} />
            <span>Save 18th &amp; 19th February 2027</span>
          </div>
        )}
      </div>
    </section>
  );
};
