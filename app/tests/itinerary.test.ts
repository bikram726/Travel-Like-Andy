import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeDaySchedule,
  filterAndGroupItinerary,
  formatDuration,
  formatTimeRange,
  itineraryCompanionSummary,
  localDateIso,
  parseConfirmationToPlanItem,
  parseTimeMinutes,
  tripStatusSummary,
} from '../src/itinerary.ts';
import type { PlanItem } from '../src/data.ts';

function makePlan(overrides: Partial<PlanItem> & Pick<PlanItem, 'id' | 'title' | 'time'>): PlanItem {
  return {
    trip_id: 1,
    day: '2026-11-01',
    kind: 'Activity',
    place: '',
    note: '',
    duration_minutes: 0,
    sort_order: 0,
    completed: false,
    ...overrides,
  };
}

test('duration and time ranges format exact end times and overnight offsets', () => {
  assert.equal(parseTimeMinutes('09:30'), 570);
  assert.equal(parseTimeMinutes('24:00'), null);
  assert.equal(formatDuration(0), '');
  assert.equal(formatDuration(45), '45m');
  assert.equal(formatDuration(120), '2h');
  assert.equal(formatDuration(95), '1h 35m');
  assert.equal(formatTimeRange('09:00', 0), '09:00');
  assert.equal(formatTimeRange('09:00', 90), '09:00–10:30');
  assert.equal(formatTimeRange('23:15', 120), '23:15–01:15 (+1d)');
  assert.equal(localDateIso(new Date(2026, 10, 5, 21, 30)), '2026-11-05');
});

test('schedule analysis detects duration overlaps, identical start times, and custom order conflicts', () => {
  // Back-to-back stops (09:00-10:00 and 10:00-11:00) do not overlap.
  const clean = analyzeDaySchedule([
    makePlan({ id: 1, title: 'Museum', time: '09:00', duration_minutes: 60 }),
    makePlan({ id: 2, title: 'Cafe', time: '10:00', duration_minutes: 60 }),
  ]);
  assert.equal(clean.conflictCount, 0);
  assert.deepEqual(clean.overlapsById, {});

  // Duration overlap: 09:00 for 90m (ends 10:30) overlaps 10:00 stop.
  const overlapping = analyzeDaySchedule([
    makePlan({ id: 1, title: 'Museum tour', time: '09:00', duration_minutes: 90 }),
    makePlan({ id: 2, title: 'Harbor walk', time: '10:00', duration_minutes: 30 }),
  ]);
  assert.equal(overlapping.conflictCount, 2);
  assert.match(overlapping.overlapsById[1][0], /Overlaps with Harbor walk \(10:00\)/);
  assert.match(overlapping.overlapsById[2][0], /Starts at 10:00 before Museum tour \(09:00–10:30\) ends/);

  // Same start time:
  const sameStart = analyzeDaySchedule([
    makePlan({ id: 1, title: 'Check-in', time: '14:00' }),
    makePlan({ id: 2, title: 'Walking tour', time: '14:00' }),
  ]);
  assert.equal(sameStart.conflictCount, 2);
  assert.match(sameStart.overlapsById[1][0], /Starts at the same time \(14:00\) as Walking tour/);

  // Custom sort_order placing a 14:00 stop before a 10:00 stop:
  const reordered = analyzeDaySchedule([
    makePlan({ id: 1, title: 'Morning market', time: '10:00', sort_order: 2 }),
    makePlan({ id: 2, title: 'Afternoon gallery', time: '14:00', sort_order: 1 }),
  ]);
  assert.deepEqual(reordered.sorted.map(item => item.id), [2, 1]);
  assert.equal(reordered.conflictCount, 2);
  assert.match(reordered.overlapsById[2][0], /Ordered before Morning market \(10:00\)/);
  assert.match(reordered.overlapsById[1][0], /Ordered after Afternoon gallery \(14:00\)/);
});

