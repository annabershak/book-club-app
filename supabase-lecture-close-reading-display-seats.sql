-- Выполни этот скрипт в Supabase: SQL Editor -> New query -> вставить -> Run
-- Делает так, чтобы на сайте у лекции Close reading (4 декабря) было видно
-- "20 / 25 seats left", хотя купить можно все 25 мест.
--
-- display_taken_seats — "занятые" места только для вида: вычитаются из цифры
-- на сайте, но НЕ мешают оплате. Когда реальных мест остаётся мало, сайт всё
-- равно показывает минимум 1 свободное место, пока они реально есть.
-- Можно запускать повторно.

alter table lectures add column if not exists display_taken_seats int not null default 0;

update lectures
set display_taken_seats = 5
where event_date = '2026-12-04';
