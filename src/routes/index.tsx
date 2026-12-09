import { createFileRoute } from '@tanstack/react-router'
import { MapPin, MessageCircle, Navigation, Phone } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Cabecalho, Logo } from '@/components/site/cabecalho'
import { Catalogo } from '@/components/site/catalogo'
import { IconeInstagram } from '@/components/site/icone-instagram'
import {
  imagem,
  instagramUrl,
  loja,
  mapaUrl,
  telefoneUrl,
  whatsappUrl,
} from '@/data/loja'

export const Route = createFileRoute('/')({
  component: Home,
})

const quadroDePrecos = [
  { item: 'Iscas vivas', detalhe: '', preco: 'a partir de R$ 12' },
  { item: 'Camisas de pesca', detalhe: '', preco: 'R$ 80 a R$ 100' },
  { item: 'Vara de carretilha', detalhe: '', preco: 'preço bom!' },
]

function Home() {
  return (
    <div id="inicio" className="min-h-screen">
      <Cabecalho />

      <main>
        {/* Destaque */}
        <section className="relative isolate overflow-hidden bg-river text-river-foreground">
          <img
            src={imagem('hero.png', 1376)}
            srcSet={`${imagem('hero.png', 768)} 768w, ${imagem('hero.png', 1376)} 1376w`}
            sizes="100vw"
            alt="Rio ao amanhecer com um barco de pesca na margem"
            width={1376}
            height={768}
            fetchPriority="high"
            className="absolute inset-0 -z-10 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-river via-river/85 to-river/30" />

          <div className="mx-auto grid max-w-content items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_1fr] lg:py-28">
            <div>
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-accent ring-1 ring-accent/40">
                Loja de pesca e ração
              </p>
              <h1 className="text-5xl leading-[0.95] font-extrabold uppercase sm:text-7xl">
                Tudo pra sua pescaria{' '}
                <span className="text-accent">num lugar só</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg text-river-foreground/85">
                Iscas vivas, chumbadas, molinetes, carretilhas, varas, roupas de
                pesca, coletes e ração. Passe na {loja.nome} ou peça pelo
                WhatsApp.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 bg-accent px-6 text-base font-semibold text-accent-foreground hover:bg-accent/90"
                >
                  <a href="#produtos">Ver produtos</a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="h-12 bg-whatsapp px-6 text-base font-semibold text-white hover:bg-whatsapp/90"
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
              </div>
            </div>

            {/* Quadro de preços */}
            <div
              id="precos"
              className="chalkboard scroll-mt-32 rounded-2xl border-8 border-[oklch(0.45_0.07_55)] p-6 shadow-2xl sm:p-8"
            >
              <p className="text-center text-sm font-semibold tracking-[0.25em] text-accent uppercase">
                Quadro de preços
              </p>
              <h2 className="mt-1 text-center text-4xl font-extrabold uppercase">
                Iscas e destaques
              </h2>
              <ul className="mt-6 flex flex-col gap-4">
                {quadroDePrecos.map((l) => (
                  <li key={l.item} className="flex items-end gap-2">
                    <span className="min-w-0 font-display text-xl font-bold uppercase sm:text-2xl">
                      {l.item}
                      {l.detalhe && (
                        <span className="ml-1.5 text-sm font-semibold sm:text-base text-river-foreground/70 normal-case">
                          ({l.detalhe})
                        </span>
                      )}
                    </span>
                    <span
                      className="mb-2 flex-1 border-b-2 border-dotted border-river-foreground/30"
                      aria-hidden
                    />
                    <span className="font-display text-xl font-extrabold whitespace-nowrap text-accent sm:text-2xl">
                      {l.preco}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-center text-sm text-river-foreground/70">
                Demais produtos: consulte pelo WhatsApp {loja.telefoneExibicao}
              </p>
            </div>
          </div>
        </section>

        {/* Faixa de categorias */}
        <div className="border-b border-border bg-accent text-accent-foreground">
          <ul className="mx-auto flex max-w-content flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 py-4 font-display text-lg font-bold tracking-wide uppercase sm:px-6">
            {[
              'Iscas vivas',
              'Chumbadas',
              'Chumbinhos',
              'Molinetes',
              'Carretilhas',
              'Varas',
              'Camisas',
              'Calças',
              'Coletes',
              'Ração',
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <Catalogo />

        {/* Contato */}
        <section
          id="contato"
          className="scroll-mt-32 bg-river py-16 text-river-foreground sm:py-20"
        >
          <div className="mx-auto grid max-w-content items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-accent uppercase">
                Endereço e contato
              </p>
              <h2 className="mt-2 text-4xl font-extrabold uppercase sm:text-5xl">
                Venha nos visitar
              </h2>
              <p className="mt-4 max-w-reading text-river-foreground/80">
                Passe na loja para escolher suas iscas e equipamentos, ou mande
                uma mensagem que separamos o seu pedido.
              </p>

              <dl className="mt-8 flex flex-col gap-6">
                <div className="flex gap-4">
                  <dt className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <MapPin aria-hidden />
                    <span className="sr-only">Endereço</span>
                  </dt>
                  <dd>
                    <p className="font-display text-2xl font-bold uppercase">
                      {loja.endereco.linha1}
                    </p>
                    <p className="text-river-foreground/80">
                      {loja.endereco.linha2}
                    </p>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <Phone aria-hidden />
                    <span className="sr-only">Telefone e WhatsApp</span>
                  </dt>
                  <dd>
                    <a
                      href={telefoneUrl}
                      className="font-display text-2xl font-bold hover:text-accent"
                    >
                      {loja.telefone}
                    </a>
                    <p className="text-river-foreground/80">
                      Telefone e WhatsApp
                    </p>
                  </dd>
                </div>
                <div className="flex gap-4">
                  <dt className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
                    <IconeInstagram className="size-6" aria-hidden />
                    <span className="sr-only">Instagram</span>
                  </dt>
                  <dd>
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-display text-2xl font-bold hover:text-accent"
                    >
                      @{loja.instagram}
                    </a>
                    <p className="text-river-foreground/80">
                      Siga a loja no Instagram
                    </p>
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 bg-whatsapp px-6 text-base font-semibold text-white hover:bg-whatsapp/90"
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
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 border-river-foreground/30 bg-transparent px-6 text-base font-semibold text-river-foreground hover:bg-river-foreground/10 hover:text-river-foreground"
                >
                  <a href={mapaUrl} target="_blank" rel="noreferrer">
                    <Navigation aria-hidden />
                    Como chegar
                  </a>
                </Button>
              </div>
            </div>

            <img
              src={imagem('equipamentos.png', 900)}
              alt="Molinete, carretilha, vara e chumbadas sobre a bancada"
              loading="lazy"
              width={900}
              height={900}
              className="aspect-square w-full rounded-2xl object-cover shadow-2xl"
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-10">
        <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left">
          <Logo />
          <p className="text-sm text-muted-foreground">
            {loja.endereco.linha1} · {loja.endereco.linha2}
            <br />
            WhatsApp {loja.telefone}
            <br />
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-foreground hover:text-primary"
            >
              Instagram @{loja.instagram}
            </a>
          </p>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {loja.nome}
          </p>
        </div>
      </footer>

      {/* Botão flutuante do WhatsApp */}
      <a
        href={whatsappUrl('Olá, JS Pesca!')}
        target="_blank"
        rel="noreferrer"
        className="fixed right-4 bottom-4 z-50 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lg ring-4 ring-background transition-transform hover:scale-105 focus-visible:ring-ring motion-reduce:transition-none sm:right-6 sm:bottom-6"
      >
        <MessageCircle className="size-7" aria-hidden />
        <span className="sr-only">Falar no WhatsApp</span>
      </a>
    </div>
  )
}
