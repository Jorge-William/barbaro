import { Wallet, Scissors, ListOrdered, TrendingUp, Clock, Stamp } from "lucide-react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { PageHeader, StatCard } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { comandas, filas, faturamentoMensal } from "@/data/fake"
import { formatBRL, initials } from "@/lib/utils"
import { GALLERY_IMAGES, imageUrl } from "@/lib/images"
import { useApp } from "@/store"

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning"> = {
  aberta: "warning",
  em_atendimento: "default",
  fechada: "success",
  cancelada: "secondary",
}

export function DashboardPage() {
  const { filialAtiva } = useApp()
  const naFila = filas.reduce((acc, f) => acc + f.itens.filter((i) => i.estado === "aguardando").length, 0)
  const emAtendimento = filas.reduce((acc, f) => acc + f.itens.filter((i) => i.estado === "em_atendimento").length, 0)

  return (
    <div>
      <PageHeader
        title="Visão geral"
        description={`${filialAtiva.nome} · Fidelidade por unidade · Tempo de fila em tempo real`}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Faturamento (hoje)" value={formatBRL(412000)} hint="+12% vs ontem" icon={Wallet} accent />
        <StatCard label="Em atendimento" value={String(emAtendimento)} hint="comandas ativas" icon={Scissors} />
        <StatCard label="Aguardando na fila" value={String(naFila)} hint="tempo real · marcos ativos" icon={ListOrdered} />
        <StatCard label="Ticket médio" value={formatBRL(6850)} hint="+4% no mês" icon={TrendingUp} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-12">
        <Card className="card-interactive lg:col-span-8">
          <CardHeader>
            <CardTitle className="text-base">Faturamento x Comissões</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={faturamentoMensal} margin={{ left: -10, right: 10 }}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ca8a04" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#ca8a04" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="mes" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="receita" stroke="#ca8a04" fill="url(#g1)" strokeWidth={2} />
                <Area type="monotone" dataKey="comissao" stroke="#1c1917" fillOpacity={0} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:col-span-4">
          <div className="bento-card border-brand/20 bg-gradient-to-br from-card to-accent/30">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Clock className="size-4 text-brand" /> Fila em tempo real
            </div>
            <p className="mt-2 text-3xl font-bold">~28 min</p>
            <p className="mt-1 text-xs text-muted-foreground">média atual · recalculada a cada atendimento</p>
          </div>
          <div className="bento-card">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Stamp className="size-4" /> Selos resgatados (mês)
            </div>
            <p className="mt-2 text-3xl font-bold">14</p>
            <p className="mt-1 text-xs text-muted-foreground">programa por unidade</p>
          </div>
        </div>

        <Card className="lg:col-span-12">
          <CardHeader>
            <CardTitle className="text-base">Destaques do portfólio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
              {GALLERY_IMAGES.slice(0, 6).map((n) => (
                <div key={n} className="aspect-square overflow-hidden rounded-lg">
                  <img
                    src={imageUrl(n)}
                    alt="Trabalho recente"
                    className="size-full object-cover transition-transform duration-200 hover:scale-105"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-12">
          <CardHeader>
            <CardTitle className="text-base">Comandas recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {comandas.map((c) => {
                const total = c.itens.reduce((s, i) => s + i.precoCentavos * i.qtd, 0)
                return (
                  <div key={c.id} className="card-interactive flex items-center gap-3 rounded-lg border p-3">
                    <Avatar>
                      <AvatarFallback className="bg-stone-200 text-stone-800">{initials(c.clienteNome)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">#{c.numero} · {c.clienteNome}</p>
                      <p className="text-xs text-muted-foreground">
                        {c.tipoCliente === "avulso" ? "Perfil Avulso" : "Cadastrado"} · {formatBRL(total)}
                      </p>
                    </div>
                    <Badge variant={statusVariant[c.status]}>{c.status.replace("_", " ")}</Badge>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
