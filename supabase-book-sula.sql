-- Выполни этот скрипт в Supabase: SQL Editor -> New query -> вставить -> Run
-- Добавляет встречу книжного клуба 6 февраля 2027: Toni Morrison, «Sula».
-- Вместимость 12 мест, цена 5 € — поменяй ниже, если нужно другое.
-- Можно запускать повторно: если встреча на эту дату уже есть, дубль не создастся.

insert into books (title, event_date, description, cover_url, capacity, price_cents)
select
  'Sula',
  '2027-02-06',
  'Two girls grow up inseparable in a Black neighborhood in Ohio, until one leaves, the other stays, and a betrayal tests what they were to each other. By Toni Morrison.',
  'https://covers.openlibrary.org/b/id/8384008-L.jpg',
  12,
  500
where not exists (
  select 1 from books where event_date = '2027-02-06'
);

-- Проверка: должна быть одна строка
select id, title, event_date, capacity, price_cents
from books
where event_date = '2027-02-06';
