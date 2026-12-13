// Dados fake do protótipo Barbario. Sem backend — tudo em memória.

export type PlanoId = "free" | "solo" | "pro" | "rede_max"
export type ModoOperacao = "recepcao" | "autonomo"

/** Perfil pré-cadastrado — não converte para cadastrado (decisão B1) */
export const CLIENTE_AVULSO_ID = "c-avulso"

export interface Filial {
  id: string
  marca: string
  nome: string
  bairro: string
  slug: string
  plano: PlanoId
  isMatriz: boolean
}

export type TipoCliente = "avulso" | "cadastrado"

export interface Cliente {
  id: string
  nome: string
  tipo: TipoCliente
  telefone: string
  selos: number
  selosMeta: number
  ultimaVisita: string
  preferidoId?: string
  dataNascimento?: string
  diaDoNoivo?: string
}

export interface Barbeiro {
  id: string
  nome: string
  papel: "Dono" | "Gerente" | "Recepcionista" | "Barbeiro"
  comissao: number
  ativo: boolean
  avatarColor: string
}

export interface Servico {
  id: string
  nome: string
  precoCentavos: number
  duracaoMin: number
  imagem?: string
}

export interface Produto {
  id: string
  nome: string
  precoCentavos: number
  custoCentavos: number
  codigoBarras: string
  estoque: number
  minimo: number
  comissionavel: boolean
  imagem: string
  categoria: "bebida" | "pomada" | "cosmetico"
}

export type StatusComanda = "aberta" | "em_atendimento" | "fechada" | "cancelada"

export interface ItemComanda {
  id: string
  tipo: "servico" | "produto"
  refId?: string
  nome: string
  precoCentavos: number
  qtd: number
  barbeiroExecutorId?: string
}

export type FormaPagamento = "dinheiro" | "pix" | "cartao_credito" | "cartao_debito"

export interface Comanda {
  id: string
  numero: number
  clienteId: string
  clienteNome: string
  tipoCliente: TipoCliente
  responsavelId: string
  status: StatusComanda
  itens: ItemComanda[]
  abertaEm: string
  agendamentoId?: string
  tempoRealCliente?: boolean
  formaPagamento?: FormaPagamento
}

export interface FilaItem {
  id: string
  clienteNome: string
  nomePublico: string
  servico: string
  estado: "aguardando" | "em_atendimento"
  entrouEm: string
  avatarColor: string
  consentiuFila: boolean
  agendado?: boolean
  tempoEstimadoMin: number
}

export interface Fila {
  barbeiroId: string
  barbeiroNome: string
  tempoMedioMin: number
  itens: FilaItem[]
}

export interface Agendamento {
  id: string
  clienteNome: string
  barbeiroNome: string
  barbeiroId: string
  servico: string
  inicio: string
  status: "confirmado" | "pendente" | "cancelado" | "pronto_iniciar"
}

export interface Campanha {
  id: string
  nome: string
  gatilho: string
  canais: string[]
  status: "rascunho" | "ativa" | "encerrada"
  alcance: number
}

export interface EventoAuditoria {
  id: string
  ator: string
  acao: string
  alvo: string
  quando: string
}

export const modosOperacao: { id: ModoOperacao; label: string; descricao: string }[] = [
  {
    id: "recepcao",
    label: "Recepção + Barbeiros",
    descricao: "Recepcionista abre/fecha comandas; barbeiros executam serviços.",
  },
  {
    id: "autonomo",
    label: "Barbeiro Autônomo",
    descricao: "Cada barbeiro é seu próprio caixa — abre, atende e fecha.",
  },
]

export const filiais: Filial[] = [
  { id: "f1", marca: "Barbearia Don Juan", nome: "Don Juan", bairro: "Centro", slug: "donjuan.barbario.io", plano: "pro", isMatriz: true },
  { id: "f2", marca: "BarberKing", nome: "BarberKing Copacabana", bairro: "Copacabana", slug: "copacabana.barberking.barbario.io", plano: "rede_max", isMatriz: true },
  { id: "f3", marca: "BarberKing", nome: "BarberKing Ipanema", bairro: "Ipanema", slug: "ipanema.barberking.barbario.io", plano: "rede_max", isMatriz: false },
]

