import * as React from "react"
import { Check, X, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { PlanoId } from "@/data/fake"

interface Plano {
  id: PlanoId
  nome: string
  precoMensal: number
  tagline: string
  destaque?: boolean
  cta: string
  features: { label: string; incluso: boolean }[]
}

const planos: Plano[] = [
  {
    id: "free",
    nome: "Free",
    precoMensal: 0,
    tagline: "Para testar e autônomos iniciantes",
    cta: "Começar grátis",
    features: [
      { label: "1 unidade · 1 profissional", incluso: true },
      { label: "Até 50 clientes", incluso: true },
      { label: "PDV / Comanda básico", incluso: true },
      { label: "Agenda + fila pública", incluso: true },
      { label: "Vitrine (marca Barbario)", incluso: true },
      { label: "Notificações por e-mail", incluso: true },
      { label: "Fidelidade", incluso: false },
      { label: "Marketing & campanhas", incluso: false },
      { label: "Relatórios avançados", incluso: false },
    ],
  },
  {
    id: "solo",
    nome: "Solo",
    precoMensal: 49,
    tagline: "Para o profissional autônomo",
    cta: "Assinar Solo",
    features: [
      { label: "1 unidade · 1 profissional", incluso: true },
      { label: "Clientes ilimitados", incluso: true },
      { label: "PDV / Comanda completo", incluso: true },
      { label: "Domínio próprio na vitrine", incluso: true },
      { label: "Fidelidade básica", incluso: true },
      { label: "Estoque básico + Portfólio", incluso: true },
      { label: "Relatórios essenciais", incluso: true },
      { label: "E-mail + 50 SMS/mês", incluso: true },
      { label: "Marketing & campanhas", incluso: false },
    ],
  },
  {
    id: "pro",
    nome: "Pro",
    precoMensal: 129,
    tagline: "Para barbearias com equipe",
    destaque: true,
    cta: "Assinar Pro",
    features: [
      { label: "1 unidade · até 8 profissionais", incluso: true },
      { label: "+R$ 19 por profissional extra", incluso: true },
      { label: "Marketing, campanhas e combos", incluso: true },
      { label: "Estoque completo + Portfólio", incluso: true },
      { label: "RBAC granular + MFA", incluso: true },
      { label: "Relatórios avançados", incluso: true },
      { label: "E-mail + 300 SMS + Push", incluso: true },
      { label: "Auditoria básica", incluso: true },
      { label: "Multi-filiais", incluso: false },
    ],
  },
  {
    id: "rede_max",
    nome: "Rede Max",
    precoMensal: 349,
    tagline: "Para franquias e redes",
    cta: "Falar com vendas",
    features: [
      { label: "2 filiais inclusas (+R$ 99/extra)", incluso: true },
      { label: "Profissionais ilimitados", incluso: true },
      { label: "Transferência de staff/estoque", incluso: true },
      { label: "Financeiro consolidado da rede", incluso: true },
      { label: "Delegação de gerência + SSO", incluso: true },
      { label: "MFA obrigatório + auditoria completa", incluso: true },
      { label: "WhatsApp (consumo à parte)", incluso: true },
      { label: "Relatórios consolidados", incluso: true },
      { label: "Suporte dedicado", incluso: true },
    ],
  },
]

function precoAnual(mensal: number) {
  return Math.round(mensal * 12 * 0.84)
}

export function PlanosPricing({ planoAtual }: { planoAtual?: PlanoId }) {
  const [anual, setAnual] = React.useState(false)

  return (
    <div>
      <div className="mb-6 flex items-center justify-center gap-3">
        <span className={cn("text-sm", !anual && "font-semibold")}>Mensal</span>
        <button
          onClick={() => setAnual((a) => !a)}
          className={cn(
            "relative h-6 w-11 rounded-full transition-colors",
            anual ? "bg-primary" : "bg-input"
          )}
        >
          <span
            className={cn(
              "absolute top-0.5 size-5 rounded-full bg-background shadow transition-transform",
              anual ? "translate-x-5" : "translate-x-0.5"
            )}
          />
        </button>
        <span className={cn("text-sm", anual && "font-semibold")}>
          Anual <Badge variant="success" className="ml-1">−16%</Badge>
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        {planos.map((p) => {
          const isAtual = planoAtual === p.id
          const preco = anual ? precoAnual(p.precoMensal) : p.precoMensal
          return (
            <div
              key={p.id}
              className={cn(
                "relative flex flex-col rounded-xl border bg-card p-6 shadow-sm transition-all duration-200",
                p.destaque && "border-brand ring-2 ring-brand/20 shadow-md",
                !p.destaque && "card-interactive"
              )}
            >
              {p.destaque && (
                <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 gap-1 bg-brand text-brand-foreground">
                  <Sparkles className="size-3" /> Mais popular
                </Badge>
              )}
              <div className="mb-4">
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold">{p.nome}</h3>
                  {isAtual && <Badge variant="secondary">Plano atual</Badge>}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              </div>
              <div className="mb-4">
                <span className="text-3xl font-bold">
                  {p.precoMensal === 0 ? "R$ 0" : `R$ ${anual ? Math.round(preco / 12) : preco}`}
                </span>
                <span className="text-sm text-muted-foreground">/mês</span>
                {anual && p.precoMensal > 0 && (
                  <p className="text-xs text-muted-foreground">
                    R$ {preco}/ano cobrado anualmente
                  </p>
                )}
              </div>
              <Button
                variant={p.destaque ? "default" : "outline"}
                className={cn("mb-5 w-full", p.destaque && "bg-brand text-brand-foreground hover:bg-brand/90")}
                disabled={isAtual}
              >
                {isAtual ? "Plano ativo" : p.cta}
              </Button>
              <ul className="space-y-2 text-sm">
                {p.features.map((f) => (
                  <li
                    key={f.label}
                    className={cn(
                      "flex items-start gap-2",
                      !f.incluso && "text-muted-foreground/60"
                    )}
                  >
                    {f.incluso ? (
                      <Check className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                    ) : (
                      <X className="mt-0.5 size-4 shrink-0" />
                    )}
                    <span>{f.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
      <p className="mt-6 text-center text-xs text-muted-foreground">
        Add-ons: profissional extra R$ 19 · filial extra R$ 99 · SMS R$ 0,12/un · WhatsApp por conversa.
        Anual com ~2 meses grátis. Valores de referência para o mercado BR (benchmark Booksy/Trinks).
      </p>
    </div>
  )
}
