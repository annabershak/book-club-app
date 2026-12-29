-- Выполни этот скрипт в Supabase: SQL Editor -> New query -> вставить -> Run
-- Закрывает продажу билетов на лекцию Close reading (4 декабря).
-- Вместимость становится ровно "оплаченные + места организаторов", поэтому свободных мест 0:
-- на сайте лекция показывается как "Full", форма записи скрыта, новые оплаты не принимаются.
-- Уже купленные билеты и 2 места организаторов не трогаются. Можно запускать повторно.

update lectures l
set capacity = coalesce(l.reserved_seats, 0)
  + (select count(*) from registrations r where r.lecture_id = l.id and r.status = 'paid')
where l.event_date = '2026-12-04';

-- Проверка: seats_left должно быть 0
select l.title,
       l.capacity,
       l.reserved_seats,
       (select count(*) from registrations r where r.lecture_id = l.id and r.status = 'paid') as paid,
       l.capacity - coalesce(l.reserved_seats, 0)
         - (select count(*) from registrations r where r.lecture_id = l.id and r.status = 'paid') as seats_left
from lectures l
where l.event_date = '2026-12-04';
