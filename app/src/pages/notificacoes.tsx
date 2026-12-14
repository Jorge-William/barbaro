import * as React from "react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"

interface Regra {
  evento: string
  descricao: string
  canais: string[]
  ativo: boolean
}

const regrasIniciais: Regra[] = [
  { evento: "Comanda fechada", descricao: "Resumo enviado ao cliente", canais: ["E-mail"], ativo: true },
  { evento: "Mudança na fila", descricao: "Avisa o cliente em marcos (faltam 2 / sua vez)", canais: ["SMS", "Push"], ativo: true },
  { evento: "Agendamento confirmado", descricao: "Confirmação + lembrete 1h antes", canais: ["SMS", "E-mail"], ativo: true },
  { evento: "Estoque abaixo do mínimo", descricao: "Alerta no celular do dono", canais: ["Push"], ativo: true },
  { evento: "Aniversário do cliente", descricao: "Dispara campanha de fidelidade", canais: ["WhatsApp"], ativo: false },
]

export function NotificacoesPage() {
  const [regras, setRegras] = React.useState(regrasIniciais)
  function toggle(i: number) {
    setRegras((prev) => prev.map((r, idx) => (idx === i ? { ...r, ativo: !r.ativo } : r)))
  }
  return (
    <div>
      <PageHeader
        title="Notificações"
        description="Configure quais eventos do sistema geram notificações e por quais canais."
      />
      <Card>
        <CardHeader><CardTitle>Regras de notificação</CardTitle></CardHeader>
        <CardContent className="divide-y">
          {regras.map((r, i) => (
            <div key={r.evento} className="flex items-center gap-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="font-medium">{r.evento}</p>
                <p className="text-sm text-muted-foreground">{r.descricao}</p>
              </div>
              <div className="hidden gap-1 sm:flex">
                {r.canais.map((c) => <Badge key={c} variant="outline">{c}</Badge>)}
              </div>
              <Switch checked={r.ativo} onCheckedChange={() => toggle(i)} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
