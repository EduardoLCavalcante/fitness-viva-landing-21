import { EVENT_TYPE_CONFIG, EventType } from "./types";

type CalendarLegendProps = {
  className?: string;
};

export const CalendarLegend = ({ className = "" }: CalendarLegendProps) => {
  const types = Object.entries(EVENT_TYPE_CONFIG) as [
    EventType,
    (typeof EVENT_TYPE_CONFIG)[EventType],
  ][];

  return (
    <div
      className={`bg-gray-900 border border-gray-800 rounded-xl p-4 sm:p-5 ${className}`}
    >
      <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-3">
        Legenda
      </h4>
      <div className="flex flex-wrap gap-4">
        {types.map(([key, config]) => (
          <div key={key} className="flex items-center gap-2">
            <span className={`w-3 h-3 rounded-full ${config.dotColor}`} />
            <span className="text-sm text-gray-400">{config.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
