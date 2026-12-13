import {
  LayoutDashboard,
  Scissors,
  ListOrdered,
  CalendarDays,
  Users,
  UserCog,
  Sparkles,
  Package,
  Boxes,
  Image,
  Gift,
  Megaphone,
  Globe,
  Wallet,
  BarChart3,
  Building2,
  Bell,
  ScrollText,
  ShieldCheck,
  CreditCard,
  Settings,
  type LucideIcon,
} from "lucide-react"

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

export const navGroups: NavGroup[] = [
  {
    label: "Operação",
    items: [
      { label: "PDV / Comandas", to: "/pdv", icon: Scissors },
      { label: "Fila", to: "/fila", icon: ListOrdered },
      { label: "Agenda", to: "/agenda", icon: CalendarDays },
    ],
  },
  {
    label: "Cadastros",
    items: [
      { label: "Clientes", to: "/clientes", icon: Users },
      { label: "Equipe", to: "/staff", icon: UserCog },
      { label: "Serviços", to: "/servicos", icon: Sparkles },
      { label: "Produtos", to: "/produtos", icon: Package },
    ],
  },
  {
    label: "Estoque & Portfólio",
    items: [
      { label: "Estoque", to: "/estoque", icon: Boxes },
      { label: "Portfólio", to: "/portfolio", icon: Image },
    ],
  },
  {
    label: "Crescimento",
    items: [
      { label: "Fidelidade", to: "/fidelidade", icon: Gift },
      { label: "Marketing", to: "/marketing", icon: Megaphone },
      { label: "Vitrine", to: "/vitrine", icon: Globe },
    ],
  },
  {
    label: "Financeiro",
    items: [
      { label: "Financeiro", to: "/financeiro", icon: Wallet },
      { label: "Relatórios", to: "/relatorios", icon: BarChart3 },
    ],
  },
  {
    label: "Administração",
    items: [
      { label: "Filiais", to: "/filiais", icon: Building2 },
      { label: "Configuração", to: "/configuracao", icon: Settings },
      { label: "Notificações", to: "/notificacoes", icon: Bell },
      { label: "Auditoria", to: "/auditoria", icon: ScrollText },
      { label: "Segurança", to: "/seguranca", icon: ShieldCheck },
      { label: "Assinatura", to: "/assinatura", icon: CreditCard },
    ],
  },
]

export const dashboardItem: NavItem = {
  label: "Dashboard",
  to: "/",
  icon: LayoutDashboard,
}

export const planoLabel: Record<string, string> = {
  free: "Free",
  solo: "Solo",
  pro: "Pro",
  rede_max: "Rede Max",
}
