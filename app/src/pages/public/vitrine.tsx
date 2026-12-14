import { Link } from "react-router-dom"
import { Scissors, MapPin, Phone, Star, Clock } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { servicos } from "@/data/fake"
import { formatBRL } from "@/lib/utils"
import { GALLERY_IMAGES, HERO_IMAGE, imageUrl } from "@/lib/images"
import { useApp } from "@/store"

export function VitrinePage() {
  const { filialAtiva } = useApp()
  return (
    <div className="min-h-screen bg-[#fafaf9]">
      <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-[#fafaf9]/90 px-6 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <div className="flex size-9 items-center justify-center rounded-lg bg-[#1c1917] text-[#fbbf24] shadow-sm">
              <Scissors className="size-4" />
            </div>
            {filialAtiva.marca}
          </div>
          <nav className="flex items-center gap-2">
            <Link to="/precos"><Button variant="ghost" size="sm">Planos</Button></Link>
            <Link to="/"><Button size="sm" className="bg-[#1c1917] text-[#fafaf9] hover:bg-[#1c1917]/90">Área do app</Button></Link>
          </nav>
        </div>
      </header>

      {/* Hero com imagem real */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={HERO_IMAGE}
            alt="Barbeiro realizando corte profissional"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-900/75 to-stone-900/40" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center sm:py-32 sm:text-left">
          <Badge className="mb-4 border-amber-400/30 bg-amber-500/20 text-amber-100">
            {filialAtiva.bairro} · {filialAtiva.slug}
          </Badge>
          <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Estilo, precisão e atitude.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-200">
            Agende online, acompanhe a fila em tempo real e veja sua comanda atualizar ao vivo.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:justify-start">
            <Button size="lg" className="bg-[#ca8a04] text-stone-900 hover:bg-[#ca8a04]/90">Agendar agora</Button>
            <a href="#galeria">
              <Button size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                Ver galeria
              </Button>
            </a>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-stone-300 sm:justify-start">
            <span className="flex items-center gap-1"><Star className="size-4 fill-amber-400 text-amber-400" /> 4,9 · 320 avaliações</span>
            <span className="flex items-center gap-1"><Clock className="size-4" /> Fila ~28 min</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-6 text-2xl font-bold text-stone-900">Serviços</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicos.map((s, i) => (
            <div key={s.id} className="card-interactive overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm">
              <div className="relative h-32 overflow-hidden">
                <img
                  src={imageUrl(GALLERY_IMAGES[i % GALLERY_IMAGES.length])}
                  alt={s.nome}
                  className="size-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              <div className="flex items-center justify-between p-4">
                <div>
                  <p className="font-semibold text-stone-900">{s.nome}</p>
                  <p className="text-sm text-stone-500">{s.duracaoMin} min</p>
                </div>
                <span className="text-lg font-bold text-[#ca8a04]">{formatBRL(s.precoCentavos)}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-6 text-2xl font-bold text-stone-900">Galeria</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {GALLERY_IMAGES.map((n) => (
            <div key={n} className="group relative aspect-square overflow-hidden rounded-xl shadow-sm">
              <img
                src={imageUrl(n)}
                alt={`Trabalho realizado na ${filialAtiva.marca}`}
                className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm lg:grid-cols-2">
          <div className="relative hidden min-h-[280px] lg:block">
            <img src={imageUrl(10)} alt="Resultado de corte e barba" className="size-full object-cover" />
          </div>
          <div className="p-8">
            <h2 className="text-2xl font-bold text-stone-900">Cadastre-se e agende</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Ao cadastrar você participa do programa de selos e pode acompanhar sua comanda em tempo real.
            </p>
            <div className="mt-4 space-y-2 text-sm text-stone-600">
              <p className="flex items-center gap-2"><MapPin className="size-4" /> Rua das Tesouras, 100 · {filialAtiva.bairro}</p>
              <p className="flex items-center gap-2"><Phone className="size-4" /> (21) 99999-0000</p>
            </div>
            <form className="mt-6 space-y-3" onSubmit={(e) => e.preventDefault()}>
              <Input placeholder="Seu nome" className="border-stone-300" />
              <Input placeholder="WhatsApp" className="border-stone-300" />
              <Input placeholder="Serviço desejado" className="border-stone-300" />
              <Button className="w-full bg-[#1c1917] text-[#fafaf9]">Quero agendar</Button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200 px-6 py-8 text-center text-sm text-stone-500">
        {filialAtiva.slug} · feito com Barbario
      </footer>
    </div>
  )
}
