import { Plus, Clock } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { servicos } from "@/data/fake"
import { formatBRL } from "@/lib/utils"

export function ServicosPage() {
  return (
    <div>
      <PageHeader
        title="Serviços"
        description="Catálogo de serviços comissionáveis, combos e pacotes."
        actions={<Button><Plus /> Novo serviço</Button>}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {servicos.map((s) => (
          <Card key={s.id}>
            <CardHeader>
              <CardTitle className="text-base">{s.nome}</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-between">
              <span className="text-xl font-bold">{formatBRL(s.precoCentavos)}</span>
              <Badge variant="secondary" className="gap-1"><Clock className="size-3" /> {s.duracaoMin} min</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
