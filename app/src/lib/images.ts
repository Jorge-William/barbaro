/** Imagens de produtos (pasta public/images) */
export const PRODUCT_IMAGES = {
  coca: "/images/coca.jpg",
  heineken: "/images/heineken.jpg",
  pomada: "/images/pomada.webp",
  pomada1: "/images/pomada1.jpg",
  pomada2: "/images/pomada2.webp",
  pomada4jpg: "/images/pomada4.jpg",
  pomada4webp: "/images/pomada4.webp",
} as const

export const BARBARIO_IMAGES = Array.from({ length: 16 }, (_, i) => `/images/${i + 1}.jpg`)

export const imageUrl = (n: number) => `/images/${n}.jpg`

/** Hero da vitrine — barbeiro em ação */
export const HERO_IMAGE = imageUrl(5)

/** Galeria pública (vitrine) */
export const GALLERY_IMAGES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const

/** Portfólio antes/depois — pares de imagens */
export const PORTFOLIO_ITEMS = [
  { id: "g1", barbeiro: "Rafael Lima", cliente: "João Pedro", servico: "Corte + Degradê", antes: 1, depois: 2, consentido: true },
  { id: "g2", barbeiro: "Bruno Souza", cliente: "Lucas Ferreira", servico: "Platinado", antes: 3, depois: 4, consentido: true },
  { id: "g3", barbeiro: "Rafael Lima", cliente: "Felipe Rocha", servico: "Pompadour", antes: 10, depois: 11, consentido: true },
  { id: "g4", barbeiro: "Diego Martins", cliente: "André Gomes", servico: "Barba + Corte", antes: 13, depois: 14, consentido: false },
  { id: "g5", barbeiro: "Bruno Souza", cliente: "Marcelo T.", servico: "Fade artístico", antes: 6, depois: 7, consentido: true },
  { id: "g6", barbeiro: "Diego Martins", cliente: "Rodrigo S.", servico: "Corte clássico", antes: 15, depois: 16, consentido: true },
  { id: "g7", barbeiro: "Rafael Lima", cliente: "Cliente Avulso", servico: "Pézinho", antes: 8, depois: 9, consentido: false },
  { id: "g8", barbeiro: "Bruno Souza", cliente: "André Gomes", servico: "Barba", antes: 12, depois: 12, consentido: true },
] as const
