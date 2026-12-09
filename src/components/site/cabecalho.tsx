import { useState } from 'react'
import { Fish, MapPin, Menu, MessageCircle, Phone } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { IconeInstagram } from '@/components/site/icone-instagram'
import { instagramUrl, loja, telefoneUrl, whatsappUrl } from '@/data/loja'

const links = [
  { href: '#secoes', label: 'Seções' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#precos', label: 'Preços' },
  { href: '#contato', label: 'Endereço e contato' },
]

export function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <a
      href="#inicio"
      className="flex items-center gap-2.5 rounded-md focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
    >
      <span className="grid size-10 place-items-center rounded-full bg-accent text-accent-foreground shadow-sm">
        <Fish className="size-5" aria-hidden />
      </span>
      <span className="leading-none">
        <span
          className={`block font-display text-2xl font-extrabold tracking-wide uppercase ${claro ? 'text-river-foreground' : 'text-foreground'}`}
        >
          {loja.nome}
        </span>
        <span
          className={`block text-[0.7rem] font-semibold tracking-[0.2em] uppercase ${claro ? 'text-river-foreground/70' : 'text-muted-foreground'}`}
        >
          {loja.slogan}
        </span>
      </span>
    </a>
  )
}

export function Cabecalho() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-river text-river-foreground">
        <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-xs sm:px-6 sm:text-sm">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-accent" aria-hidden />
            {loja.endereco.linha1} · {loja.endereco.linha2}
          </span>
          <span className="flex items-center gap-x-5">
            <a
              href={telefoneUrl}
              className="flex items-center gap-1.5 font-semibold hover:text-accent"
            >
              <Phone className="size-3.5 text-accent" aria-hidden />
              {loja.telefone}
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 font-semibold hover:text-accent"
            >
              <IconeInstagram className="size-3.5 text-accent" aria-hidden />
              <span className="sr-only">Instagram </span>@{loja.instagram}
            </a>
          </span>
        </div>
      </div>

      <div className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />

          <nav
            aria-label="Principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground motion-reduce:transition-none"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              asChild
              className="hidden bg-whatsapp text-white hover:bg-whatsapp/90 sm:inline-flex"
            >
              <a
                href={whatsappUrl('Olá, JS Pesca!')}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle aria-hidden />
                Chamar no WhatsApp
              </a>
            </Button>

            <Sheet open={aberto} onOpenChange={setAberto}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden">
                  <Menu aria-hidden />
                  <span className="sr-only">Abrir menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="gap-0">
                <SheetHeader>
                  <SheetTitle className="font-display text-2xl uppercase">
                    {loja.nome}
                  </SheetTitle>
                  <SheetDescription>{loja.slogan}</SheetDescription>
                </SheetHeader>
                <nav aria-label="Menu" className="flex flex-col px-4">
                  {links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      onClick={() => setAberto(false)}
                      className="border-b border-border py-3.5 text-lg font-semibold"
                    >
                      {l.label}
                    </a>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-2 p-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-whatsapp text-white hover:bg-whatsapp/90"
                  >
                    <a
                      href={whatsappUrl('Olá, JS Pesca!')}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle aria-hidden />
                      Chamar no WhatsApp
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href={telefoneUrl}>
                      <Phone aria-hidden />
                      Ligar {loja.telefoneExibicao}
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href={instagramUrl} target="_blank" rel="noreferrer">
                      <IconeInstagram aria-hidden />
                      Instagram @{loja.instagram}
                    </a>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
