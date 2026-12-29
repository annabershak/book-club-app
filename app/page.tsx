import { supabaseAdmin } from '@/lib/supabaseAdmin';
import Link from 'next/link';
import NavTabs from './components/NavTabs';

export const revalidate = 0; // always fresh seat counts

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00');
  return d
    .toLocaleDateString('en-US', { day: '2-digit', month: 'short' })
    .toUpperCase();
}

export default async function HomePage() {
  const { data: books } = await supabaseAdmin
    .from('books')
    .select('id, title, event_date, description, capacity, cover_url')
    .order('event_date', { ascending: true });

  // Count paid registrations for each book
  const booksWithSpots = await Promise.all(
    (books || []).map(async (book) => {
      const { count } = await supabaseAdmin
        .from('registrations')
        .select('id', { count: 'exact', head: true })
        .eq('book_id', book.id)
        .eq('status', 'paid');
      const taken = count || 0;
      return { ...book, spotsLeft: book.capacity - taken };
    })
  );

  const todayStr = new Date().toISOString().slice(0, 10);
  const upcoming = booksWithSpots.filter((b) => b.event_date >= todayStr);
  const past = booksWithSpots
    .filter((b) => b.event_date < todayStr)
    .reverse();

  return (
    <div className="container">
      <header className="site-header">
        <a href="/" className="wordmark">
          notfrommunich
        </a>
        <NavTabs />
      </header>

      <h1 className="page-title">Upcoming events</h1>
      <p className="subtitle">
        a small, informal book club. pick a book below to reserve your seat.
      </p>

      <section className="season-note" aria-labelledby="season-2027">
        <h2 id="season-2027">2027: Around the World in 16 Books</h2>
        <p>
          In 2027 we're reading contemporary world literature, from 1950 to today. Our route runs
          from west to east: we start in the United States and travel through South America, Africa,
          Europe, the Balkans, Turkey and Central Asia, ending the year in Taiwan.
        </p>
        <p>
          We'll read Toni Morrison, Clarice Lispector, J. M. Coetzee and Orhan Pamuk alongside
          writers you may not have come across yet. Most of the books are short, and we picked each
          one because it gives us something to talk about.
        </p>
        <p>
          We meet every three weeks on a Saturday, with one book per meeting. Come to one or join us
          for the whole journey. All you need to do is read the book and bring an opinion.
        </p>
      </section>

      <div className="book-list">
        {upcoming.map((book, i) => {
          const full = book.spotsLeft <= 0;
          const low = book.spotsLeft > 0 && book.spotsLeft <= 3;
          return (
            <Link key={book.id} href={`/book/${book.id}`} className="card">
              <div className="book-index">{String(i + 1).padStart(2, '0')}</div>
              <div className="book-cover">
                {book.cover_url && <img src={book.cover_url} alt="" />}
              </div>
              <div>
                <div className="book-date">{formatDate(book.event_date)}</div>
                <div className="book-title">{book.title}</div>
                {book.description && <div className="book-desc">{book.description}</div>}
              </div>
              <div className={`spots ${full ? 'full' : low ? 'low' : 'ok'}`}>
                {full ? 'Full' : `${book.spotsLeft} / ${book.capacity} left`}
              </div>
            </Link>
          );
        })}
      </div>

      {upcoming.length === 0 && (
        <p className="empty">No meetups scheduled yet.</p>
      )}

      {past.length > 0 && (
        <>
          <h2 className="section-title">Past events</h2>
          <div className="past-grid">
            {past.map((book) => (
              <div key={book.id} className="past-card">
                <div className="past-cover">
                  {book.cover_url && <img src={book.cover_url} alt="" />}
                </div>
                <div className="past-title">{book.title}</div>
                <div className="past-date">{formatDate(book.event_date)}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
