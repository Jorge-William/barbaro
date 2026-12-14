import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PlanosPricing } from "@/components/planos-pricing"
import { faturasAssinatura } from "@/data/fake"
import { planoLabel } from "@/lib/nav"
import { formatBRL } from "@/lib/utils"
import { useApp } from "@/store"

export function AssinaturaPage() {
  const { filialAtiva } = useApp()
  return (
    <div>
      <PageHeader
        title="Assinatura"
        description="Plano da aplicação Barbario, faturas e histórico de pagamentos."
      />

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Plano atual
            <Badge>{planoLabel[filialAtiva.plano]}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3 text-sm">
          <div>
            <p className="text-xs text-muted-foreground">Próxima cobrança</p>
            <p className="font-medium">05/07/2026 · {formatBRL(12900)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Forma de pagamento</p>
            <p className="font-medium">Cartão final 4242</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Status</p>
            <Badge variant="success">Em dia</Badge>
          </div>
        </CardContent>
      </Card>

      <h3 className="mb-4 text-lg font-semibold">Planos disponíveis</h3>
      <PlanosPricing planoAtual={filialAtiva.plano} />

      <Card className="mt-8">
        <CardHeader><CardTitle>Histórico de pagamentos</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Competência</TableHead>
                <TableHead>Vencimento</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {faturasAssinatura.map((f) => (
                <TableRow key={f.id}>
                  <TableCell className="font-medium">{f.competencia}</TableCell>
                  <TableCell>{f.vencimento}</TableCell>
                  <TableCell>{formatBRL(f.valorCentavos)}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={f.status === "paga" ? "success" : "warning"}>{f.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
