// app/notes/page.tsx

import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNotes, PER_PAGE } from "@/lib/api";
import NotesClient from "./Notes.client";

// Рендеримо сторінку на сервері при кожному запиті (SSR), а не один раз
// під час збірки — інакше список нотатків був би «заморожений» на момент build
export const dynamic = "force-dynamic";

export default async function Notes() {
  const queryClient = new QueryClient();

  // Попередньо завантажуємо першу сторінку нотатків без пошуку на сервері
  await queryClient.prefetchQuery({
    queryKey: ["notes", "", 1],
    queryFn: () => fetchNotes({ page: 1, perPage: PER_PAGE, search: "" }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
