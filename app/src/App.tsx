import { BrowserRouter, Routes, Route } from "react-router-dom"

import { AppProvider } from "@/store"
import { AppLayout } from "@/components/app-layout"

import { DashboardPage } from "@/pages/dashboard"
import { PdvPage } from "@/pages/pdv"
import { FilaPage } from "@/pages/fila"
import { AgendaPage } from "@/pages/agenda"
import { ClientesPage } from "@/pages/clientes"
import { StaffPage } from "@/pages/staff"
import { ServicosPage } from "@/pages/servicos"
import { ProdutosPage } from "@/pages/produtos"
import { EstoquePage } from "@/pages/estoque"
import { PortfolioPage } from "@/pages/portfolio"
import { FidelidadePage } from "@/pages/fidelidade"
import { MarketingPage } from "@/pages/marketing"
import { FinanceiroPage } from "@/pages/financeiro"
import { RelatoriosPage } from "@/pages/relatorios"
import { FiliaisPage } from "@/pages/filiais"
import { AuditoriaPage } from "@/pages/auditoria"
import { NotificacoesPage } from "@/pages/notificacoes"
import { SegurancaPage } from "@/pages/seguranca"
import { ConfiguracaoPage } from "@/pages/configuracao"
import { AssinaturaPage } from "@/pages/assinatura"
import { VitrinePage } from "@/pages/public/vitrine"
import { PricingPage } from "@/pages/public/pricing"

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Público */}
          <Route path="/site" element={<VitrinePage />} />
          <Route path="/precos" element={<PricingPage />} />

          {/* App (staff) */}
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/pdv" element={<PdvPage />} />
            <Route path="/fila" element={<FilaPage />} />
            <Route path="/agenda" element={<AgendaPage />} />
            <Route path="/clientes" element={<ClientesPage />} />
            <Route path="/staff" element={<StaffPage />} />
            <Route path="/servicos" element={<ServicosPage />} />
            <Route path="/produtos" element={<ProdutosPage />} />
            <Route path="/estoque" element={<EstoquePage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/fidelidade" element={<FidelidadePage />} />
            <Route path="/marketing" element={<MarketingPage />} />
            <Route path="/vitrine" element={<VitrinePage />} />
            <Route path="/financeiro" element={<FinanceiroPage />} />
            <Route path="/relatorios" element={<RelatoriosPage />} />
            <Route path="/filiais" element={<FiliaisPage />} />
            <Route path="/configuracao" element={<ConfiguracaoPage />} />
            <Route path="/notificacoes" element={<NotificacoesPage />} />
            <Route path="/auditoria" element={<AuditoriaPage />} />
            <Route path="/seguranca" element={<SegurancaPage />} />
            <Route path="/assinatura" element={<AssinaturaPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
