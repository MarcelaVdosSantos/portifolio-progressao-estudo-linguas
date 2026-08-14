# Portfólio Progressão de Estudo de Línguas

API REST construída em Node.js com Express para gerenciar alunos, objetivos semanais de estudo e cálculo de progresso. A autenticação é feita com token JWT e os dados são armazenados em memória para facilitar testes e prototipagem.

## 📋 Funcionalidades

- ✅ Cadastro e login de aluno por e-mail e senha
- ✅ Cada aluno recebe um ID único
- ✅ Cadastro de até 7 objetivos semanais, um por dia da semana
- ✅ Objetivos organizados por pilares de estudo:
  - Leitura
  - Pronuncia
  - Vocabulário
  - Escrita
- ✅ Gerenciamento de status de objetivo:
  - Não iniciado
  - Concluído
  - Cancelado
- ✅ Objetivos cancelados não entram no cálculo de progresso
- ✅ Objetivos editáveis apenas no status "Não iniciado"
- ✅ Cálculo automático de progresso semanal e mensal
- ✅ Documentação interativa via Swagger/OpenAPI

## 🏗️ Arquitetura

O projeto segue uma arquitetura em camadas para facilitar manutenção e testes:

```
src/
├── app.js                 # Configuração da aplicação Express
├── server.js              # Ponto de entrada da aplicação
├── controllers/           # Controladores (lógica de requisição/resposta)
│   ├── authController.js
│   └── studentController.js
├── services/              # Serviços (lógica de negócio)
│   ├── authService.js
│   └── studentService.js
├── routes/                # Rotas da API
│   ├── authRoutes.js
│   └── studentRoutes.js
├── middleware/            # Middleware customizado
│   ├── authMiddleware.js  # Validação de autenticação
│   └── authorizeMiddleware.js
└── models/
    └── database.js        # Simulação de banco de dados em memória
```

## 🚀 Como executar

### Instalação

```bash
npm install
```

### Iniciar a API

```bash
npm start
```

A API estará disponível em `http://localhost:3000`

### Acessar a documentação interativa

```
http://localhost:3000/api/docs
```

### Executar os testes

```bash
npm test
```

## 📡 Endpoints da API

### Autenticação

- **POST** `/auth/register` - Registrar novo aluno
  - Body: `{ name, email, password }`
  - Response: `{ id, name, email }`
  
- **POST** `/auth/login` - Autenticar e obter token JWT
  - Body: `{ email, password }`
  - Response: `{ token }`

### Objetivos (requer Bearer token)

- **POST** `/students/{studentId}/objectives` - Criar novo objetivo
  - Body: `{ dayOfWeek, pillar, description }`
  - Headers: `Authorization: Bearer <token>`

- **GET** `/students/{studentId}/objectives` - Listar todos os objetivos
  - Headers: `Authorization: Bearer <token>`

- **PUT** `/students/{studentId}/objectives/{objectiveId}` - Editar objetivo
  - Body: `{ status, description }`
  - Headers: `Authorization: Bearer <token>`

### Progresso (requer Bearer token)

