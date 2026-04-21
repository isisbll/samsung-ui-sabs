import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PhoneFrame } from "@/components/samsung/PhoneFrame";
import { LockScreen } from "@/components/samsung/LockScreen";
import { HomeScreen } from "@/components/samsung/HomeScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samsung Galaxy — Interface interativa" },
      {
        name: "description",
        content: "Simulação interativa de uma interface Samsung Galaxy com tela de bloqueio, home e apps.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [locked, setLocked] = useState(true);
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-gradient-to-br from-neutral-100 via-neutral-200 to-neutral-300 p-4">
      <header className="text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Samsung Galaxy</h1>
        <p className="text-sm text-muted-foreground">
          {locked ? "Toque na digital para desbloquear" : "Toque em um app para abrir"}
        </p>
      </header>
      <PhoneFrame>
        {locked ? (
          <LockScreen onUnlock={() => setLocked(false)} />
        ) : (
          <HomeScreen onLock={() => setLocked(true)} />
        )}
      </PhoneFrame>
    </main>
  );
}
