import * as React from "react"
import { ShieldCheck, Smartphone, Monitor } from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

export function SegurancaPage() {
  const [mfa, setMfa] = React.useState(true)
  return (
    <div>
      <PageHeader title="Segurança" description="MFA, sessões ativas e controle de acesso granular (RBAC)." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><ShieldCheck className="size-4" /> Autenticação em duas etapas</CardTitle></CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">MFA por app autenticador (TOTP)</p>
              <p className="text-sm text-muted-foreground">Obrigatório para Dono/Gerente no plano Rede Max.</p>
            </div>
            <Switch checked={mfa} onCheckedChange={() => setMfa((v) => !v)} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Sessões ativas</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <Smartphone className="size-4 text-muted-foreground" />
              <div className="flex-1"><p className="font-medium">iPhone · App</p><p className="text-xs text-muted-foreground">Rio de Janeiro · agora</p></div>
              <Badge variant="success">atual</Badge>
            </div>
            <div className="flex items-center gap-3">
              <Monitor className="size-4 text-muted-foreground" />
              <div className="flex-1"><p className="font-medium">Chrome · Windows</p><p className="text-xs text-muted-foreground">Recepção · 2h atrás</p></div>
              <Button variant="ghost" size="sm">Encerrar</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Papéis & permissões (RBAC)</CardTitle></CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-sm">
            {["Dono", "Gerente", "Recepcionista", "Barbeiro"].map((papel) => (
              <div key={papel} className="rounded-lg border p-3">
                <p className="font-medium">{papel}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {papel === "Dono" && "Acesso total + delegação"}
                  {papel === "Gerente" && "Operação + leitura financeiro"}
                  {papel === "Recepcionista" && "PDV, fila, agenda, clientes"}
                  {papel === "Barbeiro" && "Própria agenda/fila/comissões"}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
