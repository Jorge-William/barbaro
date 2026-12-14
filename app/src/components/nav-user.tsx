import { useNavigate } from "react-router-dom"
import { ChevronsUpDown, CreditCard, LogOut, Settings, BadgeCheck } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { usuarioAtual } from "@/data/fake"
import { initials } from "@/lib/utils"

export function NavUser() {
  const navigate = useNavigate()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex w-full items-center gap-2 rounded-md p-2 text-left hover:bg-sidebar-accent transition-colors">
          <Avatar className="size-8 rounded-md">
            <AvatarFallback className="rounded-md bg-violet-500 text-white">
              {initials(usuarioAtual.nome)}
            </AvatarFallback>
          </Avatar>
          <div className="grid flex-1 leading-tight">
            <span className="truncate text-sm font-medium">{usuarioAtual.nome}</span>
            <span className="truncate text-xs text-muted-foreground">{usuarioAtual.email}</span>
          </div>
          <ChevronsUpDown className="size-4 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" side="top" sideOffset={6}>
        <DropdownMenuLabel>{usuarioAtual.papel}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem><BadgeCheck /> Conta</DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate("/assinatura")}><CreditCard /> Assinatura</DropdownMenuItem>
        <DropdownMenuItem onClick={() => navigate("/seguranca")}><Settings /> Segurança</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="text-destructive focus:text-destructive"><LogOut /> Sair</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
