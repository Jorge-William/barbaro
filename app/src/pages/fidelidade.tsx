import { Gift, Settings, Stamp } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { clientes } from "@/data/fake"
import { cn } from "@/lib/utils"

export function FidelidadePage() {
  const cadastrados = clientes.filter((c) => c.tipo === "cadastrado")
  return (
    <div>
      <PageHeader
        title="Fidelidade"
        description="Programa por unidade · modelo de selos (carimbos) · apenas clientes cadastrados participam."
        actions={<Button variant="outline"><Settings /> Configurar selos</Button>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="bento-card border-brand/20">
          <p className="text-sm text-muted-foreground">Regra</p>
          <p className="mt-1 text-lg font-semibold">1 selo por visita</p>
        </div>
        <div className="bento-card">
          <p className="text-sm text-muted-foreground">Resgate</p>
          <p className="mt-1 text-lg font-semibold">10 selos = 1 corte grátis</p>
        </div>
        <div className="bento-card">
          <p className="text-sm text-muted-foreground">Escopo</p>
          <p className="mt-1 text-lg font-semibold">Por unidade</p>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {cadastrados.map((c) => (
          <Card key={c.id} className="card-interactive">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base">
                <span className="flex items-center gap-2"><Gift className="size-4 text-brand" /> {c.nome}</span>
                <Badge variant="secondary">{c.selos}/{c.selosMeta} selos</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-2">
                {Array.from({ length: c.selosMeta }).map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex aspect-square items-center justify-center rounded-lg border-2 border-dashed transition-colors duration-200",
                      i < c.selos
                        ? "border-brand bg-brand/15 text-brand"
                        : "border-muted-foreground/20 bg-muted/30 text-muted-foreground/30"
                    )}
                  >
                    {i < c.selos && <Stamp className="size-4" />}
                  </div>
                ))}
              </div>
              {c.selos >= c.selosMeta && (
                <Badge className="mt-3 bg-brand text-brand-foreground">Pronto para resgatar!</Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
