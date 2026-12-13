import * as React from "react"
import { filiais, type Filial, type ModoOperacao } from "@/data/fake"

interface AppState {
  filiais: Filial[]
  filialAtiva: Filial
  setFilialAtiva: (f: Filial) => void
  modoOperacao: ModoOperacao
  setModoOperacao: (m: ModoOperacao) => void
}

const AppContext = React.createContext<AppState | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [filialAtiva, setFilialAtiva] = React.useState<Filial>(filiais[0])
  const [modoOperacao, setModoOperacao] = React.useState<ModoOperacao>("recepcao")
  return (
    <AppContext.Provider value={{ filiais, filialAtiva, setFilialAtiva, modoOperacao, setModoOperacao }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = React.useContext(AppContext)
  if (!ctx) throw new Error("useApp deve ser usado dentro de AppProvider")
  return ctx
}
