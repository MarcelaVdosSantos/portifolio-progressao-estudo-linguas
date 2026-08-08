# Portfólio Progressão de Estudo de Línguas
 
[![CI](https://github.com/MarcelaVdosSantos/portifolio-progressao-estudo-linguas/actions/workflows/ci.yml/badge.svg)](https://github.com/MarcelaVdosSantos/portifolio-progressao-estudo-linguas/actions)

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

## Testes automatizados

Os testes estão localizados na pasta `test` e cobrem os seguintes fluxos:

- Registro de aluno (`test/authRegister.test.js`)
- Login de aluno (`test/authLogin.test.js`)
- Criação de objetivos (`test/addObjective.test.js`)
- Listagem de objetivos (`test/listObjectives.test.js`)
- Edição de objetivos (`test/updateObjective.test.js`)
- Cálculo de progresso semanal (`test/weeklyProgress.test.js`)
- Cálculo de progresso mensal (`test/monthlyProgress.test.js`)
- Validação do Swagger UI (`test/swagger.test.js`)
- Rota inexistente retornando `404` (`test/notFound.test.js`)

Para executar os testes:

```bash
npm install
npm test
```

Para gerar o relatório mochawesome:

```bash
npm run test:report
```

O relatório será salvo em `reports/mochawesome-report/mochawesome-report.html`.

## Relatório de Testes

- Local (após executar o comando de relatório): `reports/mochawesome-report/mochawesome-report.html`
- Para abrir localmente no Windows:

```bash
start reports\\mochawesome-report\\mochawesome-report.html
```

- Em CI (GitHub Actions): o workflow `CI` gera o relatório e faz upload do diretório `reports/mochawesome-report` como artefato de build. Acesse a aba "Actions" no repositório, selecione a execução do workflow e baixe o artefato `mochawesome-report`.

> Observação: publicar automaticamente o relatório (por exemplo em GitHub Pages ou S3) pode ser adicionada ao workflow se desejar.

## Integração CI/CD

A pipeline de GitHub Actions está configurada em `.github/workflows/ci.yml`. Ela instala dependências, executa a suíte de testes e gera o relatório mochawesome para análise na esteira.
