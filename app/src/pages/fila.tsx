import * as React from "react"
import { Clock, GripVertical, Bell, ChevronRight, EyeOff } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { filas as filasSeed, marcosFila } from "@/data/fake"
import type { Fila } from "@/data/fake"
import { cn, initials } from "@/lib/utils"

export function FilaPage() {
  const [filas, setFilas] = React.useState<Fila[]>(filasSeed)
  const dragRef = React.useRef<{ barbeiroId: string; index: number } | null>(null)

  function onDrop(barbeiroId: string, dropIndex: number) {
    const src = dragRef.current
    if (!src || src.barbeiroId !== barbeiroId) return
    setFilas((prev) =>
      prev.map((f) => {
        if (f.barbeiroId !== barbeiroId) return f
        const itens = [...f.itens]
        const [moved] = itens.splice(src.index, 1)
        itens.splice(dropIndex, 0, moved)
        return { ...f, itens }
      })
    )
    dragRef.current = null
  }

  return (
    <div>
      <PageHeader
        title="Fila"
        description="Baralho por barbeiro · tempo em tempo real · marcos ajustáveis · só exibe quem consentiu (LGPD)."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        {marcosFila.map((m) => (
          <Badge key={m.id} variant={m.ativo ? "default" : "outline"} className={m.ativo ? "bg-brand text-brand-foreground" : ""}>
            {m.label}
          </Badge>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {filas.map((fila) => {
          const visiveis = fila.itens.filter((i) => i.consentiuFila)
          return (
            <Card key={fila.barbeiroId} className="overflow-hidden">
              <CardHeader className="border-b bg-muted/20">
                <CardTitle className="flex items-center justify-between text-base">
                  <span>{fila.barbeiroNome}</span>
                  <Badge variant="secondary" className="gap-1 font-mono">
                    <Clock className="size-3" /> ~{fila.tempoMedioMin} min
                  </Badge>
                </CardTitle>
                <div className="flex pt-2">
                  {visiveis.map((it, idx) => (
                    <div
                      key={it.id}
                      className={cn(
                        "flex size-9 items-center justify-center rounded-full border-2 border-card text-xs font-semibold text-white shadow-sm",
                        it.avatarColor,
                        idx > 0 && "-ml-3"
                      )}
                      style={{ zIndex: visiveis.length - idx }}
                      title={it.nomePublico}
                    >
                      {initials(it.nomePublico)}
                    </div>
                  ))}
                  {fila.itens.length > visiveis.length && (
                    <div className="-ml-3 flex size-9 items-center justify-center rounded-full border-2 border-dashed border-muted-foreground/40 bg-muted text-muted-foreground">
                      <EyeOff className="size-3.5" />
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-2 p-3">
                {fila.itens.map((it, idx) => (
                  <div
                    key={it.id}
                    draggable
                    onDragStart={() => (dragRef.current = { barbeiroId: fila.barbeiroId, index: idx })}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => onDrop(fila.barbeiroId, idx)}
                    className={cn(
                      "flex cursor-grab items-center gap-2 rounded-lg border bg-card p-2.5 transition-colors duration-200 active:cursor-grabbing",
                      it.estado === "em_atendimento" && "border-brand/50 bg-accent/30",
                      !it.consentiuFila && "opacity-60"
                    )}
                  >
                    <GripVertical className="size-4 shrink-0 text-muted-foreground" />
                    <div className={cn("flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white", it.avatarColor)}>
                      {initials(it.consentiuFila ? it.nomePublico : "?")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">
                        {it.consentiuFila ? it.nomePublico : "Cliente (oculto)"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {it.servico}
                        {it.agendado && " · agendado"}
                        {it.estado === "aguardando" && ` · ~${it.tempoEstimadoMin} min`}
                      </p>
                    </div>
                    {it.estado === "em_atendimento" ? (
                      <Badge className="bg-brand text-brand-foreground">atendendo</Badge>
                    ) : (
                      <span className="text-xs font-medium text-muted-foreground">#{idx + 1}</span>
                    )}
                  </div>
                ))}
                <div className="flex gap-2 pt-1">
                  <Button variant="outline" size="sm" className="flex-1"><Bell /> Notificar marco</Button>
                  <Button size="sm" className="flex-1 bg-brand text-brand-foreground hover:bg-brand/90">
                    Próximo <ChevronRight />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
