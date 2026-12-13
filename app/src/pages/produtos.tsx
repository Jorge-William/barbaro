import { Plus, ScanBarcode } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { produtos } from "@/data/fake"
import { formatBRL } from "@/lib/utils"

export function ProdutosPage() {
  return (
    <div>
      <PageHeader
        title="Produtos"
        description="Catálogo com fotos reais — mesmos itens disponíveis no PDV."
        actions={<Button><Plus /> Novo produto</Button>}
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {produtos.map((p) => {
          const baixo = p.estoque < p.minimo
          return (
            <Card key={p.id} className="card-interactive overflow-hidden">
              <div className="flex aspect-square items-center justify-center bg-white p-4">
                <img src={p.imagem} alt={p.nome} className="max-h-full max-w-full object-contain" />
              </div>
              <CardContent className="p-3">
                <p className="line-clamp-2 text-sm font-medium">{p.nome}</p>
                <p className="mt-1 font-bold text-brand">{formatBRL(p.precoCentavos)}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  <Badge variant="outline" className="text-[10px]">{p.categoria}</Badge>
                  {p.comissionavel && <Badge className="bg-brand text-[10px] text-brand-foreground">comissão</Badge>}
                  {baixo && <Badge variant="destructive" className="text-[10px]">repor</Badge>}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead>Código de barras</TableHead>
                <TableHead>Preço</TableHead>
                <TableHead>Comissão</TableHead>
                <TableHead>Estoque</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {produtos.map((p) => {
                const baixo = p.estoque < p.minimo
                return (
                  <TableRow key={p.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img src={p.imagem} alt="" className="size-10 rounded-md bg-white object-contain p-0.5" />
                        <span className="font-medium">{p.nome}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <ScanBarcode className="size-3.5" /> {p.codigoBarras}
                      </span>
                    </TableCell>
                    <TableCell>{formatBRL(p.precoCentavos)}</TableCell>
                    <TableCell>
                      <Badge variant={p.comissionavel ? "success" : "outline"}>
                        {p.comissionavel ? "sim" : "não"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={baixo ? "destructive" : "success"}>
                        {p.estoque} un{baixo ? " · repor" : ""}
                      </Badge>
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
