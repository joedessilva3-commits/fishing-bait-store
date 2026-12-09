# JS Pesca — Pesca e Ração

Site da loja **JS Pesca**: iscas vivas (piaba a partir de R$ 12 a dúzia, minhocas a R$ 25), chumbadas e chumbinhos, molinetes, kits de molinete, carretilhas, varas de carretilha, camisas de pesca (R$ 80 a R$ 100), calças, colete da Marine, colete reforçado e ração.

Endereço: Avenida Marciano Pires · Rua Santo Antônio, nº 76
Contato / WhatsApp: +55 34 99103-2522

## O que tem no site

- Destaque com quadro de preços das iscas e principais itens
- Seções da loja com fotos (iscas, varas e molinetes, roupas e coletes, ração)
- Catálogo com filtro por categoria e botão "Pedir no WhatsApp" em cada produto (mensagem já preenchida)
- Endereço, telefone, botão "Como chegar" e botão flutuante do WhatsApp

## Como alterar preços e produtos

Tudo fica em `src/data/loja.ts`. Mude o campo `preco` de um produto ou adicione um novo item na lista `produtos`. Os preços do quadro do topo ficam em `quadroDePrecos`, em `src/routes/index.tsx`.

## Tecnologias

TanStack Start (React 19), Tailwind CSS 4, componentes shadcn/ui, ícones lucide-react, Netlify Image CDN para as fotos. Hospedado na Netlify.

## Rodando localmente

```bash
pnpm install
netlify dev   # ou: pnpm dev
```
