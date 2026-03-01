"use client";

import * as React from "react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
} from "date-fns";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarProps {
  value?: Date;
  onSelect?: (date: Date) => void;
  className?: string;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function Calendar({ value, onSelect, className }: CalendarProps) {
  const [viewMonth, setViewMonth] = React.useState(value ? startOfMonth(value) : startOfMonth(new Date()));

  React.useEffect(() => {
    if (value) setViewMonth(startOfMonth(value));
  }, [value?.getTime()]);

  const interval = { start: startOfWeek(startOfMonth(viewMonth)), end: endOfWeek(endOfMonth(viewMonth)) };
  const days = eachDayOfInterval(interval);

  return (
    <div className={cn("rounded-xl border border-[#1E2D4A] bg-[#151D35] p-3", className)}>
      <div className="flex items-center justify-between px-1 pb-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-[#94A3B8] hover:bg-[#1E2D4A] hover:text-[#F8FAFC]"
          onClick={() => setViewMonth((m) => subMonths(m, 1))}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <span className="text-sm font-medium text-[#F8FAFC]">{format(viewMonth, "MMMM yyyy")}</span>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-[#94A3B8] hover:bg-[#1E2D4A] hover:text-[#F8FAFC]"
          onClick={() => setViewMonth((m) => addMonths(m, 1))}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center text-xs">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-1.5 font-medium text-[#475569]">
            {d}
          </div>
        ))}
        {days.map((day) => {
          const sameMonth = isSameMonth(day, viewMonth);
          const selected = value && isSameDay(day, value);
          return (
            <button
              key={day.toISOString()}
              type="button"
              onClick={() => onSelect?.(day)}
              className={cn(
                "h-8 w-8 rounded-md text-[13px] transition-colors",
                sameMonth ? "text-[#F8FAFC]" : "text-[#475569]",
                selected && "bg-[#4F8EF7] text-white",
                !selected && sameMonth && "hover:bg-[#1E2D4A]",
                isToday(day) && !selected && "font-semibold text-[#4F8EF7]"
              )}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>
    </div>
  );
}
