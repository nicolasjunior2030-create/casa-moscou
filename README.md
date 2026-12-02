# CASA MOSCOU — Site e cardápio digital

Site gastronômico da Casa Moscou: página inicial, cardápio digital vindo do banco de dados (Supabase/PostgreSQL), carrinho de compras e finalização do pedido pelo WhatsApp.

**Tecnologias:** React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · Motion (Framer Motion) · Lucide Icons · Supabase (PostgreSQL + API REST) · Zod · Vitest

---

## 1. Executar o projeto

Requisitos: Node.js 20 ou superior.

```bash
npm install
cp .env.example .env.local   # e preencha (ver seção 3)
npm run dev                  # http://localhost:5173
```

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Checagem de tipos + build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |
| `npm test` | Testes unitários (carrinho, cálculos, WhatsApp, validação, segurança da chave) |
| `npm run lint` | Linter |
| `npm run generate:art` | Regenera as ilustrações SVG dos produtos |

## 2. Banco de dados (Supabase)

Os arquivos SQL estão em `supabase/migrations/`:

| Arquivo | Conteúdo |
|---|---|
| `20261202000100_schema.sql` | Tabelas `categories` e `products`, índices, RLS, políticas e permissões |
| `20261202000200_seed_menu.sql` | Cardápio oficial (categorias, produtos e preços) |

### Tabelas

**categories:** `id` (uuid), `slug`, `name`, `description`, `display_order`, `created_at`

**products:** `id` (uuid), `slug`, `name`, `description`, `price`, `category_id` (FK → categories), `image_url`, `available`, `display_order`, `created_at`

- `price` **NULL** significa "preço ainda não informado". O site mostra **"Consultar preço"** e o carrinho **bloqueia** a finalização do pedido com esse item. Hoje isso vale para a **Banana Caramelizada**.
- Validações no próprio banco: preço maior que zero, `image_url` só aceita `https://` ou caminho local `/...`, limites de tamanho de texto.

### Configurar em um projeto novo

1. Crie um projeto em <https://supabase.com/dashboard>.
2. Abra **SQL Editor** e execute, nesta ordem, `20261202000100_schema.sql` e `20261202000200_seed_menu.sql`. Os dois arquivos podem ser executados de novo sem duplicar dados.
   - Com a CLI do Supabase: `supabase link --project-ref SEU_REF` e depois `supabase db push`.
3. Em **Project Settings → API**, copie a **Project URL** e a **Publishable key** (ou a chave legada **anon**) para o `.env.local`.

> Já existe um projeto criado e populado: **casa-moscou** (`eawoalhtbllkxcjbrjcl`, região São Paulo). Os dois arquivos SQL acima já foram aplicados nele.

### Gerenciar o cardápio

Use o **Table Editor** do Supabase (o site lê os dados direto do banco, sem precisar publicar de novo):

```sql
-- Informar o preço da Banana Caramelizada (troque <VALOR> pelo preço oficial, ex.: 18.00)
update public.products set price = <VALOR> where slug = 'banana-caramelizada';

-- Marcar um produto como indisponível
update public.products set available = false where slug = 'churros';

-- Trocar a ilustração por uma fotografia oficial
update public.products set image_url = 'https://.../churros.jpg' where slug = 'churros';
```

Para hospedar as fotos oficiais, você pode usar o **Supabase Storage** (bucket público `products`) e colar a URL pública em `image_url`.

## 3. Variáveis de ambiente

Arquivo `.env.local` (fica fora do git; o modelo está em `.env.example`):

