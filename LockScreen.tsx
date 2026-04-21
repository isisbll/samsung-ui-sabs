import { useEffect, useState } from "react";
import { StatusBar } from "./StatusBar";
import { Camera, Phone, Fingerprint } from "lucide-react";

export function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const time = `${now.getHours().toString().padStart(2, "0")}:${now
    .getMinutes()
    .toString()
    .padStart(2, "0")}`;
  const date = now.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div
      className="flex h-full w-full flex-col"
      style={{ background: "var(--gradient-lockscreen)" }}
    >
      <StatusBar dark />
      <div className="flex flex-1 flex-col items-center justify-center px-6 text-white">
        <div className="text-7xl font-extralight tracking-tight tabular-nums">{time}</div>
        <div className="mt-2 text-sm capitalize text-white/80">{date}</div>
        <div className="mt-10 rounded-full bg-white/10 px-4 py-2 text-xs backdrop-blur-md">
          🔔 Samsung Galaxy • Toque para desbloquear
        </div>
      </div>

      <div className="flex items-center justify-between px-10 pb-6 text-white/90">
        <button className="rounded-full bg-white/10 p-3 backdrop-blur-md">
          <Phone className="h-5 w-5" />
        </button>
        <button
          onClick={onUnlock}
          className="rounded-full p-4 ring-2 ring-white/30 transition-transform hover:scale-110 active:scale-95"
          style={{ background: "var(--gradient-wallpaper)" }}
          aria-label="Unlock"
        >
          <Fingerprint className="h-7 w-7" />
        </button>
        <button className="rounded-full bg-white/10 p-3 backdrop-blur-md">
          <Camera className="h-5 w-5" />
        </button>
      </div>

      <div className="pb-3 text-center text-[10px] text-white/40">SAMSUNG</div>
    </div>
  );
}