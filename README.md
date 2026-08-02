# AutoFinance Web 🚀

AutoFinance é uma plataforma premium de curadoria e venda de veículos. O projeto é um monorepo simples com **frontend** (Vue 3) e **backend** (Node/Express + PostgreSQL) próprios, orquestrados via Docker.

## 🗺️ Arquitetura

```text
┌────────────────────┐        HTTP/JSON + multipart        ┌──────────────────────┐        SQL        ┌──────────────┐
│  Frontend (Vue 3)   │  ───────────────────────────────►  │  Backend (Express)    │  ─────────────►   │  PostgreSQL   │
│  Vite • :5173        │  ◄───────────────────────────────  │  :8080/api             │  ◄─────────────   │  (container)   │
└────────────────────┘                                      └──────────────────────┘                    └──────────────┘
                                                                        │
                                                                        ▼
                                                              /uploads (fotos dos anúncios,
                                                              volume Docker persistente)
```

- O **frontend** é uma SPA Vue que roda separado (`npm run dev`, fora do Docker).
- O **backend** e o **banco** rodam em containers via `docker-compose.yml`.
- Comunicação sempre por HTTP; não há SSR nem chamadas diretas do frontend ao banco.

## 🛠️ Stack

**Frontend** (`/`)
- Vue 3 (Composition API) + TypeScript
- Vue Router — navegação entre páginas (SPA)
- Pinia — estado global (favoritos, persistidos em `localStorage`)
- TailwindCSS — estilização utilitária, design clean/corporativo
- Axios — cliente HTTP para a API
- Lucide Icons, Vite

**Backend** (`/backend`)
- Node.js + Express + TypeScript
- Prisma ORM + PostgreSQL 16
- Multer — upload de imagens dos anúncios (armazenadas em disco/volume)
- Zod — validação de payloads
- Docker + Docker Compose

## 🏗️ Estrutura do Projeto

```text
site_autofinance/
├── src/                        # Frontend
│   ├── assets/                 # CSS global e imagens estáticas
│   ├── components/             # Componentes reutilizáveis
│   │   ├── Navbar.vue / SiteFooter.vue     # Layout (menu com dropdown, drawer mobile, rodapé)
│   │   ├── HeroSection.vue / SearchFilter.vue / CategoryGrid.vue   # Home: busca e categorias
│   │   ├── BentoGrid.vue / VehicleCard.vue / VehicleCardSkeleton.vue  # Grid e card de veículo
│   │   ├── BannerAd.vue / Services.vue / Partners.vue    # Seções institucionais/promocionais
│   │   └── LeadModal.vue        # Modal de contato (gera lead + link de WhatsApp)
│   ├── views/                  # Páginas roteadas
│   │   ├── Home.vue              # Home: hero, busca, categorias, estoque em destaque
│   │   ├── AdminVehicles.vue     # Painel: lista de anúncios (editar/excluir)
│   │   └── VehicleForm.vue       # Formulário de criar/editar anúncio (com upload de fotos)
│   ├── router/index.ts         # Definição das rotas
│   ├── stores/favorites.ts     # Store Pinia de favoritos (localStorage)
│   ├── services/api.ts         # Cliente Axios + tipos + chamadas à API
│   ├── App.vue                 # Layout raiz (Navbar + <router-view/> + Footer)
│   └── main.ts                 # Bootstrap (Vue + Pinia + Router)
│
├── backend/                    # Backend
│   ├── prisma/
│   │   ├── schema.prisma        # Modelos Vehicle e Lead
│   │   ├── migrations/          # Migração inicial (SQL)
│   │   └── seed.ts              # Popula ~9 veículos de exemplo (idempotente)
│   ├── src/
│   │   ├── app.ts               # Configuração do Express (CORS, rotas, estáticos)
│   │   ├── index.ts             # Entry point (sobe o servidor HTTP)
│   │   ├── routes/              # vehicles.routes.ts, leads.routes.ts
│   │   ├── controllers/         # Lógica de cada endpoint
│   │   ├── schemas/             # Validação Zod (vehicle.schema.ts, lead.schema.ts)
│   │   ├── middleware/          # upload.ts (Multer), errorHandler.ts
│   │   └── lib/prisma.ts        # Instância singleton do PrismaClient
│   ├── uploads/                 # Fotos enviadas (volume Docker em produção)
│   ├── Dockerfile
│   └── .env.example
│
├── docker-compose.yml           # Serviços db (Postgres) + api (Node)
├── .env                         # Config do frontend (VITE_API_BASE_URL)
└── vite.config.ts / tailwind.config.js / tsconfig*.json
```

## 🖥️ Frontend em detalhe

### Rotas (`src/router/index.ts`)

