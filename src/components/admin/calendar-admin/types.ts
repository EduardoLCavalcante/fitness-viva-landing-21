import { SpecialDate } from "@/integrations/supabase/schema";

// ── Types ──────────────────────────────────────────────────────────────────

export type EventType = "fechado" | "evento" | "confraternizacao";

export type NewSpecialDate = {
  month: string; // "YYYY-MM-DD" stored in the `month` column
  type: string;
  title: string;
  description: string | null;
};

export type EventFormData = {
  title: string;
  type: EventType;
  description: string;
};

// ── Constants ──────────────────────────────────────────────────────────────

export const EVENT_TYPE_CONFIG: Record<
  EventType,
  { label: string; dotColor: string; bgColor: string; textColor: string; borderColor: string }
> = {
  fechado: {
    label: "Academia Fechada",
    dotColor: "bg-red-500",
    bgColor: "bg-red-900/20",
    textColor: "text-red-300",
    borderColor: "border-red-800",
  },
  evento: {
    label: "Evento",
    dotColor: "bg-emerald-500",
    bgColor: "bg-emerald-900/20",
    textColor: "text-emerald-300",
    borderColor: "border-emerald-800",
  },
  confraternizacao: {
    label: "Confraternização",
    dotColor: "bg-yellow-500",
    bgColor: "bg-yellow-900/20",
    textColor: "text-yellow-300",
    borderColor: "border-yellow-800",
  },
};

// ── Pure Helper Functions ──────────────────────────────────────────────────

/**
 * Parses a "YYYY-MM" or "YYYY-MM-DD" string into a Date object.
 * Falls back to the first day of the month when day is missing.
 */
export const parseMonthString = (monthString: string): Date => {
  const parts = monthString.split("-");
  const year = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1;
  const day = parts[2] ? parseInt(parts[2], 10) : 1;
  return new Date(year, month, day);
};

/**
 * Formats a Date into "YYYY-MM-DD" for storage in the `month` column.
 */
export const formatDateToStorage = (date: Date): string => {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
};

/**
 * Formats a Date into a readable pt-BR date string.
 */
export const formatDateDisplay = (date: Date): string => {
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

/**
 * Checks if a SpecialDate falls on a given day.
 */
export const isEventOnDate = (event: SpecialDate, date: Date): boolean => {
  const eventDate = parseMonthString(event.month);
  return (
    eventDate.getFullYear() === date.getFullYear() &&
    eventDate.getMonth() === date.getMonth() &&
    eventDate.getDate() === date.getDate()
  );
};

/**
 * Checks if a SpecialDate falls in a given month (by year+month).
 */
export const isEventInMonth = (event: SpecialDate, date: Date): boolean => {
  const eventDate = parseMonthString(event.month);
  return (
    eventDate.getFullYear() === date.getFullYear() &&
    eventDate.getMonth() === date.getMonth()
  );
};

/**
 * Returns all events that fall on a specific date.
 */
export const getEventsForDate = (
  events: SpecialDate[],
  date: Date
): SpecialDate[] => {
  return events.filter((event) => isEventOnDate(event, date));
};

/**
 * Returns the default empty form data.
 */
export const getEmptyFormData = (): EventFormData => ({
  title: "",
  type: "evento",
  description: "",
});
