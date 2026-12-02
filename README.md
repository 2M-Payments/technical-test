# Technical Test

Aplicação para gerenciar produtos e localidades, desenvolvida como parte de um
teste técnico. Tem duas partes:

- **backend**: API REST com autenticação por e-mail e senha, CRUD de produtos e
  localidades, vínculo do usuário com localidades e atualização do próprio
  perfil.
- **frontend**: aplicação React com login, cadastro e as telas de produtos,
  localidades e conta.

## Tecnologias

| Parte | Tecnologias |
| --- | --- |
| Backend | Node.js 20.19+ ou 22.12+, TypeScript, Express 5, MySQL 8, TypeORM, Zod, Better Auth, Swagger/OpenAPI, Rspack |
| Frontend | React 19, TypeScript, Rsbuild, React Router, Axios, Ant Design (tema claro), Tailwind CSS, Valtio |
| Testes e qualidade | Rstest, Rslint |
| Infraestrutura | Docker Compose, nginx |

## Estrutura

```text
.
├── backend/             # API, migrações, seed e testes
├── frontend/            # Aplicação React, configuração do nginx e testes
├── docs/INSTRUCTIONS.md # Requisitos originais do teste
└── docker-compose.yaml  # MySQL, API e frontend (nginx)
```

## Executar com Docker

É a forma mais rápida de iniciar a aplicação. O Docker Compose:

- cria o banco MySQL;
- compila a API e executa automaticamente as migrações de autenticação e do banco;
- compila o frontend e o serve com nginx.

Cada serviço só sobe depois que o anterior passa no healthcheck.

```bash
docker compose up --build
```

Após a inicialização:

| Serviço | Endereço |
| --- | --- |
| Aplicação | `http://localhost:8080` |
| API | `http://localhost:3000` |
| Documentação interativa | `http://localhost:3000/api/docs` |
| Especificação OpenAPI | `http://localhost:3000/api/openapi.json` |
| Health check da API | `http://localhost:3000/health` |
| MySQL | `localhost:3306` (usuário `root`, senha `root`) |

Para criar dados de exemplo:

```bash
docker compose exec backend node dist/seed.js
```

Para encerrar os serviços:

```bash
docker compose down
```

> Os dados do MySQL são mantidos no volume `mysql_data`. Para removê-los também, execute `docker compose down -v`.

### Como o frontend é servido

O frontend é servido pelo nginx, cuja configuração está em
`frontend/nginx/default.conf.template`. O nginx repassa `/api` para o backend,
então o navegador fala só com `http://localhost:8080` e o cookie de sessão do
Better Auth fica no mesmo domínio, sem CORS. Por isso, no compose,
`BETTER_AUTH_URL` é `http://localhost:8080` e esse endereço está em
`TRUSTED_ORIGINS`. Se publicar a aplicação em outro endereço, ajuste as duas
variáveis.

- O nginx devolve `index.html` para as rotas do React (`/products`, `/account`…).
- Os arquivos em `/static` têm nome com hash e ficam em cache por um ano.
- `index.html` é sempre revalidado.
- `GET /healthz` é o healthcheck do container.
- O destino do proxy vem de `API_UPSTREAM` (padrão `http://backend:3000`).
- A URL da API embutida no build vem do argumento `PUBLIC_API_URL` (padrão `/api`).

## Executar localmente

### Pré-requisitos

- Node.js 20.19+ ou 22.12+
- pnpm 12
- MySQL 8 em execução (o serviço `mysql` do compose serve: `docker compose up -d mysql`)

### Backend

```bash
cd backend
cp .env.example .env
pnpm install
```

Edite o arquivo `backend/.env` com as credenciais do seu MySQL:

| Variável | Descrição | Exemplo |
| --- | --- | --- |
| `DB_HOST` | Host do MySQL | `localhost` |
| `DB_PORT` | Porta do MySQL | `3306` |
| `DB_USERNAME` | Usuário do banco | `root` |
| `DB_PASSWORD` | Senha do banco | `sua-senha` |
| `DB_DATABASE` | Nome do banco | `technical_test` |
| `PORT` | Porta HTTP da API | `3000` |
| `BETTER_AUTH_URL` | URL pública da API | `http://localhost:3000` |
| `BETTER_AUTH_SECRET` | Segredo de no mínimo 32 caracteres | `openssl rand -base64 32` |
| `TRUSTED_ORIGINS` | Origens do frontend, separadas por vírgula, liberadas no CORS e no Better Auth (opcional) | `http://localhost:5173` |

Crie o banco configurado, aplique as migrações e inicie o servidor em modo de desenvolvimento:

```bash
pnpm build
pnpm auth:migrate
pnpm db:migrate
pnpm dev
```

O comando `pnpm dev` recompila o projeto e reinicia o processo da API ao detectar alterações.

### Dados de exemplo

Depois das migrações, popule o banco com:

```bash
pnpm build
pnpm db:seed
```

O seed pode ser executado mais de uma vez sem duplicar dados:

