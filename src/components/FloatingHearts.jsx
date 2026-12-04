import React from 'react';
import { Heart } from 'lucide-react';

const HEARTS = [
  { top: '5%', left: '3%', size: 24, delay: 0, duration: 7 },
  { top: '12%', right: '6%', size: 18, delay: 1.2, duration: 6 },
  { top: '22%', left: '8%', size: 20, delay: 0.5, duration: 8 },
  { top: '30%', right: '4%', size: 28, delay: 2, duration: 7 },
  { top: '38%', left: '5%', size: 16, delay: 1.5, duration: 6.5 },
  { top: '45%', right: '10%', size: 22, delay: 0.8, duration: 7.5 },
  { top: '52%', left: '4%', size: 26, delay: 2.5, duration: 6 },
  { top: '60%', right: '3%', size: 20, delay: 1, duration: 8 },
  { top: '68%', left: '7%', size: 18, delay: 3, duration: 7 },
  { top: '75%', right: '8%', size: 24, delay: 0.3, duration: 6.5 },
  { top: '82%', left: '3%', size: 22, delay: 1.8, duration: 7 },
  { top: '88%', right: '5%', size: 16, delay: 2.2, duration: 8 },
  { top: '15%', left: '92%', size: 20, delay: 0.7, duration: 6 },
  { top: '35%', left: '95%', size: 18, delay: 1.3, duration: 7.5 },
  { top: '55%', left: '93%', size: 24, delay: 2.8, duration: 6.5 },
  { top: '78%', left: '96%', size: 20, delay: 0.4, duration: 7 },
  { top: '92%', left: '6%', size: 26, delay: 1.6, duration: 8 },
  { top: '95%', right: '12%', size: 18, delay: 2.4, duration: 6 },
];

export const FloatingHearts = ({ visible }) => (
  <div
    aria-hidden="true"
    className={`hidden md:block fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-3000 text-c0/80 ${
      visible ? 'opacity-100' : 'opacity-0'
    }`}
  >
    {HEARTS.map((h, i) => (
      <div
        key={i}
        className="absolute float-heart"
        style={{
          top: h.top,
          left: h.left,
          right: h.right,
          '--heart-duration': `${h.duration}s`,
          '--heart-delay': `${h.delay}s`,
        }}
      >
        <Heart size={h.size} strokeWidth={1.5} fill="currentColor" />
      </div>
    ))}
  </div>
);
