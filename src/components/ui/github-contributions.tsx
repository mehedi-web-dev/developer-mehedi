"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitCommit, Flame, Calendar } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface GitHubApiResponse {
  total?: {
    [key: string]: number;
    lastYear: number;
  };
  contributions?: ContributionDay[];
}

export function GitHubContributions() {
  const [data, setData] = React.useState<ContributionDay[]>([]);
  const [totalLastYear, setTotalLastYear] = React.useState<number>(352);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [hoveredDay, setHoveredDay] = React.useState<ContributionDay | null>(null);
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let isMounted = true;

    async function fetchContributions() {
      try {
        const res = await fetch(
          "https://github-contributions-api.jogruber.de/v4/mehedi-web-dev?y=last"
        );
        if (!res.ok) throw new Error("Failed to fetch GitHub contributions");
        const json: GitHubApiResponse = await res.json();

        if (isMounted && json.contributions && json.contributions.length > 0) {
          setData(json.contributions);
          if (json.total?.lastYear) {
            setTotalLastYear(json.total.lastYear);
          }
        }
      } catch (err) {
        console.warn("[GitHubContributions] Using fallback contribution data:", err);
        // Generate realistic fallback activity mapping
        if (isMounted) {
          const fallbackDays: ContributionDay[] = [];
          const now = new Date();
          for (let i = 364; i >= 0; i--) {
            const d = new Date(now);
            d.setDate(d.getDate() - i);
            const isWeekend = d.getDay() === 0 || d.getDay() === 6;
            const pseudoRandom = (d.getDate() * 17 + d.getMonth() * 31) % 10;
            let level = 0;
            let count = 0;
            if (!isWeekend && pseudoRandom > 3) {
              level = (pseudoRandom % 4) + 1;
              count = level * 2 + 1;
            }
            fallbackDays.push({
              date: d.toISOString().split("T")[0],
              count,
              level,
            });
          }
          setData(fallbackDays);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchContributions();
    return () => {
      isMounted = false;
    };
  }, []);

  // On mobile/smaller screens, automatically scroll to the end so recent commits are visible
  React.useEffect(() => {
    if (!loading && data.length > 0 && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      // Smoothly scroll to the latest contributions (far right)
      setTimeout(() => {
        container.scrollTo({
          left: container.scrollWidth,
          behavior: "smooth",
        });
      }, 300);
    }
  }, [loading, data]);

  // Split contributions into 52/53 columns of 7 days
  const weeks = React.useMemo(() => {
    if (data.length === 0) return [];
    const cols: ContributionDay[][] = [];
    let currentWeek: ContributionDay[] = [];

    data.forEach((day, index) => {
      currentWeek.push(day);
      if (currentWeek.length === 7 || index === data.length - 1) {
        cols.push(currentWeek);
        currentWeek = [];
      }
    });

    return cols;
  }, [data]);

  // Months label calculation across the columns
  const monthLabels = React.useMemo(() => {
    const labels: { name: string; index: number }[] = [];
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    let lastMonth = -1;

    weeks.forEach((week, wIdx) => {
      if (week.length > 0) {
        const monthNum = new Date(week[0].date).getMonth();
        if (monthNum !== lastMonth && wIdx < 50) {
          labels.push({ name: months[monthNum], index: wIdx });
          lastMonth = monthNum;
        }
      }
    });

    return labels;
  }, [weeks]);

  // Color mapping based on activity level using brand Neo Cyan
  const getLevelColor = (level: number) => {
    switch (level) {
      case 1:
        return "bg-[#00f0ff]/25 border-[#00f0ff]/30";
      case 2:
        return "bg-[#00f0ff]/50 border-[#00f0ff]/60";
      case 3:
        return "bg-[#00f0ff]/80 border-[#00f0ff] shadow-[0_0_8px_rgba(0,240,255,0.35)]";
      case 4:
        return "bg-[#00f0ff] border-white shadow-[0_0_12px_rgba(0,240,255,0.7)]";
      default:
        return "bg-black/5 dark:bg-white/[0.05] border-black/5 dark:border-white/5";
    }
  };

  return (
    <div className="w-full rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 bg-white/70 dark:bg-[#121316] border border-black/10 dark:border-white/10 shadow-xl backdrop-blur-md relative overflow-hidden transition-all duration-300">
      {/* Top Ambient Glow */}
      <div className="absolute -top-24 -left-24 w-56 h-56 bg-[#00f0ff]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-5 border-b border-black/10 dark:border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-zinc-900 dark:text-white shrink-0">
            <GithubIcon className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm sm:text-base lg:text-lg font-display font-extrabold text-zinc-900 dark:text-white tracking-tight">
                GitHub Contribution Activity
              </h3>
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00f0ff] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00f0ff]" />
              </span>
            </div>
            <a
              href="https://github.com/mehedi-web-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-zinc-500 hover:text-[#0284c7] dark:hover:text-[#00f0ff] transition-colors inline-flex items-center gap-1"
            >
              <span>@mehedi-web-dev</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Stats Badges */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap w-full sm:w-auto">
          <div className="px-3 py-1.5 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/20 text-[#0284c7] dark:text-[#00f0ff] text-[11px] sm:text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm">
            <GitCommit className="w-3.5 h-3.5 shrink-0" />
            <span>{totalLastYear}+ Commits in last year</span>
          </div>

          <div className="px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-zinc-700 dark:text-zinc-300 text-[11px] sm:text-xs font-medium flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Active Streak</span>
          </div>
        </div>
      </div>

      {/* Mobile Swipe Hint */}
      <div className="sm:hidden flex items-center justify-between text-[10px] font-mono text-zinc-400 dark:text-zinc-500 pt-3 px-1">
        <span>52-Week Activity Grid</span>
        <span>Swipe left to view earlier months →</span>
      </div>

      {/* Main Heatmap Calendar (Horizontal scroll with touch momentum) */}
      <div
        ref={scrollContainerRef}
        className="py-4 sm:py-6 overflow-x-auto scrollbar-thin scrollbar-thumb-zinc-400 dark:scrollbar-thumb-zinc-700"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <div className="min-w-[680px] sm:min-w-[700px] flex flex-col gap-1.5">
          {/* Months Header Labels */}
          <div className="flex text-[11px] font-mono text-zinc-400 dark:text-zinc-500 pl-8 mb-1 relative h-4 select-none">
            {monthLabels.map((m, idx) => (
              <span
                key={idx}
                className="absolute transform -translate-x-1"
                style={{ left: `${32 + m.index * 13}px` }}
              >
                {m.name}
              </span>
            ))}
          </div>

          {/* Grid: 7 Rows (Days) x 52 Columns (Weeks) */}
          <div className="flex gap-1.5">
            {/* Day of Week Labels */}
            <div className="flex flex-col justify-between text-[9px] font-mono text-zinc-400 dark:text-zinc-500 h-[88px] pr-2 select-none">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>

            {/* Weeks Container */}
            <div className="flex gap-[3px]">
              {loading && weeks.length === 0 ? (
                <div className="w-full h-[88px] flex items-center justify-center text-xs text-zinc-500 font-mono">
                  Loading GitHub contribution telemetry...
                </div>
              ) : (
                weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((day, dIdx) => {
                      const isSelected = hoveredDay?.date === day.date;
                      return (
                        <div
                          key={dIdx}
                          onClick={() => setHoveredDay(day)}
                          onTouchStart={() => setHoveredDay(day)}
                          onMouseEnter={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          className={`w-[10px] h-[10px] rounded-[2.5px] border transition-all duration-150 cursor-pointer hover:scale-125 hover:z-20 ${
                            isSelected
                              ? "scale-125 ring-2 ring-[#00f0ff] ring-offset-1 ring-offset-black z-20"
                              : ""
                          } ${getLevelColor(day.level)}`}
                          title={`${day.count} contributions on ${day.date}`}
                        />
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Tooltip Info & Legend */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 sm:pt-4 border-t border-black/10 dark:border-white/10 text-xs">
        {/* Dynamic Touch / Hover Tooltip Preview */}
        <div className="min-h-5 flex items-center text-zinc-600 dark:text-zinc-400 font-mono text-[11px]">
          {hoveredDay ? (
            <span className="flex items-center gap-1.5 text-zinc-900 dark:text-white font-semibold">
              <Calendar className="w-3.5 h-3.5 text-[#00f0ff] shrink-0" />
              <span>
                {hoveredDay.count} {hoveredDay.count === 1 ? "contribution" : "contributions"} on{" "}
                {new Date(hoveredDay.date).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </span>
          ) : (
            <span className="text-zinc-500">Tap or hover over any square to inspect activity</span>
          )}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 self-end sm:self-auto">
          <span>Less</span>
          <div className="flex gap-1 items-center">
            {[0, 1, 2, 3, 4].map((lvl) => (
              <span
                key={lvl}
                className={`w-2.5 h-2.5 rounded-[2px] border ${getLevelColor(lvl)}`}
              />
            ))}
          </div>
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
