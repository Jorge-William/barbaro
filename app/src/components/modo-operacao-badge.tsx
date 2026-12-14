import { Settings2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { modosOperacao } from "@/data/fake"
import { useApp } from "@/store"

export function ModoOperacaoBadge() {
  const { modoOperacao } = useApp()
  const modo = modosOperacao.find((m) => m.id === modoOperacao)!
  return (
    <Badge variant="outline" className="gap-1 border-brand/30 bg-accent/50 text-accent-foreground">
      <Settings2 className="size-3" />
      {modo.label}
    </Badge>
  )
}
