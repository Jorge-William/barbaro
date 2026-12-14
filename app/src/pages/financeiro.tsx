import { Wallet, TrendingUp, Percent, Receipt } from "lucide-react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { PageHeader, StatCard } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { faturamentoMensal, desempenhoStaff } from "@/data/fake"
import { formatBRL } from "@/lib/utils"

export function FinanceiroPage() {
  return (
    <div>
      <PageHeader title="Financeiro" description="Receita, comissões e indicadores da unidade." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Receita (mês)" value={formatBRL(4120000)} hint="+6% vs mês anterior" icon={Wallet} />
        <StatCard label="Comissões" value={formatBRL(1680000)} hint="40,8% da receita" icon={Percent} />
        <StatCard label="Lucro produtos" value={formatBRL(284000)} hint="margem 52%" icon={TrendingUp} />
        <StatCard label="Lançamentos" value="312" hint="no mês" icon={Receipt} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Receita x Comissão</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={faturamentoMensal} margin={{ left: -10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="mes" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip />
                <Bar dataKey="receita" fill="var(--chart-1)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="comissao" fill="var(--chart-2)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Comissões por barbeiro</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Barbeiro</TableHead>
                  <TableHead>Atend.</TableHead>
                  <TableHead>Ticket</TableHead>
                  <TableHead className="text-right">Comissão</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {desempenhoStaff.map((d) => (
                  <TableRow key={d.nome}>
                    <TableCell className="font-medium">{d.nome}</TableCell>
                    <TableCell>{d.atendimentos}</TableCell>
                    <TableCell>{formatBRL(d.ticket)}</TableCell>
                    <TableCell className="text-right font-semibold">{formatBRL(d.comissao)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
