import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { CalendarRange } from "lucide-react";

export default function PlanejamentoPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
          Planejamento de conteúdo
        </h1>
        <p className="text-sm text-slate-400">
          Visualize seu calendário editorial, organize etapas de produção e
          mantenha uma cadência saudável de publicação.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Calendário editorial</CardTitle>
            <CardDescription>
              Em breve você poderá arrastar e soltar conteúdos entre dias,
              etapas e formatos.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-3 py-10 text-center text-sm text-slate-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/80 text-sky-400">
              <CalendarRange className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium text-slate-100">
                Seu calendário ainda está vazio
              </p>
              <p className="text-xs text-slate-400">
                Quando você começar a planejar conteúdos, verá aqui um resumo
                por dia, etapa de produção e canal.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

