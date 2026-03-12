import { TrendingUp, Video, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Botao } from "@/components/ui/button";

const estatisticasResumo = [
  {
    rotulo: "Visualizações nos últimos 7 dias",
    valor: "24.530",
    variacao: "+18% vs semana anterior"
  },
  {
    rotulo: "Inscritos ganhos",
    valor: "+320",
    variacao: "+9% vs semana anterior"
  },
  {
    rotulo: "Vídeos publicados no mês",
    valor: "6",
    variacao: "Meta: 8 vídeos/mês"
  }
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
            Visão geral
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Acompanhe o desempenho dos seus canais, organize ideias e cuide do
            seu calendário editorial em um só lugar.
          </p>
        </div>

        <div className="flex gap-3">
          <Botao variant="sutil" tamanho="sm">
            <Users className="h-4 w-4" />
            Gerenciar canais
          </Botao>
          <Botao tamanho="sm">
            <Video className="h-4 w-4" />
            Registrar novo vídeo
          </Botao>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {estatisticasResumo.map((item) => (
          <Card key={item.rotulo}>
            <CardHeader>
              <div>
                <CardTitle>{item.rotulo}</CardTitle>
                <CardDescription>{item.variacao}</CardDescription>
              </div>
              <TrendingUp className="h-4 w-4 text-emerald-400" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold text-slate-50">
                {item.valor}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Próximos conteúdos planejados</CardTitle>
            <CardDescription>
              Resumo das próximas ideias e vídeos no seu calendário editorial.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-400">
            Em breve esta área mostrará seu calendário de conteúdos, status por
            etapa (roteiro, gravação, edição) e impacto estimado de cada
            publicação.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

