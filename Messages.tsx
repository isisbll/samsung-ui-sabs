const chats = [
  { name: "Mãe ❤️", msg: "Não esqueça do almoço de domingo!", time: "10:32", unread: 2 },
  { name: "João Silva", msg: "Vamos jogar bola hoje?", time: "09:15", unread: 0 },
  { name: "Samsung", msg: "Sua atualização One UI está pronta", time: "08:00", unread: 1 },
  { name: "Trabalho", msg: "Reunião às 14h confirmada", time: "Ontem", unread: 0 },
  { name: "Maria", msg: "Obrigada pelas fotos! 📸", time: "Ontem", unread: 0 },
];

export function Messages() {
  return (
    <div className="h-full w-full overflow-y-auto bg-neutral-950 text-white">
      <h2 className="px-5 pt-5 text-2xl font-bold">Mensagens</h2>
      <div className="mt-4">
        {chats.map((c, i) => (
          <div
            key={i}
            className="flex items-center gap-3 border-b border-white/5 px-5 py-3 transition-colors active:bg-white/5"
          >
            <div
              className="flex h-12 w-12 items-center justify-center rounded-full text-lg font-semibold"
              style={{ background: "var(--gradient-wallpaper)" }}
            >
              {c.name[0]}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <div className="truncate font-medium">{c.name}</div>
                <div className="text-[10px] text-white/50">{c.time}</div>
              </div>
              <div className="truncate text-xs text-white/60">{c.msg}</div>
            </div>
            {c.unread > 0 && (
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--samsung-blue)] text-[10px] font-bold">
                {c.unread}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}