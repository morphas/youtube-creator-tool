import { Search, Bell } from "lucide-react";
import { Botao } from "@/components/ui/button";

export function Topbar() {
  return (
    <header className="flex h-14 items-center justify-between border-b border-borda bg-slate-950/40 px-6 backdrop-blur-md">
      <div className="flex flex-1 items-center gap-3">
        <div className="relative hidden max-w-md flex-1 items-center md:flex">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-slate-500" />
          <input
            className="h-9 w-full rounded-lg border border-borda bg-slate-900/80 pl-9 pr-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-primario/60 focus:outline-none focus:ring-2 focus:ring-primario/30"
            placeholder="Buscar canais, ideias ou vídeos..."
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-borda bg-slate-900/80 text-slate-300 hover:bg-slate-800/80">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1 top-1 inline-flex h-2 w-2 rounded-full bg-rose-500" />
        </button>

        <Botao variant="primario" tamanho="sm">
          Novo conteúdo
        </Botao>

        <div className="hidden items-center gap-2 rounded-full border border-borda bg-slate-900/80 px-3 py-1 text-xs md:flex">
          <span className="h-6 w-6 rounded-full bg-gradient-to-br from-primario to-rose-500" />
          <div className="flex flex-col leading-tight">
            <span className="font-medium text-slate-100">Rafael</span>
            <span className="text-[10px] text-slate-400">
              Criador individual
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

