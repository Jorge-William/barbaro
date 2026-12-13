import { Plus } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { barbeiros } from "@/data/fake"
import { cn, initials } from "@/lib/utils"

export function StaffPage() {
  return (
    <div>
      <PageHeader
        title="Equipe"
        description="Barbeiros e papéis. Comissão por profissional; gerência pode ser delegada."
        actions={<Button><Plus /> Adicionar membro</Button>}
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Membro</TableHead>
                <TableHead>Papel</TableHead>
                <TableHead>Comissão</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {barbeiros.map((b) => (
                <TableRow key={b.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar><AvatarFallback className={cn("text-white", b.avatarColor)}>{initials(b.nome)}</AvatarFallback></Avatar>
                      <span className="font-medium">{b.nome}</span>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant="secondary">{b.papel}</Badge></TableCell>
                  <TableCell>{b.comissao > 0 ? `${b.comissao}%` : "—"}</TableCell>
                  <TableCell>
                    <Badge variant={b.ativo ? "success" : "outline"}>{b.ativo ? "ativo" : "inativo"}</Badge>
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
