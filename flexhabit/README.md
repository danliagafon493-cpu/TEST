# FlexHabit (Expo + React Native)

MVP привычек с гибкими сериями:
- 🔥 **Ideal streak**: NORMAL / MAX
- 🟡 **Flex streak**: MINI
- ⛔ Пропуск = break (если не использовать rescue token)

## Архитектура

Clean-ish architecture c фокусом на масштабирование:

- `app/` — маршруты и экраны (Expo Router)
- `components/` — UI компоненты
- `hooks/` — UI-логика (energy recommendation)
- `store/` — Zustand state management
- `services/` — SQLite и уведомления
- `utils/` — алгоритмы (streak)
- `types/` — доменные модели

### Data flow
1. UI вызывает action из Zustand store.
2. Store пишет/читает данные через `services/db.ts`.
3. Store обновляет локальный state и UI перерисовывается.
4. Алгоритмы аналитики и серий — в `utils/streak.ts`.

## Основные фичи

- Energy check-in (1..5) с адаптивной рекомендацией MINI/NORMAL/MAX
- Создание привычек с 3 целями
- Быстрые кнопки выполнения MINI/NORMAL/MAX
- Flexible streak логика
- Heatmap активности
- Графики статистики (Victory)
- Achievement + Rescue Token UI
- Haptic feedback + confetti при MAX
- Smart reminders (expo-notifications)

## Модель данных

Смотри `types/models.ts`:
- `Habit`
- `HabitLog`
- `EnergyEntry`
- `Achievement`
- `StreakStats`

## Запуск

```bash
cd flexhabit
npm install
npm run start
```

Для iOS/Android dev client:
```bash
npm run ios
npm run android
```

## Алгоритм серий

```ts
calculateStreak(logs) => {
  currentStreak,
  idealDays,
  flexDays,
  lastCompleted
}
```

Правила:
- MAX/NORMAL → ideal
- MINI → flex (серию не ломает)
- skip → break

## Дальнейшее развитие

- Реализовать полноценные rescue tokens в streak engine
- Добавить onboarding + auth
- Вынести аналитику в отдельный query слой
- Подключить AI-coach и weekly review summary
