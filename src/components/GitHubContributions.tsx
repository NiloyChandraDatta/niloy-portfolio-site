import { useEffect, useRef, useState } from "react";
import { FaGithub } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import { portfolio } from "../data/portfolio";

type Contribution = {
  date: string;
  count: number;
  level: number;
};

type ContributionData = {
  total: Record<string, number>;
  contributions: Contribution[];
};

const START_DATE = "2026-02-01";
const REFRESH_INTERVAL_MS = 60 * 60 * 1000;

const colors = [
  "bg-slate-800",
  "bg-slate-700",
  "bg-blue-700",
  "bg-blue-600",
  "bg-blue-400"
];

const username = new URL(portfolio.socials.github).pathname.split("/").filter(Boolean)[0];

function isContributionData(value: unknown): value is ContributionData {
  if (typeof value !== "object" || value === null) return false;
  const data = value as Partial<ContributionData>;
  return (
    typeof data.total === "object" &&
    data.total !== null &&
    Array.isArray(data.contributions) &&
    data.contributions.every(
      (day) =>
        typeof day.date === "string" &&
        typeof day.count === "number" &&
        Number.isInteger(day.level) &&
        day.level >= 0 &&
        day.level <= 4
    )
  );
}

function getTodayInDhaka(): string {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());
  const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${date.year}-${date.month}-${date.day}`;
}

function getContributionsToDate(contributions: Contribution[]): Contribution[] {
  const today = getTodayInDhaka();
  return contributions
    .filter((day) => day.date >= START_DATE && day.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function getWeeks(contributions: Contribution[]): (Contribution | null)[][] {
  if (contributions.length === 0) return [];

  const firstDay = new Date(`${contributions[0].date}T12:00:00Z`).getUTCDay();
  const days: (Contribution | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...contributions
  ];

  return Array.from({ length: Math.ceil(days.length / 7) }, (_, index) =>
    days.slice(index * 7, index * 7 + 7)
  );
}

const GitHubContributions = () => {
  const [data, setData] = useState<ContributionData | null>(null);
  const [error, setError] = useState(false);
  const calendarScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadContributions = async () => {
      try {
        const currentYear = Number(getTodayInDhaka().slice(0, 4));
        const startYear = Number(START_DATE.slice(0, 4));
        const years = Array.from({ length: currentYear - startYear + 1 }, (_, index) => startYear + index);
        const results = await Promise.all(years.map(async (year) => {
          const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`, {
            signal: controller.signal
          });
          if (!response.ok) throw new Error("Could not load contributions");
          const result: unknown = await response.json();
          if (!isContributionData(result)) throw new Error("Invalid contribution data");
          return result;
        }));

        if (controller.signal.aborted) return;
        setData({
          total: Object.assign({}, ...results.map((result) => result.total)),
          contributions: results.flatMap((result) => result.contributions)
        });
        setError(false);
      } catch (reason) {
        if (reason instanceof Error && reason.name === "AbortError") return;
        setError(true);
      }
    };

    void loadContributions();
    const refreshTimer = window.setInterval(() => void loadContributions(), REFRESH_INTERVAL_MS);

    return () => {
      controller.abort();
      window.clearInterval(refreshTimer);
    };
  }, []);

  useEffect(() => {
    const scroller = calendarScrollRef.current;
    if (!data || !scroller) return;

    const scrollToLatest = () => {
      scroller.scrollLeft = scroller.scrollWidth;
    };
    scrollToLatest();

    const resizeObserver = new ResizeObserver(scrollToLatest);
    resizeObserver.observe(scroller);
    return () => resizeObserver.disconnect();
  }, [data]);

  const contributions = getContributionsToDate(data?.contributions ?? []);
  const total = contributions.reduce((sum, day) => sum + day.count, 0);
  const weeks = getWeeks(contributions);

  return (
    <section id="github" className="py-14 md:py-20 bg-slate-900/50">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 max-w-6xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-100">
              GitHub Contributions
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              My activity since February 2026.
            </p>
          </div>
          <a
            href={portfolio.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-slate-100 transition-colors"
          >
            <FaGithub size={17} /> View GitHub profile <FiArrowUpRight size={16} />
          </a>
        </div>

        <div className="minimal-card p-4 sm:p-7">
          {error ? (
            <p className="text-sm text-slate-400" role="status">
              Contribution data is unavailable right now. Visit my GitHub profile to see the latest activity.
            </p>
          ) : data ? (
            <>
              <p className="text-slate-200 font-semibold mb-6">
                {total.toLocaleString()} contributions since February 2026
              </p>
              <div ref={calendarScrollRef} className="overflow-x-auto pb-2">
                <div className="min-w-max">
                  <div className="flex gap-1 pl-8 mb-2 text-xs text-slate-500">
                    {weeks.map((week, index) => {
                      const firstOfMonth = week.find((day) => day?.date.endsWith("-01"));
                      return (
                        <span key={index} className="w-3 text-center shrink-0">
                          {firstOfMonth
                            ? new Date(`${firstOfMonth.date}T12:00:00Z`).toLocaleString("en-US", { month: "short", timeZone: "UTC" })
                            : ""}
                        </span>
                      );
                    })}
                  </div>
                  <div className="flex gap-2">
                    <div className="grid grid-rows-7 gap-1 text-[10px] text-slate-500 leading-3">
                      {["", "Mon", "", "Wed", "", "Fri", ""].map((label, index) => (
                        <span key={index} className="h-3">{label}</span>
                      ))}
                    </div>
                    <div className="flex gap-1" aria-label="GitHub contributions since February 2026">
                      {weeks.map((week, index) => (
                        <div key={index} className="grid grid-rows-7 gap-1">
                          {Array.from({ length: 7 }, (_, dayIndex) => {
                            const day = week[dayIndex];
                            return day ? (
                              <span
                                key={day.date}
                                className={`h-3 w-3 rounded-[3px] ${colors[day.level]}`}
                                title={`${day.count} contributions on ${day.date}`}
                                aria-label={`${day.count} contributions on ${day.date}`}
                              />
                            ) : (
                              <span key={dayIndex} className="h-3 w-3" aria-hidden="true" />
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-end gap-1.5 mt-4 text-xs text-slate-500">
                <span className="mr-1">Less</span>
                {colors.map((color) => (
                  <span key={color} className={`h-3 w-3 rounded-[3px] ${color}`} />
                ))}
                <span className="ml-1">More</span>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-400" role="status">Loading GitHub contributions...</p>
          )}
        </div>
      </div>
    </section>
  );
};

export default GitHubContributions;
