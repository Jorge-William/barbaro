import * as React from "react"
import {
  Plus,
  Minus,
  ScanBarcode,
  Lock,
  X,
  Radio,
  UserCheck,
  Search,
  Scissors,
  Package,
  UserPlus,
  CreditCard,
  Banknote,
  Smartphone,
  Check,
} from "lucide-react"

import { PageHeader } from "@/components/page-header"
import { ModoOperacaoBadge } from "@/components/modo-operacao-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Modal } from "@/components/ui/modal"
import {
  comandas as comandasSeed,
  servicos,
  produtos,
  barbeiros,
  clientes,
  CLIENTE_AVULSO_ID,
} from "@/data/fake"
import type { Comanda, FormaPagamento, Produto, Servico } from "@/data/fake"
import { cn, formatBRL } from "@/lib/utils"
import { useApp } from "@/store"

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning"> = {
  aberta: "warning",
  em_atendimento: "default",
  fechada: "success",
  cancelada: "secondary",
}

const statusLabel: Record<string, string> = {
  aberta: "stand-by",
  em_atendimento: "em atendimento",
  fechada: "fechada",
  cancelada: "cancelada",
}

const PAGAMENTOS: { id: FormaPagamento; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "dinheiro", label: "Dinheiro", icon: Banknote },
  { id: "pix", label: "PIX", icon: Smartphone },
  { id: "cartao_credito", label: "Crédito", icon: CreditCard },
  { id: "cartao_debito", label: "Débito", icon: CreditCard },
]

function comandaTotal(c: Comanda) {
  return c.itens.reduce((s, i) => s + i.precoCentavos * i.qtd, 0)
}

function nowTime() {
  return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
}

