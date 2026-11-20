import { supabaseAdmin } from '@/lib/supabaseAdmin';
import Link from 'next/link';
import NavTabs from '../components/NavTabs';

export const revalidate = 0; // always fresh seat counts

function formatDate(dateStr: string) {
  const d = new Date(dateStr + 'T00:00:00');
  return d
    .toLocaleDateString('en-US', { day: '2-digit', month: 'short' })
    .toUpperCase();
}

export default async function LecturesPage() {
  const { data: lectures } = await supabaseAdmin
    .from('lectures')
    .select('id, title, event_date, event_time, description, capacity, reserved_seats')
    .order('event_date', { ascending: true });

  // Count paid registrations for each lecture
  const lecturesWithSpots = await Promise.all(
    (lectures || []).map(async (lecture) => {
      const { count } = await supabaseAdmin
        .from('registrations')
        .select('id', { count: 'exact', head: true })
        .eq('lecture_id', lecture.id)
        .eq('status', 'paid');
      const taken = count || 0;
      return { ...lecture, spotsLeft: lecture.capacity - (lecture.reserved_seats || 0) - taken };
    })
  );

  const todayStr = new Date().toISOString().slice(0, 10);
  const upcoming = lecturesWithSpots.filter((l) => l.event_date >= todayStr);

  return (
    <div className="container">
      <header className="site-header">
        <a href="/" className="wordmark">
          notfrommunich
        </a>
        <NavTabs />
      </header>

      <h1 className="page-title">Upcoming lectures</h1>
      <p className="subtitle">
        short evening lectures, open to everyone. pick one below to reserve your seat.
      </p>

      <div className="book-list">
        {upcoming.map((lecture, i) => {
          const full = lecture.spotsLeft <= 0;
          const low = lecture.spotsLeft > 0 && lecture.spotsLeft <= 3;
          return (
            <Link
              key={lecture.id}
              href={full ? '#' : `/lecture/${lecture.id}`}
              className={`card no-cover ${full ? 'disabled' : ''}`}
            >
              <div className="book-index">{String(i + 1).padStart(2, '0')}</div>
              <div>
                <div className="book-date">
                  {formatDate(lecture.event_date)}
                  {lecture.event_time && ` · ${lecture.event_time}`}
                </div>
                <div className="book-title">{lecture.title}</div>
                {lecture.description && <div className="book-desc">{lecture.description}</div>}
              </div>
              <div className={`spots ${full ? 'full' : low ? 'low' : 'ok'}`}>
                {full ? 'Full' : `${lecture.spotsLeft} ${lecture.spotsLeft === 1 ? 'seat' : 'seats'} available`}
              </div>
            </Link>
          );
        })}
      </div>

      {upcoming.length === 0 && (
        <p className="empty">No lectures scheduled yet.</p>
      )}
    </div>
  );
}
