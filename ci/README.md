# CI/CD

Esta pasta contém artefatos de configuração para a integração contínua com GitHub Actions.

- `.github/workflows/ci.yml`: pipeline que instala dependências, executa os testes e gera o relatório mochawesome.

## Como usar

1. Commit e push no branch `main` ou crie um pull request.
2. O GitHub Actions executará automaticamente o workflow `CI`.
3. O relatório eletrónico ficará disponível como artefato de build em `reports/mochawesome`.
