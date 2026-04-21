import { ReactNode } from "react";

export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative mx-auto overflow-hidden rounded-[3rem] border-[3px] border-[var(--phone-bezel)] bg-[var(--phone-frame)] p-[10px]"
      style={{
        width: "min(360px, 92vw)",
        height: "min(740px, 90vh)",
        boxShadow: "var(--shadow-phone)",
      }}
    >
      {/* Side buttons */}
      <div className="absolute left-[-4px] top-28 h-12 w-1 rounded-l bg-[var(--phone-bezel)]" />
      <div className="absolute left-[-4px] top-44 h-20 w-1 rounded-l bg-[var(--phone-bezel)]" />
      <div className="absolute right-[-4px] top-36 h-16 w-1 rounded-r bg-[var(--phone-bezel)]" />

      {/* Screen */}
      <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] bg-black">
        {/* Punch hole camera */}
        <div className="pointer-events-none absolute left-1/2 top-3 z-50 h-3 w-3 -translate-x-1/2 rounded-full bg-black ring-1 ring-neutral-800" />
        {children}
      </div>
    </div>
  );
}