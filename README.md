# Portfólio Progressão de Estudo de Línguas

API REST construída em Node.js com Express para gerenciar alunos, objetivos semanais de estudo e cálculo de progresso. A autenticação é feita com token JWT e os dados são armazenados em memória para facilitar testes e prototipagem.

## Funcionalidades

- Cadastro e login de aluno por e-mail e senha
- Cada aluno recebe um ID único
- Cadastro de até 7 objetivos semanais, um por dia da semana
- Cada objetivo deve pertencer a um dos pilares:
  - leitura
  - pronuncia
  - vocabulario
  - escrita
- Status de objetivo:
  - Não iniciado
  - Concluído
  - Cancelado
- Objetivos cancelados não entram no cálculo de progresso
- Objetivos só podem ser editados quando estiverem com status "Não iniciado"
- Cálculo de progresso semanal e mensal considerando apenas objetivos não cancelados

## Como executar

1. Instale as dependências:

```bash
npm install
```

2. Inicie a API:

```bash
npm start
```

3. Acesse a documentação Swagger:

```text
http://localhost:3000/api/docs
```

## Endpoints principais

- `POST /auth/register` - cadastrar aluno
- `POST /auth/login` - autenticar aluno e receber token JWT
- `POST /students/{studentId}/objectives` - cadastrar objetivo semanal (Bearer token)
- `GET /students/{studentId}/objectives` - listar objetivos do aluno (Bearer token)
- `PUT /students/{studentId}/objectives/{objectiveId}` - editar objetivo (Bearer token)
- `GET /students/{studentId}/progress/weekly` - percentual semanal (Bearer token)
- `GET /students/{studentId}/progress/monthly?month=MM&year=YYYY` - percentual mensal (Bearer token)

## Observações

- Esta API usa armazenamento em memória, então todos os dados são perdidos ao reiniciar o servidor.
- O token JWT deve ser enviado no cabeçalho `Authorization: Bearer <token>`.
