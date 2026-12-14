import * as React from "react"
import { NavLink, Outlet, useLocation } from "react-router-dom"
import { Menu, Search, Bell, Moon, Sun, Scissors } from "lucide-react"

import { navGroups, dashboardItem } from "@/lib/nav"
import { cn } from "@/lib/utils"
import { FilialSwitcher } from "@/components/filial-switcher"
import { NavUser } from "@/components/nav-user"
import { ModoOperacaoBadge } from "@/components/modo-operacao-badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useApp } from "@/store"

function NavItemLink({
  to,
  label,
  icon: Icon,
  onClick,
}: {
  to: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  onClick?: () => void
}) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          "flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors duration-200",
          isActive
            ? "bg-sidebar-primary font-medium text-sidebar-primary-foreground shadow-sm"
            : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        )
      }
    >
      <Icon className="size-4 shrink-0" />
      <span className="truncate">{label}</span>
    </NavLink>
  )
}

function allItems() {
  return [dashboardItem, ...navGroups.flatMap((g) => g.items)]
}

function useTitle() {
  const { pathname } = useLocation()
  const item = allItems().find((i) => i.to === pathname)
  return item?.label ?? "Barbario"
}

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [dark, setDark] = React.useState(false)
  const title = useTitle()
  const { filialAtiva } = useApp()

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
  }, [dark])

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="border-b border-sidebar-border p-3">
        <div className="mb-3 flex items-center gap-2 px-1">
          <div className="flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground shadow-sm">
            <Scissors className="size-4" />
          </div>
          <div>
            <p className="text-sm font-semibold leading-none">Barbario</p>
            <p className="text-[10px] text-muted-foreground">Gestão de barbearias</p>
          </div>
        </div>
        <FilialSwitcher />
      </div>
      <nav className="flex-1 space-y-5 overflow-y-auto p-3">
        <div className="space-y-1">
          <NavItemLink {...dashboardItem} onClick={() => setMobileOpen(false)} />
        </div>
        {navGroups.map((group) => (
          <div key={group.label} className="space-y-1">
            <p className="px-2.5 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {group.label}
            </p>
            {group.items.map((item) => (
              <NavItemLink key={item.to} {...item} onClick={() => setMobileOpen(false)} />
            ))}
          </div>
        ))}
      </nav>
      <div className="border-t border-sidebar-border p-3">
        <NavUser />
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="hidden w-[17rem] shrink-0 border-r border-sidebar-border bg-sidebar md:block">
        <div className="sticky top-0 h-screen">{sidebar}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-[17rem] border-r border-sidebar-border bg-sidebar shadow-xl">
            {sidebar}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur-md md:px-6">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileOpen(true)}>
            <Menu />
          </Button>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold">{title}</h1>
            <p className="hidden truncate text-[11px] text-muted-foreground sm:block">{filialAtiva.slug}</p>
          </div>
          <ModoOperacaoBadge />
          <div className="relative ml-auto hidden sm:block">
            <Search className="absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Buscar..." className="h-8 w-52 border-border/80 pl-8" />
          </div>
          <Button variant="ghost" size="icon" className="relative cursor-pointer">
            <Bell />
            <Badge className="absolute -right-0.5 -top-0.5 size-4 justify-center rounded-full bg-brand p-0 text-[10px] text-brand-foreground">3</Badge>
          </Button>
          <Button variant="ghost" size="icon" className="cursor-pointer" onClick={() => setDark((d) => !d)}>
            {dark ? <Sun /> : <Moon />}
          </Button>
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
