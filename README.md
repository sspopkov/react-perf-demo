# react-perf-demo

Мини‑проект на React + TypeScript про производительность. Намеренно создаются “громоздкие” места, проверяются через React DevTools Profiler, а затем оптимизируется рендеринг и загрузка скриптов с помощью мемоизации и Code Splitting (`React.lazy`/`Suspense`).

- Стек: Vite (шаблон `react-swc-ts`), React 18, TypeScript, React Router, Chart.js, Prettier
- Особенности: мемоизация рендера (`React.memo`, `useMemo`, `useCallback`), debouncing ввода, ленивые чанки, профилирование в DevTools

Требования: Node.js 18+ и npm.

Запуск:
```bash
▎запуск dev-сервера

npm run dev
```

Полезные команды:
```bash
npm run build      # production-сборка
npm run preview    # локальный предпросмотр сборки
```

## Структура проекта

Минимально важные файлы в `src/`:

```
src/
  main.tsx
  App.tsx
  pages/
    Home.tsx
    Reports.tsx
  components/
    ExpensiveList.tsx
    ExpensiveListItem.tsx
    HeavyChart.tsx
    Spinner.tsx
  hooks/
    useDebounce.ts
```

На главной (`/`) расположен “тяжёлый” список, чувствительный к ререндеру родителя. Внутри элементов есть искусственная CPU‑нагрузка (например, вычисление `fib`) для демонстрации. На странице `Reports` — график на Chart.js. Это большой бандл, поэтому загружается лениво.
