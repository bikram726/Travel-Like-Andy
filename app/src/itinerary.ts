import type { PlanItem, Trip } from './data.ts';
import { dateOK, tripDays } from './validation.ts';

export type ItineraryFilter = 'all' | 'today' | 'next' | 'pending' | 'completed';

export type TripStatus = {
  state: 'upcoming' | 'active' | 'completed';
  badge: string;
  days: number;
};

export function tripStatusSummary(
  trip: Pick<Trip, 'start_date' | 'end_date'>,
  todayIso: string = localDateIso(),
): TripStatus {
  const days = tripDays(trip.start_date, trip.end_date);
  if (todayIso < trip.start_date) {
    const until = tripDays(todayIso, trip.start_date) - 1;
    return {
      state: 'upcoming',
      badge: until === 1 ? 'Upcoming · starts tomorrow' : `Upcoming · in ${until} days`,
      days,
    };
  }
  if (todayIso <= trip.end_date) {
    const dayIndex = tripDays(trip.start_date, todayIso);
    return {
      state: 'active',
      badge: `In progress · Day ${dayIndex} of ${days}`,
      days,
    };
  }
  return {
    state: 'completed',
    badge: 'Completed trip',
    days,
  };
}

export type DayScheduleGroup = {
  day: string;
  plans: PlanItem[];
  overlapsById: Record<number, string[]>;
  conflictCount: number;
};

export function localDateIso(now: Date = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function parseTimeMinutes(time: string): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

export function formatClockMinutes(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = String(Math.floor(normalized / 60)).padStart(2, '0');
  const mins = String(normalized % 60).padStart(2, '0');
  return `${hours}:${mins}`;
}

export function formatDuration(minutes: number): string {
  if (!Number.isSafeInteger(minutes) || minutes <= 0) return '';
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours && mins) return `${hours}h ${mins}m`;
  if (hours) return `${hours}h`;
  return `${mins}m`;
}

export function formatTimeRange(time: string, durationMinutes: number): string {
  const start = parseTimeMinutes(time);
  if (start === null || !Number.isSafeInteger(durationMinutes) || durationMinutes <= 0) return time;
  const endTotal = start + durationMinutes;
  const dayOffset = Math.floor(endTotal / 1440);
  const endClock = formatClockMinutes(endTotal);
  return dayOffset > 0 ? `${time}–${endClock} (+${dayOffset}d)` : `${time}–${endClock}`;
}

export function sortPlansForDay<T extends Pick<PlanItem, 'id' | 'time' | 'sort_order'>>(plans: readonly T[]): T[] {
  return [...plans].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.time.localeCompare(b.time) || a.id - b.id);
}

export function analyzeDaySchedule(plans: readonly PlanItem[]): {
  sorted: PlanItem[];
  overlapsById: Record<number, string[]>;
  conflictCount: number;
} {
  const sorted = sortPlansForDay(plans);
  const overlapsById: Record<number, string[]> = {};
  const addNote = (id: number, message: string) => {
    if (!overlapsById[id]) overlapsById[id] = [];
    if (!overlapsById[id].includes(message)) overlapsById[id].push(message);
  };

  for (let i = 0; i < sorted.length; i++) {
    const a = sorted[i];
    const startA = parseTimeMinutes(a.time);
    if (startA === null) continue;
    const durationA = Math.max(0, a.duration_minutes ?? 0);
    const endA = startA + durationA;
    const rangeA = formatTimeRange(a.time, durationA);

    for (let j = i + 1; j < sorted.length; j++) {
      const b = sorted[j];
      const startB = parseTimeMinutes(b.time);
      if (startB === null) continue;
      const durationB = Math.max(0, b.duration_minutes ?? 0);
      const endB = startB + durationB;
      const rangeB = formatTimeRange(b.time, durationB);

      if (startA > startB) {
        if (endB > startA) {
          addNote(a.id, `Ordered before ${b.title} (${rangeB}), and overlaps its time window.`);
          addNote(b.id, `Ordered after ${a.title} (${rangeA}), and overlaps its time window.`);
        } else {
          addNote(a.id, `Ordered before ${b.title} (${b.time}) even though this starts later at ${a.time}.`);
          addNote(b.id, `Ordered after ${a.title} (${a.time}) even though this starts earlier at ${b.time}.`);
        }
      } else if (startA === startB) {
        addNote(a.id, `Starts at the same time (${a.time}) as ${b.title}.`);
        addNote(b.id, `Starts at the same time (${b.time}) as ${a.title}.`);
      } else if (endA > startB) {
        addNote(a.id, `Overlaps with ${b.title} (${b.time}), which starts before ${rangeA} ends.`);
        addNote(b.id, `Starts at ${b.time} before ${a.title} (${rangeA}) ends.`);
      }
    }
  }

  const conflictCount = Object.keys(overlapsById).length;
  return { sorted, overlapsById, conflictCount };
}

