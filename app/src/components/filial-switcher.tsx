import { ChevronsUpDown, Plus, Scissors, Check } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { useApp } from "@/store"
import { planoLabel } from "@/lib/nav"
import { cn } from "@/lib/utils"

export function FilialSwitcher() {
  const { filiais, filialAtiva, setFilialAtiva } = useApp()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex w-full cursor-pointer items-center gap-2 rounded-lg border border-sidebar-border bg-card p-2 text-left transition-colors duration-200 hover:border-brand/40 hover:bg-sidebar-accent">
          <div className="flex size-8 items-center justify-center rounded-md bg-brand text-brand-foreground shadow-sm">
            <Scissors className="size-4" />
          </div>
          <div className="grid min-w-0 flex-1 leading-tight">
            <span className="truncate text-sm font-semibold">{filialAtiva.nome}</span>
            <span className="truncate text-xs text-muted-foreground">
              {planoLabel[filialAtiva.plano]}
            </span>
          </div>
          <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-64" align="start" sideOffset={6}>
        <DropdownMenuLabel>Filiais</DropdownMenuLabel>
        {filiais.map((f, i) => (
          <DropdownMenuItem key={f.id} onClick={() => setFilialAtiva(f)} className="cursor-pointer gap-2">
            <div className="flex size-6 items-center justify-center rounded-sm border">
              <Scissors className="size-3.5" />
            </div>
            <div className="grid min-w-0 flex-1 leading-tight">
              <span className="truncate text-sm">{f.nome}</span>
              <span className="truncate text-xs text-muted-foreground">{f.slug}</span>
            </div>
            <Check className={cn("size-4", filialAtiva.id === f.id ? "opacity-100" : "opacity-0")} />
            <DropdownMenuShortcut>⌘{i + 1}</DropdownMenuShortcut>
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer gap-2 text-muted-foreground">
          <div className="flex size-6 items-center justify-center rounded-sm border">
            <Plus className="size-3.5" />
          </div>
          Adicionar filial
          <Badge variant="outline" className="ml-auto border-brand/30 text-brand">
            Rede Max
          </Badge>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