export const barbeiros: Barbeiro[] = [
  { id: "b1", nome: "Carlos Andrade", papel: "Dono", comissao: 0, ativo: true, avatarColor: "bg-stone-800" },
  { id: "b2", nome: "Rafael Lima", papel: "Barbeiro", comissao: 40, ativo: true, avatarColor: "bg-amber-700" },
  { id: "b3", nome: "Bruno Souza", papel: "Barbeiro", comissao: 45, ativo: true, avatarColor: "bg-stone-600" },
  { id: "b4", nome: "Diego Martins", papel: "Barbeiro", comissao: 35, ativo: true, avatarColor: "bg-yellow-700" },
  { id: "b5", nome: "Marina Costa", papel: "Recepcionista", comissao: 0, ativo: true, avatarColor: "bg-stone-500" },
  { id: "b6", nome: "Paulo Reis", papel: "Gerente", comissao: 10, ativo: false, avatarColor: "bg-stone-400" },
]

export const clientes: Cliente[] = [
  { id: "c1", nome: "João Pedro", tipo: "cadastrado", telefone: "(21) 99999-1010", selos: 7, selosMeta: 10, ultimaVisita: "2026-06-10", preferidoId: "b2", dataNascimento: "15/03" },
  { id: "c2", nome: "Lucas Ferreira", tipo: "cadastrado", telefone: "(21) 98888-2020", selos: 4, selosMeta: 10, ultimaVisita: "2026-06-15", preferidoId: "b3", dataNascimento: "22/08" },
  { id: CLIENTE_AVULSO_ID, nome: "Avulso", tipo: "avulso", telefone: "—", selos: 0, selosMeta: 0, ultimaVisita: "2026-06-19" },
  { id: "c4", nome: "André Gomes", tipo: "cadastrado", telefone: "(21) 97777-3030", selos: 2, selosMeta: 10, ultimaVisita: "2026-05-28", dataNascimento: "05/11" },
  { id: "c5", nome: "Felipe Rocha", tipo: "cadastrado", telefone: "(21) 96666-4040", selos: 5, selosMeta: 10, ultimaVisita: "2026-06-18", preferidoId: "b2", diaDoNoivo: "14/06/2026" },
]

export const servicos: Servico[] = [
  { id: "s1", nome: "Corte Masculino", precoCentavos: 4500, duracaoMin: 30, imagem: "/images/1.jpg" },
  { id: "s2", nome: "Barba", precoCentavos: 3000, duracaoMin: 20, imagem: "/images/2.jpg" },
  { id: "s3", nome: "Corte + Barba", precoCentavos: 7000, duracaoMin: 45, imagem: "/images/5.jpg" },
  { id: "s4", nome: "Pézinho", precoCentavos: 1500, duracaoMin: 10, imagem: "/images/8.jpg" },
  { id: "s5", nome: "Platinado", precoCentavos: 12000, duracaoMin: 90, imagem: "/images/3.jpg" },
]

export const produtos: Produto[] = [
  { id: "p1", nome: "Coca-Cola Lata 350ml", precoCentavos: 600, custoCentavos: 300, codigoBarras: "7894900011517", estoque: 48, minimo: 12, comissionavel: false, imagem: "/images/coca.jpg", categoria: "bebida" },
  { id: "p2", nome: "QOD Walk — Pomada Matte 70g", precoCentavos: 4500, custoCentavos: 2200, codigoBarras: "7896512300012", estoque: 9, minimo: 10, comissionavel: true, imagem: "/images/pomada1.jpg", categoria: "pomada" },
  { id: "p3", nome: "QOD Walk — Pomada Matte (alt)", precoCentavos: 4500, custoCentavos: 2200, codigoBarras: "7896512300013", estoque: 14, minimo: 8, comissionavel: true, imagem: "/images/pomada4.webp", categoria: "pomada" },
  { id: "p4", nome: "Heineken Long Neck 330ml", precoCentavos: 1200, custoCentavos: 600, codigoBarras: "7891149102013", estoque: 3, minimo: 24, comissionavel: false, imagem: "/images/heineken.jpg", categoria: "bebida" },
  { id: "p5", nome: "Pomada Modeladora Premium", precoCentavos: 3500, custoCentavos: 1800, codigoBarras: "7896512300020", estoque: 18, minimo: 6, comissionavel: true, imagem: "/images/pomada.webp", categoria: "pomada" },
  { id: "p6", nome: "Pomada Fixação Forte", precoCentavos: 3800, custoCentavos: 1900, codigoBarras: "7896512300021", estoque: 11, minimo: 6, comissionavel: true, imagem: "/images/pomada2.webp", categoria: "pomada" },
  { id: "p7", nome: "Óleo para Barba", precoCentavos: 4200, custoCentavos: 2100, codigoBarras: "7896512300029", estoque: 22, minimo: 8, comissionavel: false, imagem: "/images/pomada4.jpg", categoria: "cosmetico" },
]

