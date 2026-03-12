import { Botao } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Plus, Youtube } from "lucide-react";

export default function CanaisPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
            Canais
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Centralize informações dos seus canais do YouTube e acompanhe o
            desempenho de cada um.
          </p>
        </div>

        <Botao>
          <Plus className="h-4 w-4" />
          Conectar novo canal
        </Botao>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Seus canais</CardTitle>
            <CardDescription>
              Em breve você poderá cadastrar e conectar seus canais reais do
              YouTube.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-3 py-10 text-center text-sm text-slate-400">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900/80 text-primario">
              <Youtube className="h-6 w-6" />
            </div>
            <div>
              <p className="font-medium text-slate-100">
                Nenhum canal cadastrado ainda
              </p>
              <p className="text-xs text-slate-400">
                Comece conectando seu primeiro canal para visualizar métricas,
                organizar ideias e planejar conteúdos.
              </p>
            </div>
            <Botao tamanho="sm">
              <Plus className="h-4 w-4" />
              Adicionar canal manualmente
            </Botao>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

