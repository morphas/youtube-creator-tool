import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { PlaySquare } from "lucide-react";

export default function PublicadosPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
          Vídeos publicados
        </h1>
        <p className="text-sm text-slate-400">
          Acompanhe o desempenho dos vídeos que já foram para o ar e identifique
          rapidamente o que está funcionando melhor.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Histórico de vídeos</CardTitle>
            <CardDescription>
              Em breve você verá métricas como visualizações, retenção,
              inscritos gerados e CTR por vídeo.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-3 py-10 text-center text-sm text-slate-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/80 text-emerald-400">
              <PlaySquare className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium text-slate-100">
                Nenhum vídeo registrado ainda
              </p>
              <p className="text-xs text-slate-400">
                Assim que você começar a registrar vídeos publicados, poderá
                comparar a performance por canal, playlist e formato.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