test('Today, Next, and checklist filters select the earliest upcoming day and track completion', () => {
  const trip = { start_date: '2026-11-01', end_date: '2026-11-06' };
  const items: PlanItem[] = [
    makePlan({ id: 1, day: '2026-11-05', time: '12:00', title: 'Later day' }),
    makePlan({ id: 2, day: '2026-11-02', time: '09:00', title: 'Earliest upcoming', completed: false }),
    makePlan({ id: 3, day: '2026-11-06', time: '15:00', title: 'Last day' }),
    makePlan({ id: 4, day: '2026-11-01', time: '08:00', title: 'First day done', completed: true }),
  ];

  // Regression check: Next must pick 2026-11-02 even when 2026-11-05 appears first in input array
  const nextGroups = filterAndGroupItinerary(trip, items, 'All days', 'next', '2026-11-02');
  assert.equal(nextGroups.length, 1);
  assert.equal(nextGroups[0].day, '2026-11-02');
  assert.equal(nextGroups[0].plans[0].title, 'Earliest upcoming');

  const todayGroups = filterAndGroupItinerary(trip, items, 'All days', 'today', '2026-11-01');
  assert.equal(todayGroups.length, 1);
  assert.equal(todayGroups[0].day, '2026-11-01');

  const completedGroups = filterAndGroupItinerary(trip, items, 'All days', 'completed', '2026-11-01');
  assert.equal(completedGroups.length, 1);
  assert.equal(completedGroups[0].plans[0].id, 4);

  const summary = itineraryCompanionSummary(trip, items, '2026-11-01');
  assert.equal(summary.total, 4);
  assert.equal(summary.completed, 1);
  assert.equal(summary.pending, 3);
  assert.equal(summary.inTripToday, true);
  assert.equal(summary.todayPlans.length, 1);
  assert.equal(summary.nextStop?.id, 2);

  assert.deepEqual(tripStatusSummary(trip, '2026-10-31'), {
    state: 'upcoming',
    badge: 'Upcoming · starts tomorrow',
    days: 6,
  });
  assert.deepEqual(tripStatusSummary(trip, '2026-10-25'), {
    state: 'upcoming',
    badge: 'Upcoming · in 7 days',
    days: 6,
  });
  assert.deepEqual(tripStatusSummary(trip, '2026-11-03'), {
    state: 'active',
    badge: 'In progress · Day 3 of 6',
    days: 6,
  });
  assert.deepEqual(tripStatusSummary(trip, '2026-11-07'), {
    state: 'completed',
    badge: 'Completed trip',
    days: 6,
  });
});

test('parseConfirmationToPlanItem extracts Stay/Transport/Dining metadata and clamps dates', () => {
  const trip = { start_date: '2027-03-01', end_date: '2027-03-14' };
  const stay = parseConfirmationToPlanItem(
    '137 Pillars House Check-in\nConfirmation #ABC123 2027-03-10 3:30 PM at 137 Pillars House, Chiang Mai',
    trip,
  );
  assert.equal(stay.kind, 'Stay');
  assert.equal(stay.day, '2027-03-10');
  assert.equal(stay.time, '15:30');
  assert.equal(stay.place, '137 Pillars House');
  assert.match(stay.note, /Confirmation ABC123/);

  const flight = parseConfirmationToPlanItem('Thai Airways Flight TG102 Ref: XYZ789', trip, '2027-03-05');
  assert.equal(flight.kind, 'Transport');
  assert.equal(flight.day, '2027-03-05');
  assert.equal(flight.time, '09:00');
  assert.match(flight.note, /Confirmation XYZ789/);

  const badCalendar = parseConfirmationToPlanItem('Dinner 2027-03-35 at Vertigo', trip);
  assert.equal(badCalendar.day, '2027-03-01');

  assert.throws(() => parseConfirmationToPlanItem('   ', trip), /Paste a confirmation/);
});

