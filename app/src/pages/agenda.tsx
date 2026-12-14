import * as React from "react"
import { Plus, CalendarDays, Play, UserX } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { agendamentos as agendamentosSeed } from "@/data/fake"
import type { Agendamento } from "@/data/fake"

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning"> = {
  confirmado: "success",
  pendente: "warning",
  cancelado: "secondary",
  pronto_iniciar: "default",
}

const statusLabel: Record<string, string> = {
  confirmado: "confirmado",
  pendente: "pendente",
  cancelado: "cancelado",
  pronto_iniciar: "está na hora",
}

export function AgendaPage() {
  const [agendamentos, setAgendamentos] = React.useState(agendamentosSeed)
  const [modal, setModal] = React.useState<Agendamento | null>(null)

  function iniciarAtendimento() {
    if (!modal) return
    setAgendamentos((prev) =>
      prev.map((a) => (a.id === modal.id ? { ...a, status: "confirmado" as const } : a))
    )
    setModal(null)
  }

  return (
    <div>
      <PageHeader
        title="Agenda"
        description="No início do atendimento o barbeiro confirma presença. A comanda nasce aqui e sincroniza com a fila."
        actions={<Button><Plus /> Novo agendamento</Button>}
      />

      <div className="grid gap-3">
        {agendamentos.map((a) => (
          <Card key={a.id} className="card-interactive">
            <CardContent className="flex flex-wrap items-center gap-4 p-4">
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-brand">
                <CalendarDays className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium">{a.clienteNome} · {a.servico}</p>
                <p className="text-sm text-muted-foreground">{a.barbeiroNome} · {a.inicio}</p>
              </div>
              <Badge
                variant={statusVariant[a.status]}
                className={a.status === "pronto_iniciar" ? "bg-brand text-brand-foreground" : ""}
              >
                {statusLabel[a.status]}
              </Badge>
              {a.status === "pronto_iniciar" && (
                <Button size="sm" onClick={() => setModal(a)}>
                  <Play /> Iniciar atendimento
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal
        open={!!modal}
        onClose={() => setModal(null)}
        title="Está na hora!"
        description={modal ? `${modal.clienteNome} · ${modal.servico} com ${modal.barbeiroNome}` : undefined}
      >
        <p className="mb-4 text-sm text-muted-foreground">
          Ao confirmar, uma comanda é aberta e o cliente entra na fila do barbeiro na posição calculada.
        </p>
        <div className="flex gap-2">
          <Button className="flex-1 bg-brand text-brand-foreground hover:bg-brand/90" onClick={iniciarAtendimento}>
            <Play /> Sim, atender
          </Button>
          <Button variant="outline" className="flex-1" onClick={() => setModal(null)}>
            <UserX /> Cliente ainda não chegou
          </Button>
        </div>
      </Modal>
    </div>
  )
}
