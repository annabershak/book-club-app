// Seat math for lectures.
//
// realLeft  — seats that can actually still be booked (used by checkout).
// shownLeft — what the site displays. display_taken_seats makes the event look
//             partly booked without blocking real bookings: it is subtracted
//             only for display, and never pushes the shown number to 0 while
//             real seats remain, so the lecture never looks "Full" by mistake.
export function lectureSeats(lecture: any, paidCount: number) {
  const realLeft = lecture.capacity - (lecture.reserved_seats || 0) - paidCount;
  const fake = lecture.display_taken_seats || 0;
  const shownLeft = realLeft > 0 ? Math.max(1, realLeft - fake) : 0;
  return { realLeft, shownLeft };
}
