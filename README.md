# Produtos API

> API REST com arquitetura MVC | Node.js + Express + PostgreSQL (Supabase)
> Bootcamp: Arquiteto(a) de Software — Desafio Final

---

## Arquitetura

A aplicação segue o padrão **MVC (Model-View-Controller)**, adaptado para APIs REST:

| Camada | Responsabilidade |
|---|---|
| **Model** | Define a entidade de domínio e cria a tabela no banco |
| **Repository** | Toda comunicação com o banco de dados (queries SQL) |
| **Service** | Lógica de negócio, validações e regras de domínio |
| **Controller** | Recebe requisições HTTP e retorna respostas JSON |
| **Routes** | Mapeamento de URLs para métodos do Controller |

---

## Estrutura de Pastas

```
produtos-api/
├── src/
│   ├── config/
│   │   └── database.js        # Configuração do pool de conexão PostgreSQL
│   ├── model/
│   │   └── Produto.js         # Entidade de domínio + criação da tabela
│   ├── repository/
│   │   └── ProdutoRepository.js  # Queries SQL (CRUD + buscas)
│   ├── service/
│   │   └── ProdutoService.js  # Lógica de negócios e validações
│   ├── controller/
│   │   └── ProdutoController.js  # Orquestra requisição → serviço → resposta
│   ├── routes/
│   │   └── produtoRoutes.js   # Mapeamento de rotas HTTP
│   └── server.js              # Entry point da aplicação
├── .env                       # Variáveis de ambiente (não versionar!)
├── .env.example               # Modelo de variáveis de ambiente
├── .gitignore
├── package.json
└── README.md
```

---

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/produtos` | Retorna todos os produtos |
| `GET` | `/produtos/contar` | Retorna a contagem total |
| `GET` | `/produtos/:id` | Retorna produto pelo ID |
| `GET` | `/produtos/nome/:nome` | Busca produtos pelo nome |
| `POST` | `/produtos` | Cria um novo produto |
| `PUT` | `/produtos/:id` | Atualiza um produto |
| `DELETE` | `/produtos/:id` | Remove um produto |

---

## Modelo de Dados

```json
{
  "id": 1,
  "nome": "Notebook Dell XPS",
  "descricao": "Notebook premium com Intel Core i7",
  "preco": 7999.90,
  "categoria": "Eletrônicos",
  "estoque": 15,
  "criado_em": "2026-01-01T00:00:00.000Z",
  "atualizado_em": "2026-01-01T00:00:00.000Z"
}
```

---

## Como Executar

### 1. Instale as dependências
```bash
npm install
```

### 2. Configure as variáveis de ambiente
```bash
cp .env.example .env

```

### 3. Inicie o servidor
```bash
npm start
#Para Desenvolvimento, usar:
npm run dev
```

---

## Exemplos de Uso

### Criar produto
```bash
curl -X POST http://localhost:3000/produtos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Teclado Mecânico","preco":349.90,"categoria":"Periféricos","estoque":50}'
```

### Listar todos
```bash
curl http://localhost:3000/produtos
```

### Buscar por nome
```bash
curl http://localhost:3000/produtos/nome/teclado
```

### Atualizar
```bash
curl -X PUT http://localhost:3000/produtos/1 \
  -H "Content-Type: application/json" \
  -d '{"nome":"Teclado Mecânico RGB","preco":399.90,"categoria":"Periféricos","estoque":45}'
```

### Deletar
```bash
curl -X DELETE http://localhost:3000/produtos/1
```

---

## 🛠️ Tecnologias

- **Node.js** — Runtime JavaScript
- **Express** — Framework web minimalista
- **PostgreSQL** — Banco de dados relacional
- **Supabase** — PostgreSQL gerenciado na nuvem
- **pg** — Driver PostgreSQL para Node.js
- **dotenv** — Gerenciamento de variáveis de ambiente
- **cors** — Middleware para Cross-Origin Resource Sharing
