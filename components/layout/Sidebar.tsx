import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Youtube,
  Lightbulb,
  CalendarRange,
  PlaySquare,
  Search,
  Settings
} from "lucide-react";
import { cn } from "@/lib/utils/cn";

const itensNavegacao = [
  {
    rotulo: "Dashboard",
    href: "/dashboard",
    icone: LayoutDashboard
  },
  {
    rotulo: "Canais",
    href: "/canais",
    icone: Youtube
  },
  {
    rotulo: "Ideias de Vídeo",
    href: "/ideias",
    icone: Lightbulb
  },
  {
    rotulo: "Planejamento",
    href: "/planejamento",
    icone: CalendarRange
  },
  {
    rotulo: "Vídeos Publicados",
    href: "/publicados",
    icone: PlaySquare
  },
  {
    rotulo: "Assistente de SEO",
    href: "/seo",
    icone: Search
  },
  {
    rotulo: "Configurações",
    href: "/configuracoes",
    icone: Settings
  }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-borda bg-slate-950/60 backdrop-blur-md">
      <div className="flex items-center gap-2 border-b border-borda px-5 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primario/10 text-primario">
          <Youtube className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-tight">
            YouTube Creator Tool
          </span>
          <span className="text-xs text-slate-400">
            Painel do criador de conteúdo
          </span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-3">
        {itensNavegacao.map((item) => {
          const Icone = item.icone;
          const ativo =
            pathname === item.href || pathname?.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                "text-slate-300 hover:bg-slate-800/80 hover:text-slate-50",
                ativo && "bg-slate-800 text-slate-50"
              )}
            >
              <Icone className="h-4 w-4 text-slate-400 group-hover:text-slate-200" />
              <span>{item.rotulo}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-borda px-4 py-3 text-xs text-slate-500">
        <p className="font-medium text-slate-300">Sessão ativa</p>
        <p>rafael@exemplo.com</p>
      </div>
    </aside>
  );
}

