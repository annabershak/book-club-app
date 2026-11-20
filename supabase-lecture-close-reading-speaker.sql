-- Выполни этот скрипт в Supabase: SQL Editor -> New query -> вставить -> Run
-- Обновляет текст про спикера у лекции Close reading (4 декабря).
-- Можно запускать повторно.

update lectures
set speaker = $$🎙️ meet your speaker: Alla @amourliar, an english teacher with six years of experience, a master’s student in english studies and a short-story writer herself ✍️$$
where event_date = '2026-12-04';
