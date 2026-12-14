# Правила проекта

- Учебный проект "Киносайт": SPA на React 18+ и Vite, JavaScript, React Router v6+ (используем v7), CSS Modules (без inline-стилей), только функциональные компоненты и хуки.
- Данные из TMDB API v3, ключ в `import.meta.env.VITE_TMDB_KEY`. Ключ никогда не пишется в код.
- Папки: `src/components`, `src/pages`, `src/hooks`, `src/context`, `src/utils`, `src/api`.
- Тесты: Vitest + React Testing Library, запуск через `npm test`.
- Доступность: семантический HTML, `alt` у картинок, видимый фокус, контраст 4.5:1.
- Делай только ту задачу, что я прошу, потом коротко объясни, что сделал и почему.
