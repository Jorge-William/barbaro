# Barbario — Protótipo (Frontend)

Protótipo **somente frontend** (sem backend) do app Barbario, com dados fake em memória.
Stack: **Vite + React 19 + TypeScript + Tailwind v4 + componentes estilo shadcn/ui** (base `sidebar-07`).

## Rodar

> **Importante (WSL):** rode `npm` **dentro do Linux**, não no PowerShell acessando `\\wsl.localhost\...`.
> O npm do Windows quebra symlinks em `node_modules/.bin` (erro `EISDIR`).

```bash
# No terminal WSL (Ubuntu), não no PowerShell UNC:
cd "/home/jorge/www/GO Udemy/barbario-prototype"
npm install
npm run dev
```

Se o Node não estiver instalado no WSL:

```bash
. ~/.nvm/nvm.sh
nvm use 22   # ou: nvm install 22
```

Abre em `http://localhost:5173`.

**Atalho a partir do PowerShell:**

```powershell
wsl bash -lc ". ~/.nvm/nvm.sh && cd '/home/jorge/www/GO Udemy/barbario-prototype' && npm run dev"
```

## O que está incluído

- **Layout `sidebar-07`** com **seletor de filial** (dropdown de teams) e menu de usuário.
- **Menu setorizado**: Operação, Cadastros, Estoque & Portfólio, Crescimento, Financeiro, Administração.
- **Páginas** (dados fake): Dashboard, PDV/Comandas, Fila (com **arrastar para reordenar** — metáfora do baralho), Agenda, Clientes, Equipe, Serviços, Produtos, Estoque, Portfólio (antes/depois), Fidelidade, Marketing, Financeiro, Relatórios, Filiais, Notificações, Auditoria, Segurança (MFA/RBAC), Assinatura.
- **Componente de Planos** (`src/components/planos-pricing.tsx`): Free / Solo / Pro / Rede Max, com toggle mensal/anual.
- **Páginas públicas**: Vitrine institucional (`/site`) e Preços (`/precos`).

## Rotas principais

- `/` Dashboard · `/pdv` · `/fila` · `/agenda` · `/clientes` · `/staff` · `/servicos` · `/produtos`
- `/estoque` · `/portfolio` · `/fidelidade` · `/marketing` · `/financeiro` · `/relatorios`
- `/filiais` · `/notificacoes` · `/auditoria` · `/seguranca` · `/assinatura`
- Público: `/site` (vitrine) · `/precos` (planos)

## Observações

- Sem backend: estado é local (React state). Trocar de filial no seletor atualiza o contexto.
- Convenção de URL multi-tenant (referência): `{nome}.barbario.io` e `{bairro}.{nome}.barbario.io` (franquias).
- Documentação completa (DDD, rotas, planos) no Whimsical, pasta **Barbario**.
