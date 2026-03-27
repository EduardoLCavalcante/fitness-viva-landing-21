import { useState } from "react";
import { SpecialDate } from "@/integrations/supabase/schema";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  EVENT_TYPE_CONFIG,
  EventType,
  getEventsForDate,
  isEventInMonth,
} from "./types";

// ── Helper: generate calendar grid for a month ─────────────────────────────

const WEEKDAY_LABELS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

type CalendarDay = {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
};

const buildCalendarDays = (month: Date): CalendarDay[] => {
  const year = month.getFullYear();
  const m = month.getMonth();
  const today = new Date();

  const firstDay = new Date(year, m, 1);
  const lastDay = new Date(year, m + 1, 0);

  const startOffset = firstDay.getDay(); // 0=Sun
  const daysInMonth = lastDay.getDate();

  const days: CalendarDay[] = [];

  // Previous month padding
  for (let i = startOffset - 1; i >= 0; i--) {
    const date = new Date(year, m, -i);
    days.push({ date, isCurrentMonth: false, isToday: false });
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, m, d);
    const isToday =
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
    days.push({ date, isCurrentMonth: true, isToday });
  }

  // Next month padding (fill to 42 cells = 6 weeks)
  const remaining = 42 - days.length;
  for (let i = 1; i <= remaining; i++) {
    const date = new Date(year, m + 1, i);
    days.push({ date, isCurrentMonth: false, isToday: false });
  }

  return days;
};

// ── Day Cell Component ──────────────────────────────────────────────────────

type DayCellProps = {
  day: CalendarDay;
  events: SpecialDate[];
  onSelect: (date: Date) => void;
};

const DayCell = ({ day, events, onSelect }: DayCellProps) => {
  const dayEvents = getEventsForDate(events, day.date);
  const hasEvents = dayEvents.length > 0;

  return (
    <button
      type="button"
      onClick={() => onSelect(day.date)}
      className={`
        relative flex flex-col items-center justify-start
        min-h-[72px] sm:min-h-[80px] p-1.5 rounded-lg border transition-all duration-200
        ${day.isCurrentMonth
          ? "border-gray-800 hover:border-maisvida-green/50 hover:bg-gray-800/60 cursor-pointer"
          : "border-transparent opacity-30 cursor-default"
        }
        ${day.isToday ? "ring-2 ring-maisvida-green/60 bg-gray-800/40" : ""}
        ${hasEvents ? "bg-gray-800/30" : ""}
      `}
    >
      {/* Day number */}
      <span
        className={`
          text-sm font-medium leading-none mb-1
          ${day.isToday ? "text-maisvida-green font-bold" : ""}
          ${day.isCurrentMonth ? "text-gray-200" : "text-gray-600"}
        `}
      >
        {day.date.getDate()}
      </span>

      {/* Event indicators (dots) */}
      {hasEvents && (
        <div className="flex flex-wrap gap-0.5 justify-center mt-auto">
          {dayEvents.slice(0, 3).map((event) => {
            const config = EVENT_TYPE_CONFIG[event.type as EventType];
            return (
              <span
                key={event.id}
                className={`w-2 h-2 rounded-full ${config?.dotColor ?? "bg-gray-500"}`}
                title={event.title}
              />
            );
          })}
          {dayEvents.length > 3 && (
            <span className="text-[10px] text-gray-400 leading-none">
              +{dayEvents.length - 3}
            </span>
          )}
        </div>
      )}
    </button>
  );
};

// ── Main CalendarGrid Component ─────────────────────────────────────────────

type CalendarGridProps = {
  events: SpecialDate[];
  onDateSelect: (date: Date) => void;
};

export const CalendarGrid = ({ events, onDateSelect }: CalendarGridProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const navigateMonth = (direction: number) => {
    const next = new Date(currentMonth);
    next.setMonth(next.getMonth() + direction);
    setCurrentMonth(next);
  };

  const monthLabel = currentMonth.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });

  const days = buildCalendarDays(currentMonth);

  // Filter events relevant to the displayed month for performance
  const monthEvents = events.filter((e) => isEventInMonth(e, currentMonth));

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-6">
      {/* Header: navigation */}
      <div className="flex items-center justify-between mb-5">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigateMonth(-1)}
          className="text-gray-400 hover:text-white hover:bg-gray-800"
          aria-label="Mês anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <h3 className="text-lg sm:text-xl font-semibold capitalize text-white">
          {monthLabel}
        </h3>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigateMonth(1)}
          className="text-gray-400 hover:text-white hover:bg-gray-800"
          aria-label="Próximo mês"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 mb-1">
        {WEEKDAY_LABELS.map((label) => (
          <div
            key={label}
            className="text-center text-xs font-medium text-gray-500 py-2"
          >
            {label}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, idx) => (
          <DayCell
            key={idx}
            day={day}
            events={monthEvents}
            onSelect={day.isCurrentMonth ? onDateSelect : () => {}}
          />
        ))}
      </div>
    </div>
  );
};
