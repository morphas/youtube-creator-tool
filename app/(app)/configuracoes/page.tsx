import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

export default function ConfiguracoesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-50">
          Configurações
        </h1>
        <p className="text-sm text-slate-400">
          Personalize preferências da sua conta, idioma, fuso horário e
          integrações importantes para o seu fluxo de criação.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Perfil do criador</CardTitle>
              <CardDescription>
                Dados básicos que serão usados em recomendações e relatórios.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-400">
              Em breve você poderá editar nome, e-mail, avatar e preferências
              gerais da conta.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Preferências da plataforma</CardTitle>
              <CardDescription>
                Ajustes como idioma, moeda, formato de datas e notificações.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-400">
              Estes controles serão úteis para adaptar relatórios e
              recomendações ao seu contexto.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

