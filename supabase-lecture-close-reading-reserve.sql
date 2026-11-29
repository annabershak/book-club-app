-- Выполни этот скрипт в Supabase: SQL Editor -> New query -> вставить -> Run
-- Резервирует 2 места на лекции Close reading (4 декабря) для организаторов.
-- Эти места вычитаются и из счётчика на сайте, и из доступных к покупке.
-- Можно запускать повторно (всегда ставит ровно 2, а не прибавляет).

update lectures
set reserved_seats = 2
where event_date = '2026-12-04';

-- Проверка: сколько мест осталось после изменения
select l.title,
       l.capacity,
       l.reserved_seats,
       (select count(*) from registrations r where r.lecture_id = l.id and r.status = 'paid') as paid,
       l.capacity - l.reserved_seats
         - (select count(*) from registrations r where r.lecture_id = l.id and r.status = 'paid') as seats_left
from lectures l
where l.event_date = '2026-12-04';
