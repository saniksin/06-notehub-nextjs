// app/notes/[id]/NoteDetails.client.tsx

"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import css from "./NoteDetails.module.css";
import { fetchNoteById } from "@/lib/api";

export default function NoteDetailsClient() {
  const { id } = useParams<{ id: string }>();

  const {
    data: note,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
    // Дані вже отримані на сервері (prefetch + гідратація)
    refetchOnMount: false,
    // Одна повторна спроба замість трьох, щоб помилка показувалась швидко
    retry: 1,
  });

  if (isLoading) {
    return <p>Loading, please wait...</p>;
  }

  if (error || !note) {
    return <p>Something went wrong.</p>;
  }

  // Фіксований часовий пояс, щоб дата на сервері й у браузері збігалася
  const createdDate = new Date(note.createdAt).toLocaleString("en-GB", {
    timeZone: "UTC",
  });

  return (
    <div className={css.container}>
      <div className={css.item}>
        <div className={css.header}>
          <h2>{note.title}</h2>
        </div>
        <p className={css.tag}>{note.tag}</p>
        <p className={css.content}>{note.content}</p>
        <p className={css.date}>Created at: {createdDate} (UTC)</p>
      </div>
    </div>
  );
}
