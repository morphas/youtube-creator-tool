import { Botao } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Lightbulb, Plus } from "lucide-react";

export default function IdeiasPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
            Ideias de vídeo
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Capture, organize e priorize ideias de vídeos antes de levá-las
            para o seu calendário editorial.
          </p>
        </div>

        <Botao>
          <Plus className="h-4 w-4" />
          Nova ideia
        </Botao>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Quadro de ideias</CardTitle>
            <CardDescription>
              Em breve esta seção terá filtros por canal, status, prioridade e
              impacto estimado.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-3 py-10 text-center text-sm text-slate-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/80 text-amber-400">
              <Lightbulb className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium text-slate-100">
                Nenhuma ideia cadastrada por enquanto
              </p>
              <p className="text-xs text-slate-400">
                Use esta área como seu hub de brainstorming. Depois, envie as
                melhores ideias diretamente para o planejamento.
              </p>
            </div>
            <Botao tamanho="sm">
              <Plus className="h-4 w-4" />
              Criar primeira ideia
            </Botao>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

