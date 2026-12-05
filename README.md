# NoteHub (Next.js)

Застосунок для створення, пошуку та видалення нотаток на Next.js (App Router).

## Маршрути

- `/` — головна сторінка з інформацією про застосунок;
- `/notes` — список нотаток з пошуком, пагінацією, створенням і видаленням (SSR + prefetch TanStack Query з гідратацією);
- `/notes/[id]` — сторінка деталей нотатки (SSR + prefetch TanStack Query з гідратацією).

## Технології

Next.js, React, TypeScript, TanStack Query, axios, Formik, Yup, use-debounce, react-paginate, react-hot-toast, CSS Modules, Prettier.

## Запуск

1. Створіть файл `.env.local` зі змінною `NEXT_PUBLIC_NOTEHUB_TOKEN=<ваш токен>`.
2. `npm install`
3. `npm run dev` і відкрийте http://localhost:3000
