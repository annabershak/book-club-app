-- Выполни этот скрипт в Supabase: SQL Editor -> New query -> вставить -> Run
-- Добавляет место проведения к уже созданной лекции Close reading (4 декабря).
-- Можно запускать повторно.

update lectures
set venue = 'Careteria, München',
    venue_url = 'https://maps.app.goo.gl/k1GGd4tFnwgVTQC88'
where event_date = '2026-12-04';
