import { useState } from "react";

export function Calculator() {
  const [expr, setExpr] = useState("0");
  const [result, setResult] = useState("");

  const press = (v: string) => {
    if (v === "C") {
      setExpr("0");
      setResult("");
      return;
    }
    if (v === "=") {
      try {
        // eslint-disable-next-line no-new-func
        const r = Function(`"use strict"; return (${expr.replace(/×/g, "*").replace(/÷/g, "/")})`)();
        setResult(String(r));
      } catch {
        setResult("Erro");
      }
      return;
    }
    setExpr((e) => (e === "0" ? v : e + v));
  };

  const keys = ["C", "(", ")", "÷", "7", "8", "9", "×", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "=", ""];

  return (
    <div className="flex h-full w-full flex-col bg-neutral-950 text-white">
      <div className="flex flex-1 flex-col justify-end gap-2 p-6">
        <div className="break-all text-right text-2xl text-white/60">{expr}</div>
        <div className="break-all text-right text-5xl font-light">{result || "0"}</div>
      </div>
      <div className="grid grid-cols-4 gap-2 p-4">
        {keys.map((k, i) =>
          k === "" ? (
            <div key={i} />
          ) : (
            <button
              key={i}
              onClick={() => press(k)}
              className={`h-14 rounded-2xl text-xl font-medium transition-transform active:scale-95 ${
                ["÷", "×", "-", "+", "="].includes(k)
                  ? "bg-[var(--samsung-blue)] text-white"
                  : k === "C"
                  ? "bg-red-500/80 text-white"
                  : "bg-neutral-800 text-white"
              }`}
            >
              {k}
            </button>
          ),
        )}
      </div>
    </div>
  );
}