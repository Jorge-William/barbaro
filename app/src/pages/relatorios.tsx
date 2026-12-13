import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { PageHeader } from "@/components/page-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { desempenhoStaff } from "@/data/fake"

const cores = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)"]

export function RelatoriosPage() {
  const data = desempenhoStaff.map((d) => ({ nome: d.nome.split(" ")[0], atendimentos: d.atendimentos }))
  return (
    <div>
      <PageHeader title="Relatórios" description="Faturamento, desempenho do staff e lucro de produtos." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Atendimentos por barbeiro</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data} margin={{ left: -10, right: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="nome" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip />
                <Bar dataKey="atendimentos" radius={[4, 4, 0, 0]}>
                  {data.map((_, i) => (
                    <Cell key={i} fill={cores[i % cores.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Resumo</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between border-b pb-2"><span className="text-muted-foreground">Faturamento (mês)</span><span className="font-semibold">R$ 41.200</span></div>
            <div className="flex justify-between border-b pb-2"><span className="text-muted-foreground">Ticket médio</span><span className="font-semibold">R$ 68,50</span></div>
            <div className="flex justify-between border-b pb-2"><span className="text-muted-foreground">Taxa de retorno</span><span className="font-semibold">62%</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Lucro com produtos</span><span className="font-semibold">R$ 2.840</span></div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
