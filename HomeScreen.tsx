import { useState } from "react";
import {
  Phone,
  MessageCircle,
  Camera,
  Image as ImageIcon,
  Calculator as CalcIcon,
  Clock as ClockIcon,
  Settings as SettingsIcon,
  Mail,
  Music,
  Map,
  Chrome,
  Calendar,
  Lock,
  ArrowLeft,
  Square,
} from "lucide-react";
import { StatusBar } from "./StatusBar";
import { Calculator } from "./apps/Calculator";
import { Clock } from "./apps/Clock";
import { Gallery } from "./apps/Gallery";
import { Messages } from "./apps/Messages";
import { Settings } from "./apps/Settings";

type AppId = null | "calc" | "clock" | "gallery" | "messages" | "settings";

const apps: { id: AppId; label: string; icon: typeof Phone; color: string }[] = [
  { id: "messages", label: "Mensagens", icon: MessageCircle, color: "linear-gradient(135deg, #22c55e, #16a34a)" },
  { id: null, label: "Telefone", icon: Phone, color: "linear-gradient(135deg, #06b6d4, #0891b2)" },
  { id: null, label: "Câmera", icon: Camera, color: "linear-gradient(135deg, #6b7280, #374151)" },
  { id: "gallery", label: "Galeria", icon: ImageIcon, color: "linear-gradient(135deg, #f59e0b, #ea580c)" },
  { id: "calc", label: "Calculadora", icon: CalcIcon, color: "linear-gradient(135deg, #1f2937, #111827)" },
  { id: "clock", label: "Relógio", icon: ClockIcon, color: "linear-gradient(135deg, #ef4444, #dc2626)" },
  { id: null, label: "E-mail", icon: Mail, color: "linear-gradient(135deg, #3b82f6, #1d4ed8)" },
  { id: null, label: "Música", icon: Music, color: "linear-gradient(135deg, #ec4899, #be185d)" },
  { id: null, label: "Mapas", icon: Map, color: "linear-gradient(135deg, #10b981, #047857)" },
  { id: null, label: "Internet", icon: Chrome, color: "linear-gradient(135deg, #8b5cf6, #6d28d9)" },
  { id: null, label: "Agenda", icon: Calendar, color: "linear-gradient(135deg, #ffffff, #e5e7eb)" },
  { id: "settings", label: "Config.", icon: SettingsIcon, color: "linear-gradient(135deg, #64748b, #334155)" },
];

const dock = [
  { id: null as AppId, label: "Telefone", icon: Phone, color: "linear-gradient(135deg, #06b6d4, #0891b2)" },
  { id: "messages" as AppId, label: "Mensagens", icon: MessageCircle, color: "linear-gradient(135deg, #22c55e, #16a34a)" },
  { id: null as AppId, label: "Câmera", icon: Camera, color: "linear-gradient(135deg, #6b7280, #374151)" },
  { id: null as AppId, label: "Internet", icon: Chrome, color: "linear-gradient(135deg, #8b5cf6, #6d28d9)" },
];

export function HomeScreen({ onLock }: { onLock: () => void }) {
  const [openApp, setOpenApp] = useState<AppId>(null);

  const renderApp = () => {
    switch (openApp) {
      case "calc":
        return <Calculator />;
      case "clock":
        return <Clock />;
      case "gallery":
        return <Gallery />;
      case "messages":
        return <Messages />;
      case "settings":
        return <Settings />;
      default:
        return null;
    }
  };

  return (
    <div
      className="relative flex h-full w-full flex-col"
      style={{ background: "var(--gradient-wallpaper)" }}
    >
      <StatusBar dark />

      {/* Home content */}
      {!openApp && (
        <div className="flex flex-1 flex-col px-5 pt-8">
          {/* Widget: clock */}
          <div className="mb-4 text-white">
            <div className="text-5xl font-light tabular-nums">
              {new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}
            </div>
            <div className="text-xs capitalize text-white/80">
              {new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}
            </div>
          </div>

          {/* App grid */}
          <div className="grid flex-1 grid-cols-4 content-start gap-y-5 gap-x-2 pt-2">
            {apps.map((app, i) => (
              <button
                key={i}
                onClick={() => app.id && setOpenApp(app.id)}
                className="flex flex-col items-center gap-1.5 transition-transform active:scale-90"
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg"
                  style={{ background: app.color }}
                >
                  <app.icon className="h-6 w-6" />
                </div>
                <span className="text-[10px] font-medium text-white drop-shadow">{app.label}</span>
              </button>
            ))}
          </div>

          {/* Dock */}
          <div className="mb-3 mt-2 flex items-center justify-around rounded-3xl bg-white/15 p-3 backdrop-blur-xl">
            {dock.map((app, i) => (
              <button
                key={i}
                onClick={() => app.id && setOpenApp(app.id)}
                className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg transition-transform active:scale-90"
                style={{ background: app.color }}
                aria-label={app.label}
              >
                <app.icon className="h-6 w-6" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* App overlay */}
      {openApp && <div className="flex-1 overflow-hidden">{renderApp()}</div>}

      {/* Nav bar */}
      <div className="flex items-center justify-around bg-black/40 py-2 backdrop-blur-md">
        <button
          onClick={() => setOpenApp(null)}
          className="rounded-full p-2 text-white/80 active:bg-white/10"
          aria-label="Recentes"
        >
          <Square className="h-4 w-4" />
        </button>
        <button
          onClick={() => setOpenApp(null)}
          className="h-1.5 w-24 rounded-full bg-white/80"
          aria-label="Home"
        />
        <button
          onClick={() => (openApp ? setOpenApp(null) : onLock())}
          className="rounded-full p-2 text-white/80 active:bg-white/10"
          aria-label="Voltar"
        >
          {openApp ? <ArrowLeft className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );
}