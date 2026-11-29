# mylittlepray

Одноэкранная визитка на React, TypeScript и Vite для [mylittlepray.github.io](https://mylittlepray.github.io/).

## Локальная разработка

Используйте версию Node.js из `.node-version` и pnpm из `packageManager` в `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Профиль, технологии и контакты находятся в `src/app/profile.ts`. Аватар хранится в `public/avatar.png`.

## Проверка и сборка

```sh
pnpm check
pnpm build
pnpm preview
```

## GitHub Pages

В настройках репозитория откройте **Settings → Pages → Build and deployment** и выберите **GitHub Actions** в поле **Source**. При отправке изменений в `main` workflow проверяет проект, собирает его и публикует содержимое `dist` в корне сайта.