export const comandas: Comanda[] = [
  {
    id: "cm1", numero: 1042, clienteId: "c1", clienteNome: "João Pedro", tipoCliente: "cadastrado",
    responsavelId: "b5", status: "em_atendimento", abertaEm: "10:15", agendamentoId: "a1", tempoRealCliente: true,
    itens: [
      { id: "i1", tipo: "servico", nome: "Corte + Barba", precoCentavos: 7000, qtd: 1, barbeiroExecutorId: "b2" },
      { id: "i2", tipo: "produto", refId: "p1", nome: "Coca-Cola Lata 350ml", precoCentavos: 600, qtd: 1 },
    ],
  },
  {
    id: "cm2", numero: 1043, clienteId: CLIENTE_AVULSO_ID, clienteNome: "Avulso", tipoCliente: "avulso",
    responsavelId: "b5", status: "aberta", abertaEm: "10:40", tempoRealCliente: false,
    itens: [{ id: "i3", tipo: "produto", refId: "p4", nome: "Heineken Long Neck 330ml", precoCentavos: 1200, qtd: 2 }],
  },
  {
    id: "cm3", numero: 1041, clienteId: "c2", clienteNome: "Lucas Ferreira", tipoCliente: "cadastrado",
    responsavelId: "b5", status: "fechada", abertaEm: "09:30",
    itens: [{ id: "i4", tipo: "servico", nome: "Corte Masculino", precoCentavos: 4500, qtd: 1, barbeiroExecutorId: "b3" }],
  },
]

export const filas: Fila[] = [
  {
    barbeiroId: "b2", barbeiroNome: "Rafael Lima", tempoMedioMin: 28,
    itens: [
      { id: "q1", clienteNome: "João Pedro", nomePublico: "João P.", servico: "Corte + Barba", estado: "em_atendimento", entrouEm: "10:15", avatarColor: "bg-amber-700", consentiuFila: true, agendado: true, tempoEstimadoMin: 0 },
      { id: "q2", clienteNome: "Felipe Rocha", nomePublico: "Felipe R.", servico: "Corte", estado: "aguardando", entrouEm: "10:25", avatarColor: "bg-stone-600", consentiuFila: true, tempoEstimadoMin: 32 },
      { id: "q3", clienteNome: "André Gomes", nomePublico: "André G.", servico: "Barba", estado: "aguardando", entrouEm: "10:38", avatarColor: "bg-yellow-700", consentiuFila: false, tempoEstimadoMin: 55 },
    ],
  },
  {
    barbeiroId: "b3", barbeiroNome: "Bruno Souza", tempoMedioMin: 22,
    itens: [
      { id: "q4", clienteNome: "Avulso", nomePublico: "Cliente", servico: "Pézinho", estado: "em_atendimento", entrouEm: "10:30", avatarColor: "bg-stone-500", consentiuFila: false, tempoEstimadoMin: 0 },
      { id: "q5", clienteNome: "Marcelo T.", nomePublico: "Marcelo T.", servico: "Corte", estado: "aguardando", entrouEm: "10:45", avatarColor: "bg-stone-700", consentiuFila: true, tempoEstimadoMin: 18 },
    ],
  },
  {
    barbeiroId: "b4", barbeiroNome: "Diego Martins", tempoMedioMin: 38,
    itens: [
      { id: "q6", clienteNome: "Rodrigo S.", nomePublico: "Rodrigo S.", servico: "Platinado", estado: "aguardando", entrouEm: "10:50", avatarColor: "bg-amber-800", consentiuFila: true, tempoEstimadoMin: 38 },
    ],
  },
]

