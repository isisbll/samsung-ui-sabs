const photos = [
  "linear-gradient(135deg, #f97316, #ec4899)",
  "linear-gradient(135deg, #3b82f6, #06b6d4)",
  "linear-gradient(135deg, #10b981, #84cc16)",
  "linear-gradient(135deg, #8b5cf6, #ec4899)",
  "linear-gradient(135deg, #f59e0b, #ef4444)",
  "linear-gradient(135deg, #06b6d4, #6366f1)",
  "linear-gradient(135deg, #ec4899, #8b5cf6)",
  "linear-gradient(135deg, #84cc16, #14b8a6)",
  "linear-gradient(135deg, #ef4444, #f59e0b)",
];

export function Gallery() {
  return (
    <div className="h-full w-full overflow-y-auto bg-neutral-950 p-3 text-white">
      <h2 className="px-2 py-3 text-xl font-semibold">Galeria</h2>
      <div className="grid grid-cols-3 gap-1.5">
        {photos.map((bg, i) => (
          <div
            key={i}
            className="aspect-square rounded-lg transition-transform active:scale-95"
            style={{ background: bg }}
          />
        ))}
      </div>
    </div>
  );
}