| Rota | View | Descrição |
|---|---|---|
| `/` | `Home.vue` | Hero, busca/filtros, categorias, grid "Carros em Destaque", banners, serviços, parceiros |
| `/anuncios` | `AdminVehicles.vue` | Lista todos os anúncios com ações de editar/excluir |
| `/anuncios/novo` | `VehicleForm.vue` | Cria um novo anúncio |
| `/anuncios/:id/editar` | `VehicleForm.vue` | Edita um anúncio existente (mesmo componente, modo edição) |

### Fluxos principais

- **Busca/filtros da Home**: `SearchFilter.vue` e `CategoryGrid.vue` alteram estado local em `Home.vue` (texto, marca, preço máximo, categoria), que filtra a lista de veículos já carregada da API — sem nova requisição a cada filtro.
- **Favoritos**: `useFavoritesStore()` (Pinia) guarda os IDs favoritados em `localStorage`; usado pelo `VehicleCard.vue` e pelo contador no `Navbar.vue`.
- **Contato/lead**: clicar em um card abre `LeadModal.vue`, que envia `POST /api/leads` e redireciona para o link de WhatsApp retornado pela API.
- **Cadastro de anúncio**: `VehicleForm.vue` monta um `FormData` (dados do veículo + arquivos de imagem) e chama `vehicleService.create` ou `.update` em `services/api.ts`.

### `src/services/api.ts`

Único ponto de integração com o backend. Exporta:
- Tipos `Vehicle`, `VehicleFormInput`, `Lead`, `BodyType`, `VehicleStatus`.
- `vehicleService`: `getAll(params?)`, `getById(id)`, `create(input)`, `update(id, input)`, `remove(id)`.
- `leadService.submit(lead)`.

A `baseURL` do Axios vem de `import.meta.env.VITE_API_BASE_URL` (definida no `.env` da raiz), com fallback para `/api`.

### Scripts (`package.json` da raiz)

```bash
npm run dev       # servidor de desenvolvimento (Vite)
npm run build     # type-check (vue-tsc) + build de produção
npm run preview   # serve o build de produção localmente
```

## 🔌 Backend em detalhe

### Modelo de dados (`backend/prisma/schema.prisma`)

**Vehicle**: `id, make, model, year, price, mileage, fuelType, transmission, color, description, images (string[]), status (AVAILABLE | RESERVED | SOLD), bodyType (SUV | Hatch | Sedan | Picape | Premium | Motos | Híbridos | Antigos), location, highlights (string[]), createdAt, updatedAt`

**Lead**: `id, name, phone, origin?, vehicleId? (FK → Vehicle), createdAt`

### Endpoints (`http://localhost:8080/api`)

| Método | Rota | Body / Query | Descrição |
|---|---|---|---|
| `GET` | `/vehicles` | query: `make`, `bodyType`, `status`, `q`, `maxPrice` | Lista veículos (mais recentes primeiro) |
| `GET` | `/vehicles/:id` | — | Detalhe de um veículo |
| `POST` | `/vehicles` | `multipart/form-data`: campos do veículo + `images` (1–10 arquivos) | Cria anúncio. `highlights` aceita string separada por vírgula |
| `PUT` | `/vehicles/:id` | `multipart/form-data` (campos parciais) | Atualiza anúncio. Enviar `images` **substitui todas** as fotos atuais |
| `DELETE` | `/vehicles/:id` | — | Remove o anúncio |
| `POST` | `/leads` | JSON: `{ name, phone, vehicleId?, origin? }` | Cria lead e retorna `{ lead, whatsappLink }` (número escolhido em round-robin entre `WHATSAPP_NUMBERS`) |
| `GET` | `/leads` | — | Lista leads recebidos (com o veículo relacionado) |
| `GET` | `/health` | — | Health check (`{ status: "ok" }`) |

Uploads ficam acessíveis publicamente em `/uploads/<arquivo>`. Erros seguem o formato `{ message, errors? }` (validação Zod detalha `path`/`message` por campo).

### Variáveis de ambiente (`backend/.env.example`)

| Variável | Uso |
|---|---|
| `DATABASE_URL` | Connection string do PostgreSQL |
| `PORT` | Porta da API (padrão `8080`) |
| `CORS_ORIGIN` | Origens extras permitidas (além de qualquer `localhost:*`), separadas por vírgula — usado em produção |
| `UPLOAD_DIR` | Pasta onde as imagens são salvas (padrão `uploads`) |
| `WHATSAPP_NUMBERS` | Números em E.164 separados por vírgula, usados em round-robin nos leads |

> Em desenvolvimento, o CORS já aceita automaticamente qualquer porta `http://localhost:*` (o Vite às vezes muda de porta se a padrão estiver ocupada), então normalmente não é preciso mexer em `CORS_ORIGIN`.

### Scripts (`backend/package.json`)

