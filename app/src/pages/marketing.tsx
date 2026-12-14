import { Plus, Megaphone, Mail, MessageSquare, Send } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { campanhas } from "@/data/fake"

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning"> = {
  ativa: "success",
  rascunho: "secondary",
  encerrada: "outline" as never,
}

const canalIcon: Record<string, typeof Mail> = {
  "E-mail": Mail,
  SMS: MessageSquare,
  WhatsApp: Send,
}

export function MarketingPage() {
  return (
    <div>
      <PageHeader
        title="Marketing"
        description="Campanhas por gatilho (aniversário, datas comemorativas, inatividade) via e-mail, SMS e WhatsApp."
        actions={<Button><Plus /> Nova campanha</Button>}
      />
      <div className="grid gap-4 lg:grid-cols-3">
        {campanhas.map((c) => (
          <Card key={c.id}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-base">
                <span className="flex items-center gap-2"><Megaphone className="size-4" /> {c.nome}</span>
                <Badge variant={statusVariant[c.status]}>{c.status}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-muted-foreground">Gatilho: <span className="font-medium text-foreground">{c.gatilho}</span></p>
              <div className="flex gap-2">
                {c.canais.map((canal) => {
                  const Icon = canalIcon[canal] ?? Mail
                  return <Badge key={canal} variant="outline" className="gap-1"><Icon className="size-3" /> {canal}</Badge>
                })}
              </div>
              <p className="text-muted-foreground">Alcance: <span className="font-medium text-foreground">{c.alcance} clientes</span></p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
