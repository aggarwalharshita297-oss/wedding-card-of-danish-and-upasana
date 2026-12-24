import React, { useCallback, useEffect, useRef, useState } from 'react';

interface ScratchCardProps {
  dateDay: string;
  dateYear: string;
  onReveal?: () => void;
}

interface ConfettiPiece {
  id: number;
  left: number;
  color: string;
  drift: number;
  spin: number;
  duration: number;
  delay: number;
  width: number;
  height: number;
}

const CONFETTI_COLORS = [
  '#C22764',
  '#E5A93B',
  '#F2C94C',
  '#27AE60',
  '#2F80ED',
  '#EB5757',
  '#9B51E0',
  '#FF8FA3',
  '#F7941D',
];

function createConfettiPieces(count = 64): ConfettiPiece[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    drift: (Math.random() - 0.5) * 140,
    spin: (Math.random() > 0.5 ? 1 : -1) * (280 + Math.random() * 480),
    duration: 2.0 + Math.random() * 1.4,
    delay: Math.random() * 0.45,
    width: 6 + Math.random() * 6,
    height: 4 + Math.random() * 7,
  }));
}

export const ScratchCard: React.FC<ScratchCardProps> = ({ dateDay, dateYear, onReveal }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const strokesRef = useRef(0);

  const paintGoldFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const w = Math.max(260, Math.round(rect.width));
    const h = Math.max(120, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Brushed antique metallic gold gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#EED07A');
    grad.addColorStop(0.28, '#DFBA57');
    grad.addColorStop(0.52, '#F7E19C');
    grad.addColorStop(0.78, '#D7AE47');
    grad.addColorStop(1, '#E9CA70');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle shimmer grain speckles
    for (let i = 0; i < 420; i++) {
      const gx = Math.random() * w;
      const gy = Math.random() * h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(138,98,24,0.12)';
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }

    // Subtle brushed diagonal sheen
    const sheen = ctx.createLinearGradient(w * 0.25, 0, w * 0.55, h);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.34)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);

    // Centered subtle embossed instruction
    ctx.fillStyle = 'rgba(116, 77, 16, 0.72)';
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH TO REVEAL THE DATE', w * 0.5, h * 0.5);
  }, []);

  useEffect(() => {
    paintGoldFoil();
  }, [paintGoldFoil]);

  const triggerReveal = useCallback(() => {
    setRevealed((prev) => {
      if (prev) return prev;
      setConfetti(createConfettiPieces(72));
      onReveal?.();
      window.setTimeout(() => setConfetti([]), 3800);
      return true;
    });
  }, [onReveal]);

  const checkScratchedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const pixels = ctx.getImageData(0, 0, width, height).data;
    let transparentCount = 0;
    const step = 32;
    let sampled = 0;
    for (let i = 3; i < pixels.length; i += 4 * step) {
      sampled++;
      if (pixels[i] < 128) transparentCount++;
    }
    if (sampled > 0 && transparentCount / sampled > 0.36) {
      triggerReveal();
    }
  }, [triggerReveal]);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      if (revealed) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 44;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (lastPointRef.current) {
        ctx.beginPath();
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
      }

      lastPointRef.current = { x, y };
      strokesRef.current += 1;
      if (strokesRef.current % 6 === 0) {
        checkScratchedRatio();
      }
    },
    [revealed, checkScratchedRatio]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (!revealed) checkScratchedRatio();
  };

  return (
    <div className="relative mx-auto w-full max-w-[332px]">
      {/* Confetti burst container */}
      {confetti.length > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-10 -top-28 bottom-0 z-30 overflow-visible"
        >
          {confetti.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece absolute rounded-[2px]"
              style={{
                left: `${piece.left}%`,
                top: '45%',
                width: `${piece.width}px`,
                height: `${piece.height}px`,
                backgroundColor: piece.color,
                ['--drift' as string]: `${piece.drift}px`,
                ['--spin' as string]: `${piece.spin}deg`,
                ['--dur' as string]: `${piece.duration}s`,
                ['--delay' as string]: `${piece.delay}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Underlying revealed date card */}
      <div
        ref={containerRef}
        className="relative h-[132px] w-full overflow-hidden rounded-2xl border border-[#DFC080] bg-[#FFFDF8] shadow-[0_12px_32px_rgba(162,116,42,0.16)]"
      >
        {/* Inner delicate gold hairline border */}
        <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#EAD4A2]/80" />

        <div className="flex h-full w-full flex-col items-center justify-center px-4 text-center">
          <p className="font-script text-[44px] leading-none text-[#B6862D] sm:text-[48px]">
            {dateDay}
          </p>
          <p className="font-serif-display mt-1.5 text-[18px] font-medium tracking-[0.22em] text-[#8E6520]">
            {dateYear}
          </p>
        </div>

        {/* Scratchable gold foil canvas overlay */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`absolute inset-0 z-10 h-full w-full touch-none cursor-crosshair transition-opacity duration-700 ${
            revealed ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        />
      </div>

      {/* Subtle tap helper below card */}
      <div className="mt-2.5 flex items-center justify-center">
        {!revealed ? (
          <button
            type="button"
            onClick={triggerReveal}
            className="font-ui text-[10px] font-medium tracking-[0.18em] text-[#9E7840] uppercase underline decoration-[#D4B374] underline-offset-4 transition-colors hover:text-[#C22764] cursor-pointer"
          >
            Scratch gold foil or tap to reveal
          </button>
        ) : (
          <p className="font-ui text-[10px] font-medium tracking-[0.2em] text-[#C22764] uppercase">
            We can&apos;t wait to celebrate with you
          </p>
        )}
      </div>
    </div>
  );
};
