import React from 'react';

interface PetalConfig {
  left: string;
  sizeW: number;
  sizeH: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  variant: 'pink' | 'gold';
}

const PETALS: PetalConfig[] = [
  { left: '8%', sizeW: 11, sizeH: 9, duration: '13s', delay: '-2s', sway: '26px', opacity: 0.78, variant: 'pink' },
  { left: '19%', sizeW: 9, sizeH: 8, duration: '16s', delay: '-9s', sway: '-20px', opacity: 0.72, variant: 'gold' },
  { left: '31%', sizeW: 13, sizeH: 10, duration: '14.5s', delay: '-5s', sway: '30px', opacity: 0.82, variant: 'pink' },
  { left: '44%', sizeW: 8, sizeH: 7, duration: '12s', delay: '-11s', sway: '-18px', opacity: 0.68, variant: 'pink' },
  { left: '57%', sizeW: 10, sizeH: 8, duration: '15.5s', delay: '-3.5s', sway: '24px', opacity: 0.76, variant: 'gold' },
  { left: '68%', sizeW: 12, sizeH: 10, duration: '13.8s', delay: '-7.5s', sway: '-28px', opacity: 0.84, variant: 'pink' },
  { left: '79%', sizeW: 9, sizeH: 8, duration: '17s', delay: '-1s', sway: '20px', opacity: 0.7, variant: 'pink' },
  { left: '88%', sizeW: 11, sizeH: 9, duration: '14s', delay: '-12s', sway: '-22px', opacity: 0.74, variant: 'gold' },
  { left: '14%', sizeW: 10, sizeH: 8, duration: '18s', delay: '-6s', sway: '18px', opacity: 0.65, variant: 'pink' },
  { left: '49%', sizeW: 12, sizeH: 9, duration: '16.2s', delay: '-14s', sway: '-24px', opacity: 0.76, variant: 'pink' },
  { left: '73%', sizeW: 8, sizeH: 7, duration: '13.2s', delay: '-4.2s', sway: '22px', opacity: 0.72, variant: 'gold' },
  { left: '92%', sizeW: 10, sizeH: 8, duration: '15s', delay: '-8.6s', sway: '-18px', opacity: 0.78, variant: 'pink' },
];

export const FloatingPetals: React.FC = () => (
  <div className="floating-petals-layer" aria-hidden="true">
    {PETALS.map((p, idx) => (
      <span
        key={idx}
        className={`petal ${p.variant === 'pink' ? 'petal-pink' : 'petal-gold'}`}
        style={
          {
            left: p.left,
            width: `${p.sizeW}px`,
            height: `${p.sizeH}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
            '--petal-sway': p.sway,
            '--petal-opacity': p.opacity,
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);
