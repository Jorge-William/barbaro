import { Plus, Search } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { clientes, CLIENTE_AVULSO_ID } from "@/data/fake"
import { initials } from "@/lib/utils"

export function ClientesPage() {
  return (
    <div>
      <PageHeader
        title="Clientes"
        description="Perfil Avulso pré-cadastrado para estatísticas — não converte retroativamente. Fidelidade só para cadastrados."
        actions={<Button><Plus /> Novo cliente</Button>}
      />
      <Card>
        <CardContent className="p-0">
          <div className="border-b p-3">
            <div className="relative max-w-sm">
              <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Buscar cliente..." className="pl-8" />
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Telefone</TableHead>
                <TableHead>Selos</TableHead>
                <TableHead>Última visita</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clientes.map((c) => (
                <TableRow key={c.id} className={c.id === CLIENTE_AVULSO_ID ? "bg-muted/30" : ""}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar>
                        <AvatarFallback className={c.id === CLIENTE_AVULSO_ID ? "bg-stone-300" : ""}>
                          {initials(c.nome)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium">{c.nome}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={c.tipo === "cadastrado" ? "secondary" : "outline"}>
                      {c.tipo === "avulso" ? "Perfil Avulso" : "Cadastrado"}
                    </Badge>
                  </TableCell>
                  <TableCell>{c.telefone}</TableCell>
                  <TableCell>{c.tipo === "cadastrado" ? `${c.selos}/${c.selosMeta}` : "—"}</TableCell>
                  <TableCell>{c.ultimaVisita}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
