import { Wifi, Bluetooth, Bell, Moon, Shield, Battery, Smartphone, Globe } from "lucide-react";

const items = [
  { icon: Wifi, label: "Wi-Fi", value: "Casa-5G" },
  { icon: Bluetooth, label: "Bluetooth", value: "Ativado" },
  { icon: Bell, label: "Notificações", value: "Todas" },
  { icon: Moon, label: "Modo escuro", value: "Auto" },
  { icon: Shield, label: "Privacidade", value: "" },
  { icon: Battery, label: "Bateria", value: "87%" },
  { icon: Smartphone, label: "Sobre o telefone", value: "Galaxy S24" },
  { icon: Globe, label: "Idioma", value: "Português" },
];

export function Settings() {
  return (
    <div className="h-full w-full overflow-y-auto bg-neutral-950 text-white">
      <h2 className="px-5 pt-5 text-2xl font-bold">Configurações</h2>
      <div className="mt-4 space-y-1 px-3">
        {items.map((it, i) => (
          <div
            key={i}
            className="flex items-center gap-4 rounded-xl px-3 py-3 transition-colors active:bg-white/10"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--samsung-blue)]/20 text-[var(--samsung-blue-glow)]">
              <it.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 text-sm">{it.label}</div>
            <div className="text-xs text-white/50">{it.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}