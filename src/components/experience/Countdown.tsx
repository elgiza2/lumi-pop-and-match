import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { campaignRemaining, CAMPAIGN_STARTED_AT } from "@/lib/experience";
export function Countdown() {
  const [now, setNow] = useState(CAMPAIGN_STARTED_AT);
  useEffect(() => {
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const left = Math.floor(campaignRemaining(now) / 1000);
  return (
    <section className="listing-band" aria-label="Listing and distribution countdown">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-sm font-medium">
          <CalendarDays className="size-4 text-primary" /> Listing & airdrop
        </span>
        <span className="text-xs text-muted-foreground">
          December 30 <ArrowUpRight className="inline size-3" />
        </span>
      </div>
      <div className="mt-3 flex items-end justify-between">
        <p className="text-3xl font-semibold tabular-nums">
          {Math.floor(left / 86400)}
          <small>d </small>
          {String(Math.floor((left % 86400) / 3600)).padStart(2, "0")}
          <small>h </small>
          {String(Math.floor((left % 3600) / 60)).padStart(2, "0")}
          <small>m </small>
          <span className="text-muted-foreground">
            {String(left % 60).padStart(2, "0")}
            <small>s</small>
          </span>
        </p>
        <span className="text-xs text-primary">TON</span>
      </div>
      <div className="mt-4 h-1 overflow-hidden rounded-full bg-secondary">
        <div className="h-full w-3/4 bg-primary" />
      </div>
    </section>
  );
}