export const agendamentos: Agendamento[] = [
  { id: "a1", clienteNome: "João Pedro", barbeiroNome: "Rafael Lima", barbeiroId: "b2", servico: "Corte + Barba", inicio: "Hoje 10:15", status: "pronto_iniciar" },
  { id: "a2", clienteNome: "Felipe Rocha", barbeiroNome: "Rafael Lima", barbeiroId: "b2", servico: "Corte", inicio: "Hoje 15:30", status: "confirmado" },
  { id: "a3", clienteNome: "André Gomes", barbeiroNome: "Bruno Souza", barbeiroId: "b3", servico: "Barba", inicio: "Hoje 16:00", status: "pendente" },
  { id: "a4", clienteNome: "Lucas Ferreira", barbeiroNome: "Diego Martins", barbeiroId: "b4", servico: "Platinado", inicio: "Amanhã 10:00", status: "confirmado" },
]

export const campanhas: Campanha[] = [
  { id: "cp1", nome: "Aniversariantes de Junho", gatilho: "Aniversário (cadastro)", canais: ["E-mail", "SMS"], status: "ativa", alcance: 42 },
  { id: "cp2", nome: "Dia do Noivo — Padrinhos", gatilho: "Dia do Noivo", canais: ["E-mail", "WhatsApp"], status: "ativa", alcance: 12 },
  { id: "cp3", nome: "Volta logo (inativos 60d)", gatilho: "Inatividade", canais: ["SMS"], status: "rascunho", alcance: 0 },
]

export const marcosFila = [
  { id: "m1", label: "Faltam 3 na fila", ativo: true },
  { id: "m2", label: "Faltam 2 na fila", ativo: true },
  { id: "m3", label: "Sua vez chegou", ativo: true },
  { id: "m4", label: "A cada movimentação", ativo: false },
]

export const auditoria: EventoAuditoria[] = [
  { id: "ev1", ator: "Rafael Lima", acao: "login", alvo: "sessão", quando: "Hoje 08:02" },
  { id: "ev2", ator: "Marina Costa", acao: "comanda.abrir", alvo: "Comanda #1043 (Avulso)", quando: "Hoje 10:40" },
  { id: "ev3", ator: "Rafael Lima", acao: "atendimento.iniciar", alvo: "João Pedro", quando: "Hoje 10:15" },
  { id: "ev4", ator: "Carlos Andrade", acao: "staff.delegar", alvo: "Paulo Reis → Gerente", quando: "Ontem 18:20" },
  { id: "ev5", ator: "Marina Costa", acao: "comanda.fechar", alvo: "Comanda #1041", quando: "Hoje 09:58" },
]

export const faturamentoMensal = [
  { mes: "Jan", receita: 28500, comissao: 11400 },
  { mes: "Fev", receita: 31200, comissao: 12600 },
  { mes: "Mar", receita: 29800, comissao: 11900 },
  { mes: "Abr", receita: 34100, comissao: 13800 },
  { mes: "Mai", receita: 38700, comissao: 15600 },
  { mes: "Jun", receita: 41200, comissao: 16800 },
]

export const desempenhoStaff = [
  { nome: "Rafael Lima", atendimentos: 128, ticket: 6800, comissao: 348000 },
  { nome: "Bruno Souza", atendimentos: 96, ticket: 5200, comissao: 224000 },
  { nome: "Diego Martins", atendimentos: 74, ticket: 7100, comissao: 184000 },
]

export const faturasAssinatura = [
  { id: "fa1", competencia: "Jun/2026", valorCentavos: 12900, status: "paga", vencimento: "05/06/2026" },
  { id: "fa2", competencia: "Mai/2026", valorCentavos: 12900, status: "paga", vencimento: "05/05/2026" },
  { id: "fa3", competencia: "Abr/2026", valorCentavos: 12900, status: "paga", vencimento: "05/04/2026" },
  { id: "fa4", competencia: "Jul/2026", valorCentavos: 12900, status: "aberta", vencimento: "05/07/2026" },
]

export const usuarioAtual = {
  nome: "Carlos Andrade",
  email: "carlos@barbario.io",
  papel: "Dono",
}
