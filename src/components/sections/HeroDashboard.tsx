/**
 * Декоративний мокап дашборда Sentio для Hero (як «скріншот продукту»).
 * Суто ілюстрація — статичні підписи не локалізуються (aria-hidden від скрінрідерів).
 */

const themes = [
  { label: "Onboarding flow", value: 78, tone: "success" as const, delta: "+14%" },
  { label: "Pricing clarity", value: 52, tone: "gold" as const, delta: "+6%" },
  { label: "Mobile app speed", value: 34, tone: "danger" as const, delta: "−9%" },
  { label: "Search relevance", value: 61, tone: "blue" as const, delta: "+3%" },
];

const barColor: Record<"success" | "gold" | "danger" | "blue", string> = {
  success: "bg-success",
  gold: "bg-gold",
  danger: "bg-danger",
  blue: "bg-blue",
};

// Міні-спарклайн тренду настрою (декоративний).
const SPARK = "M0 26 L18 22 L36 24 L54 16 L72 18 L90 10 L108 12 L126 4";

export function HeroDashboard() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-[max(24px,calc(50%-600px))] top-1/2 hidden w-[400px] -translate-y-1/2 max-[1180px]:w-[340px] min-[1101px]:block"
    >
      <div className="rounded-[20px] border border-line-strong bg-bg-card/95 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm">
        {/* Шапка-«вікно» */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-[9px] w-[9px] rounded-full bg-success" />
            <span className="text-[0.78rem] font-semibold text-t1">Customer insights</span>
          </div>
          <span className="rounded-full bg-bg-2 px-2 py-0.5 text-[0.62rem] font-medium text-t3">
            This week
          </span>
        </div>

        {/* Зведення + спарклайн */}
        <div className="mb-5 flex items-end justify-between rounded-[12px] border border-line bg-bg-2 px-4 py-3">
          <div>
            <div className="font-head text-[1.6rem] font-extrabold leading-none tracking-[-0.03em] text-t1">
              1,284
            </div>
            <div className="mt-1 text-[0.66rem] text-t3">new feedback items</div>
          </div>
          <svg
            width="126"
            height="30"
            viewBox="0 0 126 30"
            fill="none"
            className="text-gold"
            aria-hidden="true"
          >
            <path
              d={SPARK}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Теми з настроями */}
        <div className="mb-1.5 flex items-center justify-between text-[0.64rem] font-semibold uppercase tracking-[0.06em] text-t3">
          <span>Top themes</span>
          <span>Sentiment</span>
        </div>
        <div className="flex flex-col gap-3">
          {themes.map((theme) => (
            <div key={theme.label} className="flex items-center gap-3">
              <span className="w-[108px] flex-shrink-0 truncate text-[0.74rem] text-t2">
                {theme.label}
              </span>
              <span className="h-[6px] flex-1 overflow-hidden rounded-full bg-bg-2">
                <span
                  className={`block h-full rounded-full ${barColor[theme.tone]}`}
                  style={{ width: `${theme.value}%` }}
                />
              </span>
              <span className="w-[34px] flex-shrink-0 text-right text-[0.66rem] font-semibold text-t3">
                {theme.delta}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