export function PdvPage() {
  const { modoOperacao } = useApp()
  const [comandas, setComandas] = React.useState<Comanda[]>(comandasSeed)
  const [selId, setSelId] = React.useState(comandasSeed[0].id)
  const [busca, setBusca] = React.useState("")
  const [filtroStatus, setFiltroStatus] = React.useState<"ativas" | "todas">("ativas")
  const [toast, setToast] = React.useState<string | null>(null)
  const [novaComandaOpen, setNovaComandaOpen] = React.useState(false)
  const [scanOpen, setScanOpen] = React.useState(false)
  const [fecharOpen, setFecharOpen] = React.useState(false)
  const [barcodeInput, setBarcodeInput] = React.useState("")
  const [barbeiroServico, setBarbeiroServico] = React.useState("b2")
  const [pagamento, setPagamento] = React.useState<FormaPagamento>("pix")

  const sel = comandas.find((c) => c.id === selId)!
  const total = comandaTotal(sel)
  const barbeiroNome = (id?: string) => barbeiros.find((b) => b.id === id)?.nome ?? "—"
  const operador = modoOperacao === "recepcao" ? "Recepcionista" : "Barbeiro"
  const responsavelId = modoOperacao === "recepcao" ? "b5" : barbeiroServico
  const fechada = sel.status === "fechada" || sel.status === "cancelada"

  const comandasVisiveis = comandas.filter((c) =>
    filtroStatus === "ativas" ? c.status !== "fechada" && c.status !== "cancelada" : true
  )

  const produtosFiltrados = produtos.filter((p) =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    p.codigoBarras.includes(busca)
  )

  const servicosFiltrados = servicos.filter((s) =>
    s.nome.toLowerCase().includes(busca.toLowerCase())
  )

  function notify(msg: string) {
    setToast(msg)
    window.setTimeout(() => setToast(null), 2200)
  }

  function updateComanda(updater: (c: Comanda) => Comanda) {
    setComandas((prev) => prev.map((c) => (c.id === selId ? updater(c) : c)))
  }

  function addProduto(p: Produto) {
    if (fechada) return notify("Comanda já fechada")
    if (p.estoque <= 0) return notify("Sem estoque")
    updateComanda((c) => {
      const existente = c.itens.find((i) => i.refId === p.id && i.tipo === "produto")
      const itens = existente
        ? c.itens.map((i) => (i.id === existente.id ? { ...i, qtd: i.qtd + 1 } : i))
        : [
            ...c.itens,
            {
              id: crypto.randomUUID(),
              tipo: "produto" as const,
              refId: p.id,
              nome: p.nome,
              precoCentavos: p.precoCentavos,
              qtd: 1,
            },
          ]
      return { ...c, status: c.status === "aberta" ? "em_atendimento" : c.status, itens }
    })
    notify(`${p.nome} adicionado`)
  }

  function addServico(s: Servico) {
    if (fechada) return notify("Comanda já fechada")
    updateComanda((c) => ({
      ...c,
      status: c.status === "aberta" ? "em_atendimento" : c.status,
      itens: [
        ...c.itens,
        {
          id: crypto.randomUUID(),
          tipo: "servico",
          refId: s.id,
          nome: s.nome,
          precoCentavos: s.precoCentavos,
          qtd: 1,
          barbeiroExecutorId: barbeiroServico,
        },
      ],
    }))
    notify(`${s.nome} · ${barbeiroNome(barbeiroServico)}`)
  }

  function changeQty(itemId: string, delta: number) {
    updateComanda((c) => ({
      ...c,
      itens: c.itens
        .map((i) => (i.id === itemId ? { ...i, qtd: i.qtd + delta } : i))
        .filter((i) => i.qtd > 0),
    }))
  }

  function removeItem(itemId: string) {
    updateComanda((c) => ({ ...c, itens: c.itens.filter((i) => i.id !== itemId) }))
  }

  function novaComanda(clienteId: string) {
    const cliente = clientes.find((c) => c.id === clienteId)!
    const numero = Math.max(...comandas.map((c) => c.numero)) + 1
    const nova: Comanda = {
      id: crypto.randomUUID(),
      numero,
      clienteId: cliente.id,
      clienteNome: cliente.nome,
      tipoCliente: cliente.tipo,
      responsavelId,
      status: "aberta",
      abertaEm: nowTime(),
      tempoRealCliente: cliente.tipo === "cadastrado",
      itens: [],
    }
    setComandas((prev) => [nova, ...prev])
    setSelId(nova.id)
    setNovaComandaOpen(false)
    notify(`Comanda #${numero} aberta`)
  }

  function scanBarcode() {
    const p = produtos.find((x) => x.codigoBarras === barcodeInput.trim())
    if (p) {
      addProduto(p)
      setScanOpen(false)
      setBarcodeInput("")
    } else {
      notify("Código não encontrado")
    }
  }

  function fecharComanda() {
    updateComanda((c) => ({ ...c, status: "fechada", formaPagamento: pagamento }))
    setFecharOpen(false)
    notify(`Comanda #${sel.numero} fechada · ${PAGAMENTOS.find((p) => p.id === pagamento)?.label}`)
  }

  const totalServicos = sel.itens.filter((i) => i.tipo === "servico").reduce((s, i) => s + i.precoCentavos * i.qtd, 0)
  const totalProdutos = sel.itens.filter((i) => i.tipo === "produto").reduce((s, i) => s + i.precoCentavos * i.qtd, 0)

  return (
    <div className="relative">
      <PageHeader
        title="PDV / Comandas"
        description="Toque no produto ou serviço para adicionar à comanda ativa. Escaneie código de barras ou busque pelo nome."
        actions={
          <>
            <ModoOperacaoBadge />
            <Button variant="outline" onClick={() => setScanOpen(true)}><ScanBarcode /> Escanear</Button>
            <Button onClick={() => setNovaComandaOpen(true)}><Plus /> Nova comanda</Button>
          </>
        }
      />

      <div className="grid gap-4 xl:grid-cols-12">
        {/* Coluna 1 — fila de comandas */}
        <div className="space-y-3 xl:col-span-3">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={filtroStatus === "ativas" ? "default" : "outline"}
              className="flex-1"
              onClick={() => setFiltroStatus("ativas")}
            >
              Ativas ({comandas.filter((c) => c.status !== "fechada").length})
            </Button>
            <Button
              size="sm"
              variant={filtroStatus === "todas" ? "default" : "outline"}
              className="flex-1"
              onClick={() => setFiltroStatus("todas")}
            >
              Todas
            </Button>
          </div>
          <div className="max-h-[calc(100vh-14rem)] space-y-2 overflow-y-auto pr-1">
            {comandasVisiveis.map((c) => {
              const t = comandaTotal(c)
              return (
                <button
                  key={c.id}
                  onClick={() => setSelId(c.id)}
                  className="w-full cursor-pointer text-left"
                >
                  <Card className={cn("card-interactive", c.id === selId && "border-brand ring-2 ring-brand/25")}>
                    <CardContent className="p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">#{c.numero} · {c.clienteNome}</p>
                          <p className="text-xs text-muted-foreground">
                            {c.tipoCliente === "avulso" ? "Avulso" : "Cadastrado"} · {c.abertaEm}
                          </p>
                          <p className="mt-1 text-sm font-bold text-brand">{formatBRL(t)}</p>
                        </div>
                        <Badge variant={statusVariant[c.status]} className="shrink-0 text-[10px]">
                          {statusLabel[c.status]}
                        </Badge>
                      </div>
                      {c.itens.length > 0 && (
                        <p className="mt-1 truncate text-[11px] text-muted-foreground">
                          {c.itens.length} item(ns)
                        </p>
                      )}
                    </CardContent>
                  </Card>
                </button>
              )
            })}
          </div>
        </div>

        {/* Coluna 2 — catálogo */}
        <Card className="xl:col-span-5">
          <CardHeader className="pb-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Buscar produto, serviço ou código..."
                className="pl-8"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              <span>Barbeiro p/ serviços:</span>
              <select
                className="rounded-md border bg-background px-2 py-1 text-xs"
                value={barbeiroServico}
                onChange={(e) => setBarbeiroServico(e.target.value)}
              >
                {barbeiros.filter((b) => b.papel === "Barbeiro").map((b) => (
                  <option key={b.id} value={b.id}>{b.nome}</option>
                ))}
              </select>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="produtos">
              <TabsList className="mb-4 w-full">
                <TabsTrigger value="produtos" className="flex-1 gap-1"><Package className="size-3.5" /> Produtos</TabsTrigger>
                <TabsTrigger value="servicos" className="flex-1 gap-1"><Scissors className="size-3.5" /> Serviços</TabsTrigger>
              </TabsList>

              <TabsContent value="produtos">
                <div className="grid max-h-[calc(100vh-22rem)] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3">
                  {produtosFiltrados.map((p) => {
                    const baixo = p.estoque < p.minimo
                    return (
                      <button
                        key={p.id}
                        disabled={fechada || p.estoque <= 0}
                        onClick={() => addProduto(p)}
                        className="group cursor-pointer rounded-xl border bg-card p-2 text-left transition-all duration-200 hover:border-brand/50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <div className="relative mb-2 flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-white p-2">
                          <img src={p.imagem} alt={p.nome} className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105" />
                          {baixo && (
                            <Badge variant="destructive" className="absolute right-1 top-1 text-[9px]">repor</Badge>
                          )}
                          {p.comissionavel && (
                            <Badge className="absolute left-1 top-1 bg-brand text-[9px] text-brand-foreground">comissão</Badge>
                          )}
                        </div>
                        <p className="line-clamp-2 text-xs font-medium leading-tight">{p.nome}</p>
                        <p className="mt-1 text-sm font-bold text-brand">{formatBRL(p.precoCentavos)}</p>
                        <p className="text-[10px] text-muted-foreground">Est: {p.estoque}</p>
                      </button>
                    )
                  })}
                </div>
              </TabsContent>

              <TabsContent value="servicos">
                <div className="grid max-h-[calc(100vh-22rem)] gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                  {servicosFiltrados.map((s) => (
                    <button
                      key={s.id}
                      disabled={fechada}
                      onClick={() => addServico(s)}
                      className="group flex cursor-pointer gap-3 rounded-xl border bg-card p-3 text-left transition-all duration-200 hover:border-brand/50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <div className="size-16 shrink-0 overflow-hidden rounded-lg">
                        <img src={s.imagem ?? "/images/5.jpg"} alt={s.nome} className="size-full object-cover transition-transform duration-200 group-hover:scale-105" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium">{s.nome}</p>
                        <p className="text-xs text-muted-foreground">{s.duracaoMin} min · {barbeiroNome(barbeiroServico)}</p>
                        <p className="mt-1 font-bold text-brand">{formatBRL(s.precoCentavos)}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Coluna 3 — comanda ativa */}
        <Card className="flex flex-col xl:col-span-4">
          <CardHeader className="border-b bg-muted/20 pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-lg">#{sel.numero}</CardTitle>
              <div className="flex flex-wrap gap-1.5">
                {sel.tempoRealCliente && (
                  <Badge variant="outline" className="gap-1 border-brand/30 text-brand text-[10px]">
                    <Radio className="size-3" /> tempo real
                  </Badge>
                )}
                <Badge variant={statusVariant[sel.status]}>{statusLabel[sel.status]}</Badge>
              </div>
            </div>
            <p className="text-sm font-medium">{sel.clienteNome}</p>
            <p className="text-xs text-muted-foreground">
              {operador}: {barbeiroNome(sel.responsavelId)} · {sel.abertaEm}
            </p>
          </CardHeader>

          <CardContent className="flex flex-1 flex-col p-0">
            {sel.status === "aberta" && sel.itens.length === 0 && (
              <div className="m-3 rounded-lg border border-dashed border-brand/40 bg-accent/20 p-3 text-sm">
                <UserCheck className="mb-1 size-4 text-brand" />
                <strong>Stand-by</strong> — pergunte se o cliente tem cadastro antes de adicionar itens.
              </div>
            )}

            <div className="flex-1 space-y-1 overflow-y-auto p-3">
              {sel.itens.length === 0 && sel.status !== "aberta" && (
                <p className="py-8 text-center text-sm text-muted-foreground">Nenhum item na comanda</p>
              )}
              {sel.itens.map((i) => (
                <div key={i.id} className="flex items-center gap-2 rounded-lg border bg-card p-2.5">
                  <Badge variant="outline" className="shrink-0 text-[10px]">
                    {i.tipo === "servico" ? "S" : "P"}
                  </Badge>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{i.nome}</p>
                    {i.barbeiroExecutorId && (
                      <p className="text-[10px] text-muted-foreground">{barbeiroNome(i.barbeiroExecutorId)}</p>
                    )}
                  </div>
                  {!fechada && (
                    <div className="flex items-center gap-1">
                      <Button variant="outline" size="icon" className="size-7" onClick={() => changeQty(i.id, -1)}>
                        <Minus className="size-3" />
                      </Button>
                      <span className="w-5 text-center text-sm font-medium">{i.qtd}</span>
                      <Button variant="outline" size="icon" className="size-7" onClick={() => changeQty(i.id, 1)}>
                        <Plus className="size-3" />
                      </Button>
                    </div>
                  )}
                  {fechada && <span className="text-sm">{i.qtd}×</span>}
                  <span className="w-16 text-right text-sm font-semibold">{formatBRL(i.precoCentavos * i.qtd)}</span>
                  {!fechada && (
                    <Button variant="ghost" size="icon" className="size-7 shrink-0" onClick={() => removeItem(i.id)}>
                      <X className="size-3.5" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t bg-muted/10 p-4">
              <div className="mb-3 space-y-1 text-xs text-muted-foreground">
                <div className="flex justify-between"><span>Serviços</span><span>{formatBRL(totalServicos)}</span></div>
                <div className="flex justify-between"><span>Produtos</span><span>{formatBRL(totalProdutos)}</span></div>
              </div>
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">Total</p>
                  <p className="text-3xl font-bold tracking-tight text-brand">{formatBRL(total)}</p>
                </div>
                <Button
                  size="lg"
                  className="bg-brand text-brand-foreground hover:bg-brand/90"
                  disabled={fechada || sel.itens.length === 0}
                  onClick={() => setFecharOpen(true)}
                >
                  <Lock /> Fechar
                </Button>
              </div>
              {sel.formaPagamento && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Pago via {PAGAMENTOS.find((p) => p.id === sel.formaPagamento)?.label}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium shadow-lg">
          <Check className="size-4 text-brand" /> {toast}
        </div>
      )}

      {/* Nova comanda */}
      <Modal open={novaComandaOpen} onClose={() => setNovaComandaOpen(false)} title="Nova comanda" description="Selecione o cliente. Use Avulso para vendas sem cadastro.">
        <div className="space-y-2">
          {clientes.map((c) => (
            <button
              key={c.id}
              onClick={() => novaComanda(c.id)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:border-brand/40 hover:bg-accent/30"
            >
              <UserPlus className="size-4 text-muted-foreground" />
              <div>
                <p className="font-medium">{c.nome}</p>
                <p className="text-xs text-muted-foreground">
                  {c.tipo === "avulso" ? "Perfil Avulso (estatísticas)" : c.telefone}
                </p>
              </div>
              {c.id === CLIENTE_AVULSO_ID && <Badge variant="outline">padrão</Badge>}
            </button>
          ))}
        </div>
      </Modal>

      {/* Scanner */}
      <Modal open={scanOpen} onClose={() => setScanOpen(false)} title="Escanear código de barras" description="Use a câmera do celular ou digite o código manualmente.">
        <div className="mb-4 flex aspect-video items-center justify-center rounded-lg border border-dashed bg-muted/30 text-sm text-muted-foreground">
          <ScanBarcode className="mr-2 size-5" /> Câmera (PWA) — protótipo
        </div>
        <Input
          placeholder="Digite o código de barras..."
          value={barcodeInput}
          onChange={(e) => setBarcodeInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && scanBarcode()}
        />
        <Button className="mt-3 w-full" onClick={scanBarcode}>Buscar produto</Button>
        <p className="mt-2 text-center text-[10px] text-muted-foreground">
          Teste: 7894900011517 (Coca-Cola)
        </p>
      </Modal>

      {/* Fechar comanda */}
      <Modal open={fecharOpen} onClose={() => setFecharOpen(false)} title={`Fechar comanda #${sel.numero}`} description={`Total: ${formatBRL(total)}`}>
        <p className="mb-3 text-sm text-muted-foreground">Forma de pagamento (sem integração no protótipo):</p>
        <div className="grid grid-cols-2 gap-2">
          {PAGAMENTOS.map((p) => {
            const Icon = p.icon
            return (
              <button
                key={p.id}
                onClick={() => setPagamento(p.id)}
                className={cn(
                  "flex cursor-pointer flex-col items-center gap-1 rounded-lg border p-3 transition-colors",
                  pagamento === p.id ? "border-brand bg-accent/40 ring-1 ring-brand/30" : "hover:bg-muted/40"
                )}
              >
                <Icon className="size-5" />
                <span className="text-sm font-medium">{p.label}</span>
              </button>
            )
          })}
        </div>
        <Button className="mt-4 w-full bg-brand text-brand-foreground hover:bg-brand/90" onClick={fecharComanda}>
          <Lock /> Confirmar fechamento
        </Button>
      </Modal>
    </div>
  )
}
