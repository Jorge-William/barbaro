import { Link } from "react-router-dom"
import { Scissors } from "lucide-react"

import { Button } from "@/components/ui/button"
import { PlanosPricing } from "@/components/planos-pricing"
import { imageUrl } from "@/lib/images"

export function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="flex items-center justify-between border-b px-6 py-4">
        <Link to="/site" className="flex items-center gap-2 font-bold">
          <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground"><Scissors className="size-4" /></div>
          Barbario
        </Link>
        <Link to="/"><Button size="sm">Entrar no app</Button></Link>
      </header>

      <div className="relative h-48 overflow-hidden sm:h-56">
        <img src={imageUrl(5)} alt="" className="size-full object-cover" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/60 to-background" />
        <div className="absolute inset-0 flex items-end px-6 pb-6">
          <div className="mx-auto w-full max-w-6xl text-center sm:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Planos que crescem com a sua barbearia
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-stone-200 sm:text-base">
              Do autônomo à franquia. Comece grátis e evolua conforme sua operação cresce.
            </p>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <PlanosPricing />
      </section>
    </div>
  )
}
