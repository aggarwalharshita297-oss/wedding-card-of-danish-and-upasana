import React, { useEffect, useState } from 'react';

interface CountdownProps {
  targetIso: string;
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateRemaining(targetIso: string): TimeParts {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = Math.max(0, targetMs - nowMs);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

export const Countdown: React.FC<CountdownProps> = ({ targetIso }) => {
  const [remaining, setRemaining] = useState<TimeParts>(() => calculateRemaining(targetIso));

  useEffect(() => {
    setRemaining(calculateRemaining(targetIso));
    const id = window.setInterval(() => {
      setRemaining(calculateRemaining(targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  const items: Array<{ label: string; value: string }> = [
    { label: 'DAYS', value: String(remaining.days) },
    { label: 'HOURS', value: String(remaining.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(remaining.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(remaining.seconds).padStart(2, '0') },
  ];

  return (
    <div className="mx-auto w-full max-w-[356px] rounded-2xl border border-[#EAD5BC] bg-[#FFFBF4]/80 px-4 py-4 backdrop-blur-[2px]">
      <div className="grid grid-cols-4 divide-x divide-[#EAD8C3]">
        {items.map((item) => (
          <div key={item.label} className="flex flex-col items-center px-1 text-center">
            <span className="font-serif-display text-[28px] font-medium leading-none text-[#C22764] sm:text-[31px]">
              {item.value}
            </span>
            <span className="font-ui mt-1.5 text-[9px] font-semibold tracking-[0.16em] text-[#8E6F64]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
