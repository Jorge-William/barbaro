import { Building2, ArrowLeftRight, Plus, Check } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { planoLabel } from "@/lib/nav"
import { useApp } from "@/store"
import { cn } from "@/lib/utils"

export function FiliaisPage() {
  const { filiais, filialAtiva, setFilialAtiva } = useApp()
  return (
    <div>
      <PageHeader
        title="Filiais"
        description="Gerencie unidades da rede e transfira staff/estoque entre elas (planos com filiais)."
        actions={<Button><Plus /> Nova filial</Button>}
      />
      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        {filiais.map((f) => (
          <Card key={f.id} className={cn(filialAtiva.id === f.id && "border-primary ring-1 ring-primary")}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base">
                <span className="flex items-center gap-2"><Building2 className="size-4" /> {f.nome}</span>
                <Badge variant="secondary">{planoLabel[f.plano]}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="text-muted-foreground">{f.bairro} · {f.marca}</p>
              <p className="font-mono text-xs text-muted-foreground">{f.slug}</p>
              <div className="flex items-center gap-2 pt-1">
                {f.isMatriz && <Badge variant="outline">Matriz</Badge>}
                <Button
                  variant={filialAtiva.id === f.id ? "secondary" : "outline"}
                  size="sm"
                  className="ml-auto"
                  onClick={() => setFilialAtiva(f)}
                >
                  {filialAtiva.id === f.id ? <><Check /> Ativa</> : "Selecionar"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><ArrowLeftRight className="size-4" /> Transferências</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex items-center justify-between rounded-lg border p-3">
            <span>Diego Martins (barbeiro) — Copacabana → Ipanema</span>
            <Badge variant="success">concluída</Badge>
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <span>24× Pomada Modeladora — Ipanema → Copacabana</span>
            <Badge variant="warning">em trânsito</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
