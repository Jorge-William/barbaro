import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { barbeiros, clientes } from "@/data/fake"
import { PORTFOLIO_ITEMS, imageUrl } from "@/lib/images"

export function PortfolioPage() {
  return (
    <div>
      <PageHeader
        title="Portfólio"
        description="Fotos reais antes/depois (máx. 8 por cliente). Consentimento via pool + notificação — fase posterior."
      />
      <div className="mb-4 flex flex-wrap gap-2">
        <Badge variant="secondary">Todos</Badge>
        {barbeiros.filter((b) => b.papel === "Barbeiro").map((b) => (
          <Badge key={b.id} variant="outline">{b.nome}</Badge>
        ))}
        {clientes.filter((c) => c.tipo === "cadastrado").slice(0, 2).map((c) => (
          <Badge key={c.id} variant="outline">{c.nome}</Badge>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PORTFOLIO_ITEMS.map((g) => (
          <Card key={g.id} className="card-interactive overflow-hidden">
            <div className="grid grid-cols-2">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={imageUrl(g.antes)}
                  alt={`Antes — ${g.servico}`}
                  className="size-full object-cover"
                  loading="lazy"
                />
                <Badge className="absolute bottom-2 left-2 bg-black/60 text-white">Antes</Badge>
              </div>
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={imageUrl(g.depois)}
                  alt={`Depois — ${g.servico}`}
                  className="size-full object-cover"
                  loading="lazy"
                />
                <Badge className="absolute bottom-2 left-2 bg-brand text-brand-foreground">Depois</Badge>
              </div>
            </div>
            <CardContent className="p-3">
              <p className="text-sm font-medium">{g.servico}</p>
              <p className="text-xs text-muted-foreground">{g.barbeiro} · {g.cliente}</p>
              <div className="mt-2 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">Enviar</Button>
                <Badge variant={g.consentido ? "success" : "warning"} className="self-center">
                  {g.consentido ? "consent. OK" : "pendente"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
