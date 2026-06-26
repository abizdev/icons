## Использование

```tsx
import { WalletIcon } from "ui-kit-icons"

<WalletIcon size="lg" className="text-brand-600" />
<WalletIcon size={56} color="#7F56D9" />
```

Также экспортируются низкоуровневые `Icon`, `createIcon` и утилита `cn`.

## Добавление иконки

1. Положите `*.svg` в `src/icons/` (kebab-case, например `arrow-up.svg`).
2. Запустите `yarn icons` — сгенерируется компонент `ArrowUpIcon`.
3. Импортируйте из `ui-kit-icons`.

## Скрипты

- `yarn icons` — генерация компонентов из SVG (инкрементально)
- `yarn test` — тесты
- `yarn build` — сборка пакета в `dist/`
- `yarn typecheck`, `yarn lint`