| Variável | Obrigatória | Descrição |
|---|---|---|
| `VITE_SUPABASE_URL` | sim | URL do projeto, ex.: `https://xxxx.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | sim | Chave **pública** (`sb_publishable_...` ou a legada `anon`) |

Na hospedagem (Vercel, Netlify, Cloudflare Pages etc.), cadastre as mesmas variáveis no painel do provedor. Comando de build: `npm run build`. Pasta publicada: `dist`.

⚠️ **Nunca** use a chave `service_role` / `sb_secret_...` no frontend. O app **recusa iniciar** se detectar uma chave secreta (`src/lib/env.ts`).

## 4. API

O site usa a **API REST integrada do Supabase** (PostgREST) pelo cliente `@supabase/supabase-js`. As funções ficam em `src/services/menuApi.ts`. Toda resposta é validada com Zod antes de chegar à interface.

| Função | Uso |
|---|---|
| `getCategories()` | Consultar categorias (ordenadas) |
| `getProducts()` | Consultar todos os produtos |
| `getProductsByCategory(categoryId)` | Buscar produtos por categoria |
| `getProductById(id)` | Buscar um produto pelo ID |
| `getProductPrices(ids?)` | Consultar preços |
| `getProductAvailability(ids?)` | Consultar disponibilidade |

Erros chegam como `MenuApiError` com `kind` igual a `config`, `network`, `validation` ou `not_found`. A interface mostra uma mensagem amigável e o botão "Tentar novamente".

Equivalentes em HTTP puro, para testes:

```bash
URL=https://eawoalhtbllkxcjbrjcl.supabase.co/rest/v1
KEY=<publishable key>
curl "$URL/categories?select=*&order=display_order" -H "apikey: $KEY"
curl "$URL/products?select=*&order=display_order" -H "apikey: $KEY"
curl "$URL/products?category_id=eq.<uuid>" -H "apikey: $KEY"
curl "$URL/products?id=eq.<uuid>" -H "apikey: $KEY"
curl "$URL/products?select=id,name,price" -H "apikey: $KEY"
curl "$URL/products?select=id,name,available" -H "apikey: $KEY"
```

## 5. Segurança

- **RLS** ativado em `categories` e `products`.
- Políticas que liberam **apenas SELECT** para `anon` e `authenticated`. Não existe política de escrita.
- `INSERT/UPDATE/DELETE` revogados para os papéis públicos. Escrita só pelo painel do Supabase ou pela `service_role` no servidor.
- Testado no banco com o papel `anon`: a leitura funciona; UPDATE, INSERT e DELETE retornam `permission denied`. O Security Advisor do Supabase não aponta nenhum problema.
- O frontend valida as variáveis de ambiente, valida os dados recebidos, aceita apenas URLs de imagem `https://` ou locais e sanitiza o carrinho salvo no navegador.
- O banco não guarda nenhum dado pessoal (não há cadastro de clientes nem pagamentos).

## 6. Configuração do site (contato, WhatsApp)

Tudo fica em **um único arquivo**: `src/config/site.ts`.

```ts
whatsappNumber: '',      // ex. de formato: '55' + DDD + número, só dígitos
instagramHandle: '',     // usuário sem @
address: [],             // linhas do endereço
openingHours: [],        // [{ days: '...', hours: '...' }]
```

- **WhatsApp não configurado:** o carrinho avisa e o botão "Finalizar pelo WhatsApp" fica desativado. Ao preencher o número, o botão abre `wa.me` com a mensagem pronta (produtos, quantidades, preços e total).
- Instagram, endereço e horários vazios aparecem como "Informação em breve". Nada é inventado.
- O texto da seção "A Casa" é institucional e neutro (`src/components/sections/About.tsx`). Substitua pela apresentação oficial quando houver.

## 7. Imagens dos produtos

As imagens atuais são **ilustrações vetoriais exclusivas** (`public/images/products/*.svg`, geradas por `scripts/generate-art.mjs`). Cada produto tem a sua, e elas mostram apenas o que consta na descrição oficial. São provisórias: para usar as **fotografias oficiais**, basta atualizar `products.image_url` no banco (seção 2). As ilustrações do hero e da seção "A Casa" são estáticas e ficam em `Hero.tsx` e `About.tsx`.

## 8. Estrutura

```
src/
  config/site.ts            ← contatos e WhatsApp (arquivo único)
  lib/                      ← supabase, env, carrinho, WhatsApp, formatação (+ testes)
  services/menuApi.ts       ← API do cardápio (+ testes)
  context/                  ← estado do carrinho (persistido no localStorage)
  hooks/                    ← useMenu, useLockBody
  components/
    layout/                 ← Header, menu mobile, IntroLoader, ScrollProgress, Footer
    sections/               ← Hero, Marquee, MenuSection, About, Contact
    menu/                   ← ProductCard, ProductImage
    cart/                   ← CartDrawer, CartFeedback (aviso + barra mobile)
    ui/                     ← Button, Logo, Reveal, SectionHeading, ícones
supabase/migrations/        ← SQL do banco
scripts/generate-art.mjs    ← gerador das ilustrações
```

## 9. Animações e acessibilidade

As animações usam Motion: abertura com monograma, revelação de títulos palavra por palavra, imagens com efeito de cortina, parallax discreto, cards com hover e microinterações, menu mobile com abertura circular, carrinho em gaveta e barra de progresso de rolagem.

Com a preferência **"reduzir movimento"** ativada no sistema, a abertura é pulada e as animações de deslocamento são desligadas (`MotionConfig reducedMotion="user"`). O site também tem navegação por teclado, foco visível, Esc para fechar painéis, foco preso dentro do carrinho, link "pular para o cardápio" e alvos de toque de pelo menos 44 px.