export function filterAndGroupItinerary(
  trip: Pick<Trip, 'start_date' | 'end_date'>,
  items: readonly PlanItem[],
  selectedDay: string,
  filter: ItineraryFilter,
  todayIso: string,
): DayScheduleGroup[] {
  let visible = items.filter(item => selectedDay === 'All days' || item.day === selectedDay);

  if (filter === 'today') {
    visible = visible.filter(item => item.day === todayIso && todayIso >= trip.start_date && todayIso <= trip.end_date);
  } else if (filter === 'next') {
    const upcomingAll = visible.filter(item => item.day >= todayIso && item.day <= trip.end_date);
    const upcomingPending = upcomingAll.filter(item => !item.completed);
    const pool = upcomingPending.length > 0 ? upcomingPending : upcomingAll;
    if (pool.length > 0) {
      const nextDay = pool.reduce((earliest, item) => (item.day < earliest.day ? item : earliest), pool[0]).day;
      visible = pool.filter(item => item.day === nextDay);
    } else {
      visible = [];
    }
  } else if (filter === 'completed') {
    visible = visible.filter(item => item.completed);
  } else if (filter === 'pending') {
    visible = visible.filter(item => !item.completed);
  }

  const byDay = new Map<string, PlanItem[]>();
  const daySorted = [...visible].sort((a, b) => a.day.localeCompare(b.day));
  for (const item of daySorted) {
    let list = byDay.get(item.day);
    if (!list) {
      list = [];
      byDay.set(item.day, list);
    }
    list.push(item);
  }

  const groups: DayScheduleGroup[] = [];
  for (const [day, dayPlans] of byDay.entries()) {
    const { sorted, overlapsById, conflictCount } = analyzeDaySchedule(dayPlans);
    groups.push({ day, plans: sorted, overlapsById, conflictCount });
  }
  return groups;
}

export function itineraryCompanionSummary(
  trip: Pick<Trip, 'start_date' | 'end_date'>,
  items: readonly PlanItem[],
  todayIso: string,
) {
  const chronological = [...items].sort(
    (a, b) => a.day.localeCompare(b.day) || (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.time.localeCompare(b.time) || a.id - b.id,
  );
  const total = chronological.length;
  const completed = chronological.filter(item => item.completed).length;
  const pending = total - completed;
  const inTripToday = todayIso >= trip.start_date && todayIso <= trip.end_date;
  const todayPlans = inTripToday ? chronological.filter(item => item.day === todayIso) : [];
  const nextStop =
    chronological.find(item => !item.completed && item.day >= todayIso && item.day <= trip.end_date) ??
    chronological.find(item => !item.completed) ??
    null;

  return {
    total,
    completed,
    pending,
    inTripToday,
    todayPlans,
    nextStop,
  };
}

export type ParsedPlanDraft = {
  title: string;
  day: string;
  time: string;
  kind: 'Activity' | 'Stay' | 'Transport' | 'Dining';
  place: string;
  note: string;
};

/**
 * Deterministically parses pasted hotel, flight, dining, or activity confirmation
 * text into a structured plan item draft (Tern AI Assist offline parity).
 */
export function parseConfirmationToPlanItem(
  rawText: string,
  trip: Pick<Trip, 'start_date' | 'end_date'>,
  fallbackDay?: string,
): ParsedPlanDraft {
  const clean = rawText.replace(/\r/g, '').trim();
  if (!clean) throw Error('Paste a confirmation email or booking note first.');

  const lower = clean.toLowerCase();
  const kind: ParsedPlanDraft['kind'] =
    /\b(hotel|resort|villa|suite|check-in|check in|sanctuary|lodge|stay)\b/.test(lower) ? 'Stay' :
    /\b(flight|airline|airways|train|ferry|transfer|boat|departure|boarding)\b/.test(lower) ? 'Transport' :
    /\b(dinner|lunch|breakfast|restaurant|cafe|bistro|reservation|table)\b/.test(lower) ? 'Dining' :
    'Activity';

  const isoMatch = /\b(\d{4}-\d{2}-\d{2})\b/.exec(clean);
  const parsedDay = isoMatch && dateOK(isoMatch[1]) ? isoMatch[1] : null;
  let day = parsedDay ?? (fallbackDay && dateOK(fallbackDay) && fallbackDay >= trip.start_date && fallbackDay <= trip.end_date ? fallbackDay : trip.start_date);
  if (day < trip.start_date || day > trip.end_date) day = trip.start_date;

  let time = kind === 'Stay' ? '15:00' : '09:00';
  const amPmMatch = /\b(1[0-2]|0?[1-9]):([0-5]\d)\s*(am|pm)\b/i.exec(clean);
  const clockMatch = /\b([01]?\d|2[0-3]):([0-5]\d)\b/.exec(clean);
  if (amPmMatch) {
    let hour = Number(amPmMatch[1]) % 12;
    if (amPmMatch[3].toLowerCase() === 'pm') hour += 12;
    time = `${String(hour).padStart(2, '0')}:${amPmMatch[2]}`;
  } else if (clockMatch) {
    time = `${clockMatch[1].padStart(2, '0')}:${clockMatch[2]}`;
  }

  const refMatch = /\b(?:confirmation|conf|ref|booking|pnr|locator)\s*(?:#|:|no\.?|number)?\s*([A-Z0-9-]{4,18})\b/i.exec(clean);
  const placeMatch = /\b(?:at|@)\s+([A-Z0-9][^,\n.;]{2,50})/.exec(clean);
  const firstLine = clean.split('\n').map(l => l.trim()).find(Boolean) ?? clean;
  const title = firstLine.slice(0, 80);
  const place = placeMatch ? placeMatch[1].trim() : '';
  const noteParts = [refMatch ? `Confirmation ${refMatch[1].toUpperCase()}` : '', clean.replace(/\s+/g, ' ')].filter(Boolean);
  const note = noteParts.join(' · ').slice(0, 500);

  return { title, day, time, kind, place, note };
}

