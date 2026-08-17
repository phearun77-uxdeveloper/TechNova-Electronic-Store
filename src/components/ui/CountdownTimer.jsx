import { useEffect, useState } from "react";

function getTimeLeft(targetTime) {
  const diff = Math.max(0, targetTime - Date.now());
  return {
    hours: Math.floor(diff / (1000 * 60 * 60)),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff <= 0,
  };
}

// targetTime persists across refreshes for the session so the countdown feels real
function getTargetTime() {
  const key = "technova.flashsale.target";
  const stored = sessionStorage.getItem(key);
  if (stored && Number(stored) > Date.now()) return Number(stored);
  const target = Date.now() + 1000 * 60 * 60 * 8; // 8 hour window
  sessionStorage.setItem(key, String(target));
  return target;
}

export default function CountdownTimer({ variant = "dark" }) {
  const [target] = useState(getTargetTime);
  const [time, setTime] = useState(() => getTimeLeft(target));

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(timer);
  }, [target]);

  const pad = (n) => String(n).padStart(2, "0");
  const cellClass =
    variant === "dark"
      ? "bg-white/10 text-white border-white/15"
      : "bg-ink text-white border-ink";

  return (
    <div className="flex items-center gap-2" role="timer" aria-live="off">
      {[
        { label: "HRS", value: time.hours },
        { label: "MIN", value: time.minutes },
        { label: "SEC", value: time.seconds },
      ].map((unit, i) => (
        <div key={unit.label} className="flex items-center gap-2">
          <div className={`flex flex-col items-center rounded-lg border px-2.5 py-1.5 min-w-[46px] ${cellClass}`}>
            <span className="font-mono text-lg font-bold leading-none">{pad(unit.value)}</span>
            <span className="mt-1 text-[9px] font-semibold tracking-wider opacity-70">{unit.label}</span>
          </div>
          {i < 2 && <span className="font-bold opacity-40">:</span>}
        </div>
      ))}
    </div>
  );
}