```bash
npm run dev                 # servidor com hot-reload (tsx)
npm run build                # compila TypeScript para dist/
npm run start                 # roda o build (dist/index.js)
npm run prisma:generate       # gera o Prisma Client
npm run prisma:migrate:dev    # cria/aplica migração em desenvolvimento
npm run prisma:migrate        # aplica migrações existentes (usado em produção/Docker)
npm run prisma:seed           # popula os veículos de exemplo (idempotente)
npm run db:setup              # migrate + seed em um comando
```

## 🚀 Como rodar

### 1. Backend + banco de dados (Docker)

Pré-requisito: Docker Desktop instalado e em execução.

```bash
docker compose up -d --build
```

Isso sobe dois serviços:
- **db**: PostgreSQL 16, com volume persistente (sem porta publicada no host — não conflita com Postgres local).
- **api**: Node/Express, que aplica as migrações e roda o seed automaticamente (popula ~9 veículos de exemplo na primeira execução) antes de subir em `http://localhost:8080`.

```bash
docker compose logs -f api   # acompanhar logs
docker compose down          # parar (dados do Postgres e fotos continuam nos volumes)
docker compose down -v       # parar E apagar os volumes (perde dados/fotos)
```

Variáveis opcionais lidas pelo `docker-compose.yml` (`CORS_ORIGIN`, `WHATSAPP_NUMBERS`) podem ser definidas em um `.env` na raiz do projeto.

> **Rodando sem Docker?** Copie `backend/.env.example` para `backend/.env`, aponte `DATABASE_URL` para um Postgres local e rode, dentro de `backend/`: `npm install && npm run prisma:migrate:dev && npm run dev`.

### 2. Frontend

```bash
npm install     # inclui vue-router, adicionado recentemente
npm run dev
```

Acesse `http://localhost:5173` (ou a porta que o Vite indicar no terminal). O `.env` da raiz já aponta `VITE_API_BASE_URL` para `http://localhost:8080/api`.

## 📢 Cadastrando anúncios

- `/anuncios` — painel com todos os anúncios cadastrados (editar/excluir).
- `/anuncios/novo` — formulário para criar um novo anúncio (dados do veículo + upload de fotos).
- `/anuncios/:id/editar` — edição de um anúncio existente.

Esses links aparecem no menu (desktop e mobile) e no rodapé do site.

> ⚠️ **Sem autenticação por enquanto**: essas rotas ficam acessíveis para qualquer pessoa com o link, por decisão explícita para esta primeira versão. Antes de divulgar o site publicamente, recomendo adicionar um login simples protegendo `/anuncios*` — posso implementar quando quiser.

## 🩺 Troubleshooting

**"Não foi possível carregar o estoque" no site** — a API não respondeu. Confira:
1. Os containers estão de pé? `docker compose ps` (ambos devem estar `Up`/`healthy`).
2. A API responde? Abra `http://localhost:8080/health` no navegador — deve retornar `{"status":"ok"}`. Se não abrir, veja `docker compose logs api`.
3. Se o `/health` funciona mas a Home continua com erro, veja o console do navegador (F12) — geralmente é CORS ou a porta errada em `VITE_API_BASE_URL`.

**`Bind for 0.0.0.0:XXXX failed: port is already allocated`** — outra coisa já está usando a porta (Postgres local, outro projeto Docker, etc.). O `db` não publica porta no host por padrão justamente para evitar isso; se o conflito for na `8080` (API), pare o processo que a está usando ou troque o mapeamento `8080:8080` no `docker-compose.yml`.

Se o erro de porta persistir mesmo após liberar a porta, geralmente é container de tentativa anterior que ficou preso:
```bash
docker compose down --remove-orphans
docker ps -a            # confira se sobrou algum container site_autofinance-*
docker compose up -d --build
```
Se ainda assim falhar, reinicie o Docker Desktop (problema conhecido no Windows/WSL2 após falha de rede do container).

Sempre rode `docker compose` a partir da **raiz do projeto** (`site_autofinance/`, onde está o `docker-compose.yml`), não de dentro de `backend/`.

**`npm audit` mostrando vulnerabilidades** — rode `npm audit fix` (sem `--force`); as correções ficam dentro das versões já permitidas pelo `package.json`, então não deve quebrar nada.

## 🎨 Estética Visual

Design clean e corporativo, inspirado em referências do setor automotivo (Webmotors):
- Paleta neutra (zinc) com vermelho de marca como destaque.
- Cards com sombras suaves e cantos arredondados.
- Totalmente responsivo, do celular ao desktop.

## 🔭 Próximos passos sugeridos

- Autenticação simples para `/anuncios*`.
- Página de detalhe de veículo com rota própria e galeria de fotos.
- Paginação/scroll infinito no estoque quando o volume de anúncios crescer.

---
© 2026 AutoFinance Veículos. Experiência Premium Garantida.
