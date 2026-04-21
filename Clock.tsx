import { useEffect, useState } from "react";

export function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = now.toLocaleTimeString("pt-BR");
  const sec = now.getSeconds();
  const min = now.getMinutes();
  const hr = now.getHours() % 12;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-neutral-900 to-black text-white">
      <h2 className="mb-6 text-sm uppercase tracking-widest text-white/50">Relógio</h2>
      <div className="relative h-56 w-56 rounded-full border-4 border-white/10 bg-neutral-900 shadow-inner">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-2 h-3 w-0.5 -translate-x-1/2 bg-white/40"
            style={{ transformOrigin: "50% 110px", transform: `translateX(-50%) rotate(${i * 30}deg)` }}
          />
        ))}
        {/* hour */}
        <div
          className="absolute left-1/2 top-1/2 h-16 w-1.5 origin-bottom -translate-x-1/2 -translate-y-full rounded-full bg-white"
          style={{ transform: `translateX(-50%) translateY(-100%) rotate(${hr * 30 + min * 0.5}deg)` }}
        />
        {/* minute */}
        <div
          className="absolute left-1/2 top-1/2 h-24 w-1 origin-bottom -translate-x-1/2 -translate-y-full rounded-full bg-white/80"
          style={{ transform: `translateX(-50%) translateY(-100%) rotate(${min * 6}deg)` }}
        />
        {/* second */}
        <div
          className="absolute left-1/2 top-1/2 h-24 w-0.5 origin-bottom -translate-x-1/2 -translate-y-full rounded-full bg-[var(--samsung-blue-glow)]"
          style={{ transform: `translateX(-50%) translateY(-100%) rotate(${sec * 6}deg)` }}
        />
        <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--samsung-blue)]" />
      </div>
      <div className="mt-6 text-2xl font-light tabular-nums">{time}</div>
    </div>
  );
}