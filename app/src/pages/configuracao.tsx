import { Settings2, Shield, Bell, Clock } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { modosOperacao, marcosFila } from "@/data/fake"
import { useApp } from "@/store"
import { cn } from "@/lib/utils"

export function ConfiguracaoPage() {
  const { modoOperacao, setModoOperacao } = useApp()

  return (
    <div>
      <PageHeader
        title="Configuração"
        description="Modo de operação, fechamento de caixa e marcos de notificação — decisões centralizadas por unidade."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Settings2 className="size-4 text-brand" /> Modo de operação
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {modosOperacao.map((m) => (
              <button
                key={m.id}
                onClick={() => setModoOperacao(m.id)}
                className={cn(
                  "w-full cursor-pointer rounded-lg border p-4 text-left transition-all duration-200",
                  modoOperacao === m.id
                    ? "border-brand bg-accent/30 ring-1 ring-brand/30"
                    : "hover:border-brand/30 hover:bg-muted/30"
                )}
              >
                <p className="font-medium">{m.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{m.descricao}</p>
                {modoOperacao === m.id && (
                  <Badge className="mt-2 bg-brand text-brand-foreground">Ativo nesta unidade</Badge>
                )}
              </button>
            ))}
            <p className="text-xs text-muted-foreground">
              O fechamento de caixa e quem abre/fecha comandas seguem este modo (decisão F4).
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Bell className="size-4 text-brand" /> Marcos da fila
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {marcosFila.map((m) => (
              <div key={m.id} className="flex items-center justify-between rounded-lg border p-3">
                <span className="text-sm">{m.label}</span>
                <Badge variant={m.ativo ? "success" : "outline"}>{m.ativo ? "ativo" : "off"}</Badge>
              </div>
            ))}
            <p className="pt-2 text-xs text-muted-foreground">
              Notificações de início/fim de atendimento mantêm o tempo em tempo real consistente.
            </p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="size-4" /> Outras configurações
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border p-4">
              <Clock className="mb-2 size-4 text-brand" />
              <p className="font-medium">Fechamento de caixa</p>
              <p className="mt-1 text-xs text-muted-foreground">Diário · depende do modo de operação</p>
            </div>
            <div className="rounded-lg border p-4">
              <Shield className="mb-2 size-4 text-brand" />
              <p className="font-medium">MFA do Dono</p>
              <p className="mt-1 text-xs text-muted-foreground">TOTP obrigatório · demais: revalidação por e-mail</p>
            </div>
            <div className="rounded-lg border p-4">
              <Bell className="mb-2 size-4 text-brand" />
              <p className="font-medium">Push PWA</p>
              <p className="mt-1 text-xs text-muted-foreground">Alertas de estoque baixo e fila</p>
              <Button variant="outline" size="sm" className="mt-3">Ativar</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
