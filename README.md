# Trench Crusade Army Manager

Сервис для управления варбандами (армиями) в настольной игре **Trench Crusade**.
на текущем этапе поддерживается фракция **Trench Pilgrims**:

- рекрутинг бойцов,
- назначение снаряжения,
- валидация состава и бюджета,
- а также справочники юнитов и снаряжения.

## Стек

- [**Nx**](https://nx.dev) — монорепозиторий и оркестрация задач
- **TypeScript** + **Fastify** — HTTP-слой
- **Vitest** — unit- и интеграционные тесты
- **MongoDB** (через `mongodb` driver) — персистентность
- **Testcontainers** — интеграционные тесты с реальным MongoDB в Docker
- **Zod** — валидация схем ответов в тестах
- **pnpm** — пакетный менеджер

## Требования

- Node.js **22+** (проект проверен на Node 24)
- pnpm **9+** (через Corepack: `corepack enable`)
- Docker (для интеграционных тестов)

## Установка

```bash
git clone https://github.com/d2emon/trench-crusade-monorepo.git
cd trench-crusade-monorepo
pnpm install
```

Если после клонирования Nx ведёт себя странно (например, «Cannot find module» или «The requested module 'node:util' does not provide an export named 'styleText'»), выполните:

```bash
npx nx reset
```

Это очищает кэш и перезапускает демон Nx с актуальным окружением.

## Запуск

```bash
# Запуск сервиса (порт 3000)
npx nx serve army-service
```

Сервис ожидает MongoDB по адресу `mongodb://localhost:27017` (можно переопределить через `MONGO_URL` и `MONGO_DB`).

## API

| Метод | Путь | Описание |
|-------|------|----------|
| `GET` | `/health` | Проверка живости сервиса |
| `GET` | `/catalog/units` | Справочник юнитов фракции |
| `GET` | `/catalog/battlekit` | Справочник снаряжения |
| `POST` | `/armies/:id/fighters` | Добавить бойца в армию (с проверкой бюджета) |
| `GET` | `/armies/:id` | Получить армию с общей стоимостью и списком бойцов |

> Эндпоинты создания армии (`POST /armies`) и управления кампанией появятся на следующих этапах.


## Тесты

Проект использует два набора тестов, которые запускаются раздельно:

```bash
# Unit-тесты (быстрые, без Docker)
npx nx test army-service

# Интеграционные тесты (требуют Docker и Testcontainers)
npx nx test-integration army-service
```

**Важно:** интеграционные тесты поднимают реальный MongoDB в Docker через Testcontainers. Убедитесь, что демон Docker запущен, иначе тесты упадут с ошибкой подключения.

### Фильтрация по проектам Vitest

В `apps/army-service/vitest.config.mts` определены два проекта: `unit` и `integration`. При необходимости можно запускать их напрямую:

```bash
cd apps/army-service
npx vitest run --project unit
npx vitest run --project integration
```

## CI

GitHub Actions запускает unit- и интеграционные тесты на каждый push и pull request. Workflow разделён на два шага, чтобы быстрые unit-тесты давали обратную связь независимо от интеграционных.

## Структура проекта

```
apps/
  army-service/          # основной сервис (домен, HTTP, персистентность)
    src/
      domain/            # чистые сущности и правила (Fighter, Army, Battlekit)
      adapters/          # HTTP-роуты, MongoDB-репозиторий, загрузчики каталогов
      integration/       # интеграционные тесты (Testcontainers)
      app.ts             # сборка Fastify-приложения (buildApp)
      main.ts            # точка входа
  army-service-e2e/      # e2e-тесты (заглушка)
packages/                # общие пакеты (пока пусто)
```

## Дорожная карта

- [x] **Этап 0** — фундамент: Nx, TDD-цикл, Fastify, CI
- [x] **Этап 1** — домен Trench Pilgrims: юниты, снаряжение, валидация, MongoDB, API, каталоги
- [ ] **Этап 2** — кампания: учёт битв, пост-игровые фазы (Trauma, Promotions, Exploration), сценарии
- [ ] **Этап 3** — пользователи, аутентификация, заметки в Markdown, оркестрация в Kubernetes

## Полезные команды Nx

```bash
npx nx graph                  # визуализация графа проектов
```

```bash
npx nx show project army-service   # список targets проекта
```

```bash
npx nx reset                  # очистка кэша и перезапуск демона
```
