# Практична робота GitHub Actions CI/CD

## Запуск локально

### Встановлення залежностей
```bash
npm install
```

### Запуск тестів
```bash
npm test
```

### Збірка проєкту
```bash
npm run build
```

## GitHub Actions

Workflow знаходиться у:

```text
.github/workflows/ci-cd.yml
```

## Що реалізовано

- CI/CD pipeline
- test -> build -> deploy
- cache
- artifacts
- env variables
- secrets
