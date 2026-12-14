import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { auditoria } from "@/data/fake"

export function AuditoriaPage() {
  return (
    <div>
      <PageHeader
        title="Auditoria"
        description="Trilha imutável de eventos: login, agendamento, início de serviço, fechamento, delegações."
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Quando</TableHead>
                <TableHead>Ator</TableHead>
                <TableHead>Ação</TableHead>
                <TableHead>Alvo</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {auditoria.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="text-muted-foreground">{e.quando}</TableCell>
                  <TableCell className="font-medium">{e.ator}</TableCell>
                  <TableCell><Badge variant="outline">{e.acao}</Badge></TableCell>
                  <TableCell>{e.alvo}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
