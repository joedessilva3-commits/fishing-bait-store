import { useState } from 'react'
import {
  Anchor,
  ArrowRight,
  Fish,
  MessageCircle,
  Shirt,
  Wheat,
  Weight,
  type LucideIcon,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  categorias,
  imagem,
  produtos,
  whatsappUrl,
  type CategoriaId,
  type Produto,
} from '@/data/loja'
import { cn } from '@/lib/utils'

const icones: Record<CategoriaId, LucideIcon> = {
  iscas: Fish,
  chumbadas: Weight,
  equipamentos: Anchor,
  vestuario: Shirt,
  racao: Wheat,
}

type Filtro = 'todos' | CategoriaId

export function Catalogo() {
  const [filtro, setFiltro] = useState<Filtro>('todos')

  const lista =
    filtro === 'todos' ? produtos : produtos.filter((p) => p.categoria === filtro)

  const abrirSecao = (id: CategoriaId) => {
    setFiltro(id)
    document
      .getElementById('produtos')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const secoesComFoto = categorias.filter((c) => c.imagem)

  return (
    <>
      <section id="secoes" className="scroll-mt-32 py-16 sm:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-2 sm:mb-10">
            <p className="text-sm font-bold tracking-[0.2em] text-accent uppercase">
              Seções da loja
            </p>
            <h2 className="text-4xl font-extrabold uppercase sm:text-5xl">
              Encontre o que você precisa
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {secoesComFoto.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => abrirSecao(c.id)}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl text-left shadow-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
              >
                <img
                  src={imagem(c.imagem!, 640)}
                  alt=""
                  loading="lazy"
                  width={640}
                  height={640}
                  className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-river via-river/40 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 text-river-foreground">
                  <span className="font-display text-3xl font-extrabold uppercase">
                    {c.nome}
                  </span>
                  <span className="text-sm text-river-foreground/85">{c.descricao}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                    Ver produtos
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                      aria-hidden
                    />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="produtos" className="scroll-mt-32 bg-secondary/60 py-16 sm:py-20">
        <div className="mx-auto max-w-content px-4 sm:px-6">
          <div className="mb-8 flex flex-col gap-2">
            <p className="text-sm font-bold tracking-[0.2em] text-accent uppercase">
              Produtos
            </p>
            <h2 className="text-4xl font-extrabold uppercase sm:text-5xl">
              Nosso catálogo
            </h2>
            <p className="max-w-reading text-muted-foreground">
              Escolha o produto e peça direto pelo WhatsApp. Os itens sem preço
              têm vários modelos — chame a gente que passamos o valor na hora.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar por seção"
            className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            <FiltroBotao ativo={filtro === 'todos'} onClick={() => setFiltro('todos')}>
              Todos
              <span className="text-xs opacity-70">{produtos.length}</span>
            </FiltroBotao>
            {categorias.map((c) => {
              const Icone = icones[c.id]
              const total = produtos.filter((p) => p.categoria === c.id).length
              return (
                <FiltroBotao
                  key={c.id}
                  ativo={filtro === c.id}
                  onClick={() => setFiltro(c.id)}
                >
                  <Icone className="size-4" aria-hidden />
                  {c.nome}
                  <span className="text-xs opacity-70">{total}</span>
                </FiltroBotao>
              )
            })}
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
            {lista.map((p) => (
              <CartaoProduto key={p.id} produto={p} />
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

function FiltroBotao({
  ativo,
  onClick,
  children,
}: {
  ativo: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={ativo}
      onClick={onClick}
      className={cn(
        'inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none',
        ativo
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-foreground hover:border-primary/50',
      )}
    >
      {children}
    </button>
  )
}

function CartaoProduto({ produto }: { produto: Produto }) {
  const Icone = icones[produto.categoria]
  const categoria = categorias.find((c) => c.id === produto.categoria)

  return (
    <li className="flex flex-col rounded-xl border border-border bg-card p-5 shadow-xs">
      <div className="mb-4 flex items-start justify-between gap-3">
        <span className="grid size-12 place-items-center rounded-lg bg-primary/10 text-primary">
          <Icone className="size-6" aria-hidden />
        </span>
        {produto.selo && (
          <Badge className="bg-accent text-accent-foreground">{produto.selo}</Badge>
        )}
      </div>

      <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
        {categoria?.nome}
      </p>
      <h3 className="text-2xl font-bold uppercase">{produto.nome}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{produto.descricao}</p>

      <div className="mt-auto pt-5">
        <div className="mb-4 flex min-h-12 items-end gap-1.5 border-t border-dashed border-border pt-4">
          {produto.preco ? (
            <>
              {produto.prefixoPreco && (
                <span className="pb-1 text-sm text-muted-foreground">
                  {produto.prefixoPreco}
                </span>
              )}
              <span className="font-display text-3xl leading-none font-extrabold text-primary">
                {produto.preco}
              </span>
              {produto.unidade && (
                <span className="pb-1 text-sm font-medium text-muted-foreground">
                  {produto.unidade}
                </span>
              )}
            </>
          ) : (
            <span className="pb-1 text-sm font-semibold text-muted-foreground">
              Consulte o preço
            </span>
          )}
        </div>

        <Button
          asChild
          className="w-full bg-whatsapp text-white hover:bg-whatsapp/90"
        >
          <a
            href={whatsappUrl(`Olá, JS Pesca! Quero saber sobre: ${produto.nome}`)}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle aria-hidden />
            Pedir no WhatsApp
          </a>
        </Button>
      </div>
    </li>
  )
}
