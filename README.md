# API Connect

Uma API RESTful simples para gerenciamento de usuários, desenvolvida com Express.js.

## 📋 Objetivo

Fornecer endpoints básicos para criar, listar e buscar usuários através de uma API REST. Este projeto serve como base para aprender e demonstrar conceitos fundamentais de desenvolvimento de APIs com Node.js e Express.

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **Express.js** - Framework web minimalista
- **JavaScript (ES6+)** - Linguagem de programação

## 📦 Pré-requisitos

- Node.js (v14.0.0 ou superior)
- npm (v6.0.0 ou superior)

## 🚀 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/byannca-camargo/api-connect-byannca-camargo.git
cd api-connect-byannca-camargo
```

2. Instale as dependências:
```bash
npm install
```

## ▶️ Execução Local

Inicie o servidor:
```bash
npm start
```

ou

```bash
node server.js
```

O servidor rodará na porta **3000** por padrão. Você verá a mensagem:
```
Servidor rodando na porta 3000
```

## 📡 Endpoints da API

| Método | Endpoint | Descrição | Status |
|--------|----------|-----------|--------|
| POST | `/api/users` | Criar novo usuário | 201 |
| GET | `/api/users` | Listar todos os usuários | 200 |
| GET | `/api/users/:id` | Obter usuário por ID | 200 |

## 📝 Exemplos de Requisições

### 1. Criar Usuário
**Método:** `POST`  
**URL:** `http://localhost:3000/api/users`  
**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "nome": "João Silva",
  "email": "joao@example.com"
}
```

**Resposta (201 Created):**
```json
{
  "data": {
    "id": 1,
    "nome": "João Silva",
    "email": "joao@example.com"
  }
}
```

---

### 2. Listar Todos os Usuários
**Método:** `GET`  
**URL:** `http://localhost:3000/api/users`  

**Resposta (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "nome": "João Silva",
      "email": "joao@example.com"
    },
    {
      "id": 2,
      "nome": "Maria Santos",
      "email": "maria@example.com"
    }
  ]
}
```

---

### 3. Obter Usuário por ID
**Método:** `GET`  
**URL:** `http://localhost:3000/api/users/1`  

**Resposta (200 OK):**
```json
{
  "data": {
    "id": 1,
    "nome": "João Silva",
    "email": "joao@example.com"
  }
}
```

**Resposta (404 Not Found) - quando o usuário não existe:**
```json
{
  "error": "Usuário não encontrado"
}
```

---

## 🧪 Testando a API

Você pode usar ferramentas como [Postman](https://www.postman.com/) ou [Insomnia](https://insomnia.rest/) para testar os endpoints.

Ou utilize `curl` na linha de comando:

```bash
# Criar usuário
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"nome": "João Silva", "email": "joao@example.com"}'

# Listar usuários
curl http://localhost:3000/api/users

# Obter usuário por ID
curl http://localhost:3000/api/users/1
```

## 📂 Estrutura do Projeto

```
api-connect/
├── controllers/
│   └── connectController.js    # Controladores dos endpoints
├── data/
│   └── connectData.js          # Camada de dados (armazenamento em memória)
├── routes/
│   └── connectRoutes.js        # Definição das rotas
├── server.js                   # Arquivo principal do servidor
├── package.json                # Dependências do projeto
├── README.md                   # Este arquivo
└── .gitignore                  # Arquivos ignorados pelo Git
```

## 🔄 Estrutura de Pastas e Responsabilidades

- **`server.js`** - Inicializa o servidor Express e define middleware
- **`routes/`** - Define as rotas e associa aos controladores
- **`controllers/`** - Contém a lógica de negócio para cada endpoint
- **`data/`** - Gerencia o armazenamento de dados (atualmente em memória)

## ⚠️ Notas Importantes

- Os dados são armazenados em memória e serão perdidos quando o servidor for reiniciado
- Este é um projeto educacional e não deve ser usado em produção sem melhorias
- Para uso em produção, considere adicionar:
  - Banco de dados persistente (MongoDB, PostgreSQL, etc.)
  - Autenticação e autorização
  - Validação mais robusta de dados
  - Tratamento de erros mais completo
  - Testes automatizados

## 📄 Licença

Este projeto está disponível sob a licença MIT.

## 👨‍💻 Autor

**Byanna Camargo**

---

Desenvolvido com ❤️ usando Express.js