| Entidade | O que é criado |
| --- | --- |
| Localidades | 15 cidades brasileiras geradas com Faker; nomes já existentes são ignorados |
| Produtos | 30 produtos gerados com Faker, apenas se a tabela estiver vazia |

Os dados são gerados com Faker usando uma semente fixa, então cada execução
produz os mesmos registros.

### Frontend

Com a API rodando em `http://localhost:3000`:

```bash
cd frontend
cp .env.example .env
pnpm install
pnpm dev
```

O app abre em `http://localhost:5173`. As variáveis do frontend são:

| Variável | Onde | Descrição | Padrão |
| --- | --- | --- | --- |
| `PUBLIC_API_URL` | `frontend/.env` | URL da API vista pelo navegador | `/api` |
| `API_PROXY_TARGET` | ambiente do `pnpm dev` | Para onde o servidor de desenvolvimento repassa `/api` | `http://localhost:3000` |

Com o padrão `/api`, o servidor de desenvolvimento repassa as chamadas para a
API, e o cookie de sessão fica no mesmo domínio. Para chamar a API direto,
defina `PUBLIC_API_URL=http://localhost:3000/api` e inclua
`http://localhost:5173` em `TRUSTED_ORIGINS` no backend.

## Scripts

### Backend

Execute os comandos abaixo dentro de `backend/`.

| Comando | Descrição |
| --- | --- |
| `pnpm dev` | Inicia a API em modo de desenvolvimento com recarga automática |
| `pnpm build` | Gera os arquivos de produção em `dist/` |
| `pnpm start` | Inicia a versão compilada |
| `pnpm db:migrate` | Executa as migrações de produtos e localidades |
| `pnpm auth:migrate` | Executa as migrações do Better Auth |
| `pnpm db:seed` | Popula o banco com localidades e produtos de exemplo |
| `pnpm test` | Executa os testes unitários |
| `pnpm test:cov` | Executa os testes com relatório de cobertura |
| `pnpm check` | Executa a verificação de tipos |
| `pnpm lint` | Executa o linter |
| `pnpm format` | Formata o código |

Os comandos `db:migrate`, `auth:migrate`, `db:seed` e `start` usam os arquivos
compilados; execute `pnpm build` antes deles quando necessário. O teste da
especificação OpenAPI lê `dist/swagger.json`, gerado pelo build.

### Frontend

Execute os comandos abaixo dentro de `frontend/`.

| Comando | Descrição |
| --- | --- |
| `pnpm dev` | Inicia o servidor de desenvolvimento |
| `pnpm build` | Gera os arquivos de produção em `dist/` |
| `pnpm preview` | Serve localmente o build de produção |
| `pnpm test` | Executa os testes unitários |
| `pnpm test:watch` | Executa os testes em modo de observação |
| `pnpm lint` | Executa o linter |

## Frontend

### Telas

| Rota | Tela |
| --- | --- |
| `/sign-in` e `/sign-up` | Login e cadastro com e-mail e senha. Quem já está logado é levado para os produtos. |
| `/products` | Tabela paginada no servidor (10, 20, 50 ou 100 por página), com busca por nome ou descrição, ordenação pelos cabeçalhos Nome, Preço, Status e Criado em, e coluna de descrição. Cria e edita produtos em um modal e exclui um produto ou vários selecionados. |
| `/localities` | Lista as localidades por nome; cria, renomeia e exclui. |
| `/account` | Nome, e-mail (somente leitura) e localidades do usuário, salvos no mesmo formulário. |

As telas internas exigem sessão. Quando a API responde `401`, por exemplo
porque a sessão de 30 minutos expirou, o app volta para o login e limpa os
dados carregados.

### Estrutura

```text
frontend/src/
├── components/   # Componentes visuais por domínio: só renderizam o que o hook entrega
├── hooks/        # Lógica de cada tela e componente, por domínio (auth, account, products, localities, layout, common)
├── contexts/     # Context API para estado simples (sessão do usuário)
├── stores/       # Valtio para estado complexo (produtos, localidades e localidades do usuário)
├── pages/        # Uma página por rota
├── services/     # Cliente Axios e chamadas à API
├── types/        # Contratos da API
├── utils/        # Formatação e tratamento de erros
├── tests/        # Testes unitários, espelhando a estrutura de src/
├── routes.ts     # Caminhos das rotas
├── AppRoutes.tsx # Definição das rotas públicas e protegidas
├── theme.ts      # Tema do Ant Design (modo claro)
└── App.tsx       # Providers: Ant Design, roteador e autenticação
```

- Os componentes não têm lógica: cada um recebe de um hook o que precisa
  renderizar.
- A sessão fica em um Context. Listas, paginação, seleção e filtros ficam em
  stores do Valtio.
- Os imports usam o alias `~/` para `src/`.
- Os estilos do Ant Design ficam na camada CSS `antd`, entre o reset do
  Tailwind e as classes utilitárias, para que as classes do Tailwind possam
  ajustar os componentes.