- **GET** `/students/{studentId}/progress/weekly` - Calcular progresso da semana
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ weeklyProgress: <number> }`

- **GET** `/students/{studentId}/progress/monthly?month=MM&year=YYYY` - Calcular progresso do mês
  - Query params: `month` (1-12), `year` (YYYY)
  - Headers: `Authorization: Bearer <token>`
  - Response: `{ monthlyProgress: <number> }`

## 🧪 Testes

O projeto inclui **26 testes de integração** completos para validar toda a API. Os testes cobrem:

```
test/
├── authRegister.test.js       # Testes de registro de usuário (2 testes)
├── authLogin.test.js          # Testes de autenticação (2 testes)
├── addObjective.test.js       # Testes de criação de objetivo (9 testes)
├── updateObjective.test.js    # Testes de atualização de objetivo (5 testes)
├── listObjectives.test.js     # Testes de listagem de objetivos (2 testes)
├── weeklyProgress.test.js     # Testes de progresso semanal (2 testes)
├── monthlyProgress.test.js    # Testes de progresso mensal (2 testes)
├── swagger.test.js            # Testes de documentação Swagger (1 teste)
├── notFound.test.js           # Testes de endpoints inválidos (1 teste)
└── helpers.js                 # Utilitários para testes
```

### Como executar os testes

**Opção 1: Comando direto**
```bash
npm test
```

**Opção 2: Scripts auxiliares (Windows)**
```bash
# No cmd ou PowerShell
run-tests.bat
```

**Opção 3: Scripts auxiliares (macOS/Linux)**
```bash
chmod +x run-tests.sh
./run-tests.sh
```

### Resultados esperados

Todos os **26 testes devem passar** com sucesso:

```
26 passing (379ms)
```

### Teste do Smoke

O smoke test valida rapidamente que a API está funcionando:

```bash
npm run test:smoke
```

Ou execute manualmente:
```bash
node smoke-test.js
```

O smoke test verifica:
- ✅ A aplicação inicia corretamente
- ✅ A rota `/api/docs/` responde com status 200
- ✅ Documentação Swagger está acessível

## 🔐 Autenticação e Autorização

- A autenticação é feita através de **JWT (JSON Web Token)**
- O token deve ser enviado no header da requisição: `Authorization: Bearer <token>`
- O middleware `authMiddleware.js` valida o token em requisições autenticadas
- O middleware `authorizeMiddleware.js` valida permissões específicas

## ✔️ Validação de Dados

O projeto implementa validação rigorosa de dados em todos os endpoints:

### Campos obrigatórios

- **Registro**: `name`, `email`, `password`
- **Login**: `email`, `password`
- **Objetivo**: `title`, `dayOfWeek`, `pillar`, `status`

### Validações de tipo

- `dayOfWeek` deve ser uma **string** (não número) com valores válidos: domingo, segunda, terça, quarta, quinta, sexta, sábado
- `pillar` deve ser uma **string** com valores: leitura, pronuncia, vocabulario, escrita
- `status` deve ser uma string com valores: Não iniciado, Concluído, Cancelado
- Validações de tipo garantem respostas de erro 400 em vez de 500

### Limites e restrições

- Máximo de **7 objetivos por semana** (um por dia)
- Objetivos só podem ser editados em status **"Não iniciado"**
- Emails devem ser **únicos** no sistema

## 💾 Armazenamento de Dados

- Todos os dados são armazenados **em memória** (`models/database.js`)
- **Dados são perdidos ao reiniciar o servidor**
- Ideal para desenvolvimento, testes e prototipagem
- Não recomendado para produção sem implementar um banco de dados real

## 📦 Dependências

### Dependências de Produção

- **express** ^4.18.2 - Framework web para construir APIs REST
- **jsonwebtoken** ^9.0.0 - Geração e validação de JWT para autenticação
- **swagger-ui-express** ^5.0.1 - Interface interativa da documentação OpenAPI
- **uuid** ^9.0.0 - Geração de IDs únicos para alunos e objetivos

### Dependências de Desenvolvimento

- **mocha** ^10.8.2 - Framework de testes
- **chai** ^4.5.0 - Biblioteca de assertions para testes
- **supertest** ^6.3.4 - Biblioteca para testar APIs HTTP

### Instalar todas as dependências

```bash
npm install
```

### Instalar apenas dependências de desenvolvimento

```bash
npm install --save-dev mocha chai supertest
```

## ✅ Validação Contínua (CI/CD)

O projeto inclui um workflow do GitHub Actions que valida automaticamente toda integração:

**Verificações executadas:**
- ✅ Instalação de dependências com `npm ci`
- ✅ Checagem da raiz do repositório
- ✅ Execução do smoke test (`smoke-test.js`)
- ✅ Validação da rota Swagger em `/api/docs`

**Arquivo de workflow:** `.github/workflows/ci.yml`

**Acionado em:**
- Pull requests
- Pushes para branches `main` e `master`

## 📌 Observações Importantes

- Esta é uma API de **prototipagem** com dados em memória
- Ideal para aprendizado, desenvolvimento e testes
- Para produção, integrar um banco de dados real (MongoDB, PostgreSQL, MySQL, etc.)
- O token JWT deve ser incluído em todas as requisições autenticadas
- Objetivos cancelados não contam no cálculo de progresso
- Cada aluno tem seu próprio conjunto de objetivos isolado

## 🔧 Scripts disponíveis

```json
{
  "start": "Inicia a API em http://localhost:3000",
  "dev": "Alias para start (modo desenvolvimento)",
  "test": "Executa todos os 26 testes de integração com Mocha",
  "test:smoke": "Executa o smoke test rápido"
}
```

Execute com:
```bash
npm run <script-name>
```

## 📊 Status do Projeto

- ✅ **26/26 testes passando**
- ✅ **Validação de tipos** implementada
- ✅ **Autenticação JWT** funcional
- ✅ **Documentação Swagger** integrada
- ✅ **CI/CD** configurado com GitHub Actions
- ✅ **Middleware** de autenticação e autorização
- ✅ **Tratamento de erros** robusto
