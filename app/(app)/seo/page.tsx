import { Botao } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Search } from "lucide-react";

export default function SeoPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
            Assistente de SEO
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Otimize títulos, descrições e tags para aumentar a descoberta dos
            seus vídeos no YouTube.
          </p>
        </div>

        <Botao>
          <Search className="h-4 w-4" />
          Nova análise de SEO
        </Botao>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>Histórico de análises</CardTitle>
            <CardDescription>
              Em breve você poderá ver as últimas sugestões de SEO e aplicar nos
              vídeos correspondentes.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-400">
            Aqui ficará o histórico das otimizações sugeridas para cada vídeo,
            incluindo pontuação de qualidade, palavras-chave recomendadas e
            comparativo com o conteúdo atual.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