## Endpoints

Todas as rotas de produtos e localidades exigem uma sessão ativa (cookie emitido pelo login); sem ela, a API responde `401`.

### Produtos

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/products` | Lista produtos com paginação, busca e ordenação |
| `POST` | `/api/products` | Cria um produto |
| `GET` | `/api/products/:id` | Busca um produto pelo ID |
| `PATCH` | `/api/products/:id` | Atualiza um produto |
| `DELETE` | `/api/products/:id` | Remove um produto |
| `POST` | `/api/products/bulk` | Cria até 100 produtos por requisição |
| `DELETE` | `/api/products/bulk` | Remove até 100 produtos por ID |

Parâmetros aceitos por `GET /api/products`:

| Parâmetro | Padrão | Descrição |
| --- | --- | --- |
| `page` | `1` | Página atual |
| `limit` | `20` | Itens por página, entre 1 e 100 |
| `search` | — | Busca em nome e descrição |
| `sortBy` | `createdAt` | `createdAt`, `updatedAt`, `name`, `price` ou `enabled` (empates são desfeitos pelo ID) |
| `sortOrder` | `DESC` | `ASC` ou `DESC` |

Exemplos (com o cookie de sessão salvo em `cookies.txt`):

```bash
# Entrar e guardar o cookie de sessão
curl -c cookies.txt -X POST http://localhost:3000/api/auth/sign-in/email \
  -H 'Content-Type: application/json' \
  -d '{ "email": "ada@example.com", "password": "password1234" }'

# Criar um produto
curl -b cookies.txt -X POST http://localhost:3000/api/products \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "Fone sem fio",
    "description": "Fone com cancelamento de ruído",
    "price": 299.90,
    "enabled": true
  }'

# Listar produtos
curl -b cookies.txt 'http://localhost:3000/api/products?page=1&limit=20&search=fone'

# Atualizar um produto
curl -b cookies.txt -X PATCH http://localhost:3000/api/products/1 \
  -H 'Content-Type: application/json' \
  -d '{ "price": 279.90 }'

# Remover um produto
curl -b cookies.txt -X DELETE http://localhost:3000/api/products/1
```

### Localidades

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/localities` | Lista todas as localidades |
| `POST` | `/api/localities` | Cria uma localidade |
| `GET` | `/api/localities/:id` | Busca uma localidade pelo ID |
| `PATCH` | `/api/localities/:id` | Atualiza uma localidade |
| `DELETE` | `/api/localities/:id` | Remove uma localidade |

### Autenticação

As rotas de autenticação são disponibilizadas pelo Better Auth:

| Método | Rota | Descrição |
| --- | --- | --- |
| `POST` | `/api/auth/sign-up/email` | Cria uma conta com e-mail e senha |
| `POST` | `/api/auth/sign-in/email` | Inicia uma sessão |
| `GET` | `/api/auth/get-session` | Retorna a sessão atual |
| `POST` | `/api/auth/sign-out` | Encerra a sessão atual |

As sessões expiram 30 minutos após o login e não são renovadas automaticamente; depois disso é preciso entrar novamente.

Consulte os formatos de requisição e resposta na documentação Swagger.

### Dados do usuário

`PATCH /api/users/me` atualiza o nome do usuário autenticado e responde com o
usuário atualizado. Não aceita outros campos: e-mail e senha mudam pelos
endpoints do Better Auth, e as localidades pelos endpoints de
`/api/users/me/localities`, descritos abaixo.

```bash
curl -b cookies.txt -X PATCH http://localhost:3000/api/users/me \
  -H 'Content-Type: application/json' \
  -d '{ "name": "Ada Lovelace" }'
```

A tela **Minha conta** do frontend (`/account`) edita o nome e as
localidades no mesmo formulário. Ao salvar, envia só o que mudou: o nome para
`PATCH /api/users/me` e as localidades para `POST` e `DELETE
/api/users/me/localities`.

### Localidades do usuário

Usuários autenticados podem consultar, adicionar e remover suas localidades
pelos endpoints abaixo. A sessão atual é identificada pelo cookie do Better
Auth; não é possível informar ou alterar o ID de outro usuário.

| Método | Rota | Descrição |
| --- | --- | --- |
| `GET` | `/api/users/me/localities` | Lista as localidades do usuário autenticado |
| `POST` | `/api/users/me/localities` | Adiciona localidades ao usuário autenticado |
| `DELETE` | `/api/users/me/localities` | Remove localidades do usuário autenticado |

`POST` e `DELETE` recebem o mesmo corpo:

```json
{ "localityIds": [1, 2] }
```

Ambos respondem com a lista final de IDs vinculados ao usuário:
`{ "localityIds": [1, 2] }`. Adicionar uma localidade já vinculada ou remover
uma que não está vinculada não gera erro.

## Health

```bash
curl http://localhost:3000/health
```

Resposta esperada:

```json
{ "status": "ok" }
```

