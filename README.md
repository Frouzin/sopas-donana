# 🍲 Sopas Donana — site

Site da soparia **Sopas Donana** (Recife/PE), feito em **Angular 22** (standalone + signals).
O cliente vê todos os sabores e monta o pedido, que vira uma mensagem pronta para o **WhatsApp**.

## Rodar em desenvolvimento

```bash
npm install      # só na primeira vez
npm start        # abre em http://localhost:4200
```

> Para usar outra porta: `npm start -- --port 4300`

## Gerar versão de produção

```bash
npm run build    # gera a pasta dist/sopas-donana/browser
```

É um site estático: publique o conteúdo de `dist/sopas-donana/browser` em qualquer
hospedagem (Netlify, Vercel, GitHub Pages, Hostinger, etc.).

## Onde mexer (o dia a dia)

| O que você quer mudar                     | Arquivo                                   |
|-------------------------------------------|-------------------------------------------|
| **Sopas** (nome, preço, ingredientes…)    | `src/app/data/soups.ts`                   |
| **Número do WhatsApp**, cidade, Instagram | `src/app/site-info.ts`                    |
| **Cores** e **fontes** da marca           | `src/styles.scss` (bloco `:root`)         |
| Textos do topo (Hero)                     | `src/app/components/hero/hero.html`       |
| Passos do "Como funciona"                 | `src/app/components/how-it-works/how-it-works.ts` |
| Texto do "Sobre"                          | `src/app/components/about/about.html`     |
| Rodapé / contato                          | `src/app/components/footer/footer.html`   |

### Adicionar uma sopa nova

Abra `src/app/data/soups.ts` e copie um bloco, ajustando os campos:

```ts
{
  id: 'sopa-de-ervilha',                 // identificador único (sem espaços)
  nome: 'Sopa de ervilha',
  descricao: 'Ervilha cremosa com bacon crocante.',
  ingredientes: ['Ervilha', 'Bacon', 'Cebola'],
  preco: 19,                             // em reais
  categoria: 'carne',                    // carne | frango | frutos-do-mar | legumes | vegetariana
  cor1: '#C7CE7C', cor2: '#5E7A34',      // cor do "caldo" no card (claro → escuro)
  destaque: true,                        // opcional: selo "Mais pedida"
  tags: ['Sem glúten'],                  // opcional
},
```

### Trocar o número do WhatsApp

Em `src/app/site-info.ts`, campo `whatsapp` — formato internacional só com dígitos:
`55` (Brasil) + `81` (DDD) + número. Ex.: `5581985536582`.

## Tipografia

- **Baloo 2** — títulos (fonte redonda/bubbly)
- **Courier Prime** — preços, etiquetas e detalhes (máquina de escrever)
- **Nunito** — texto corrido

Carregadas via Google Fonts em `src/index.html`.

## Estrutura

```
src/
├── index.html                 # fontes, título e meta tags
├── styles.scss                # design system (cores, fontes, botões, utilitários)
└── app/
    ├── app.ts / app.html      # monta as seções da página
    ├── site-info.ts           # contato + helpers de WhatsApp
    ├── models/soup.ts         # tipos e lista de categorias
    ├── data/soups.ts          # ★ o cardápio
    ├── services/order.service.ts   # o "pedido" (carrinho) com signals
    └── components/
        ├── header/            # topo + botão do pedido
        ├── hero/              # destaque inicial
        ├── cardapio/          # grade de sopas + filtros
        ├── soup-card/         # card de uma sopa
        ├── how-it-works/      # como pedir
        ├── about/             # sobre a Donana
        ├── footer/            # contato
        ├── order-drawer/      # gaveta do pedido → WhatsApp
        └── wa-icon/           # ícone do WhatsApp
```

## Pendências antes de publicar

- [ ] Conferir **preços** e **ingredientes** reais de cada sopa
- [ ] Confirmar o **@ do Instagram** em `site-info.ts` (está como `sopas.donana`)
- [ ] Trocar as "tigelas" coloridas por **fotos reais** das sopas, se tiver
- [ ] Publicar a pasta `dist/` na hospedagem escolhida
