-- Выполни этот скрипт в Supabase: SQL Editor -> New query -> вставить -> Run
-- Добавляет лекцию "Close reading — how to read between the lines" (4 декабря, 18:00).
-- Повторный запуск ничего не делает, если лекция на 4 декабря уже есть.
-- Место: Careteria (для уже созданной лекции см. supabase-lecture-close-reading-venue.sql).

insert into lectures (title, event_date, event_time, description, speaker, body, venue, venue_url, capacity, reserved_seats, price_cents)
select
  'Close reading — how to read between the lines (examples from poetry and literature)',
  '2026-12-04',
  '18:00',
  'Reading Between the Lines: The Art of Literary Interpretation',
  $$🎙️ meet your speaker: Alla @amourliar, an english teacher with six years of experience, a master’s student in english studies and a short-story writer herself ✍️$$,
  $$#3

What does it really mean to understand a literary text? Is it enough to follow the plot, recognise a metaphor, or identify a symbol? In this lecture, we will explore how to read literature like a literary scholar: looking beyond the obvious, questioning what the text says and what it leaves unsaid, recognising patterns and contradictions, and uncovering meanings that are not immediately apparent.

Through practical examples from literary works spanning the seventeenth century to the present day, we will explore how to interpret language, analyse subtext, question narrators, and understand the relationship between a text and its historical and cultural context. Most importantly, we will practise turning observations into convincing interpretations supported by textual evidence.

The aim is to move beyond simply reading a story and begin asking the questions that make literary analysis fascinating: Why is this detail here? What might it suggest? What are we being invited to notice — and what might we be missing?$$,
  'Careteria, München',
  'https://maps.app.goo.gl/k1GGd4tFnwgVTQC88',
  25,
  0,
  1000
where not exists (select 1 from lectures where event_date = '2026-12-04');
