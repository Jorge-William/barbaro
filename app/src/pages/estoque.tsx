import { ArrowLeftRight, PackagePlus, AlertTriangle } from "lucide-react"

import { PageHeader, StatCard } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { produtos } from "@/data/fake"
import { formatBRL } from "@/lib/utils"

export function EstoquePage() {
  const baixos = produtos.filter((p) => p.estoque < p.minimo)
  const valorEstoque = produtos.reduce((s, p) => s + p.custoCentavos * p.estoque, 0)

  return (
    <div>
      <PageHeader
        title="Estoque"
        description="Saldos, reabastecimento e transferências entre filiais."
        actions={
          <>
            <Button variant="outline"><ArrowLeftRight /> Transferir</Button>
            <Button><PackagePlus /> Nova compra</Button>
          </>
        }
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Valor em estoque (custo)" value={formatBRL(valorEstoque)} icon={PackagePlus} />
        <StatCard label="Itens abaixo do mínimo" value={String(baixos.length)} hint="repor com urgência" icon={AlertTriangle} />
        <StatCard label="SKUs ativos" value={String(produtos.length)} />
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead>Saldo</TableHead>
                <TableHead>Mínimo</TableHead>
                <TableHead>Custo unit.</TableHead>
                <TableHead>Situação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {produtos.map((p) => {
                const baixo = p.estoque < p.minimo
                return (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.nome}</TableCell>
                    <TableCell>{p.estoque}</TableCell>
                    <TableCell>{p.minimo}</TableCell>
                    <TableCell>{formatBRL(p.custoCentavos)}</TableCell>
                    <TableCell>
                      <Badge variant={baixo ? "destructive" : "success"}>{baixo ? "repor" : "ok"}</Badge>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
