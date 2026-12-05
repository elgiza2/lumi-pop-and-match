import { createFileRoute, Link } from "@tanstack/react-router";
import { Gift, Users, Zap, Wallet, RotateCw, Ticket, Sparkles, ArrowRight } from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { UserHeader } from "@/components/gram/UserHeader";
import { GramIcon } from "@/components/gram/GramIcon";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/experience/Countdown";
import { useMining } from "@/hooks/use-mining";
import { formatUsd, pricesQuery, usePrices } from "@/lib/gram-price";
import {
  COIN_SYMBOL,
  dailyMiningCap,
  nextSessionReward,
  SESSION_MS,
  sessionProgress,
} from "@/lib/mining";
import { experienceHead } from "@/lib/experience";
import spinArt from "@/assets/experience/spin.png.asset.json";
import walletArt from "@/assets/experience/wallet.png.asset.json";
import { haptic } from "@/lib/telegram";
export const Route = createFileRoute("/")({
  head: () =>
    experienceHead(
      "Mining",
      "Your LUMI mining balance, daily spin, withdrawal pass and listing countdown.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(pricesQuery),
  component: HomePage,
});
function HomePage() {
  const prices = usePrices(Route.useLoaderData());
  const { state, now, start, claim } = useMining();
  const progress = sessionProgress(state, now);
  const mining = state.sessionStartedAt != null;
  const done = mining && progress >= 1;
  const reward = nextSessionReward(state, now);
  const liveCoins = state.coins + (mining ? reward * progress : 0);
  const cap = dailyMiningCap(state);
  const left = Math.max(0, SESSION_MS - (now - (state.sessionStartedAt ?? now)));
  const seconds = Math.ceil(left / 1000);
  const time = `${Math.floor(seconds / 3600)}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  return (
    <AppScreen home>
      <UserHeader balance={state.coins} />
      <section className="home-balance" data-enter>
        <p>Your balance</p>
        <div className="balance-number">
          <GramIcon />
          <h1>{liveCoins.toLocaleString("en-US", { maximumFractionDigits: 3 })}</h1>
        </div>
        <p className="balance-currency">
          {COIN_SYMBOL} <span className="mx-2">·</span>{" "}
          {prices.coin != null ? formatUsd(liveCoins * prices.coin) : "$—"}
        </p>
      </section>
      <div className="home-actions" data-enter>
        {(
          [
            { to: "/spin", label: "Spin", Icon: RotateCw },
            { to: "/pass", label: "Pass", Icon: Ticket },
            { to: "/characters", label: "Characters", Icon: Sparkles },
            { to: "/wallet", label: "Wallet", Icon: Wallet },
          ] as const
        ).map((x) => (
          <Button asChild variant="ghost" className="home-action" key={x.to}>
            <Link to={x.to}>
              <span>
                <x.Icon className="size-5" />
              </span>
              {x.label}
            </Link>
          </Button>
        ))}
      </div>
      <section className="mining-area" data-enter>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-semibold">
            <span
              className={`size-1.5 rounded-full ${mining ? "bg-success animate-live" : "bg-primary"}`}
            />
            {done ? "Ready to collect" : mining ? "Mining in progress" : "Your mining"}
          </span>
          <span className="text-xs text-muted-foreground">2-hour session</span>
        </div>
        <div className="mining-stats">
          <div>
            <strong>{reward}</strong>
            <small>LUMI / session</small>
          </div>
          <div>
            <strong>
              {state.minedToday}
              <span className="text-xs font-normal text-muted-foreground"> / {cap}</span>
            </strong>
            <small>Mined today</small>
          </div>
          <div>
            <strong className="text-primary">
              {mining ? `${Math.floor(progress * 100)}%` : "Ready"}
            </strong>
            <small>Status</small>
          </div>
        </div>
        <div className="stone-progress mb-4">
          <div style={{ width: `${mining ? progress * 100 : 0}%` }} />
        </div>
        <Button
          className="primary-action w-full"
          disabled={(mining && !done) || (!mining && reward <= 0)}
          onClick={() => {
            haptic("medium");
            if (done) claim();
            else start();
          }}
        >
          {done ? <Gift /> : <Zap />}
          {done
            ? `Collect ${reward} LUMI`
            : mining
              ? `Mining · ${time}`
              : reward > 0
                ? "Start mining"
                : "Daily limit reached"}
        </Button>
      </section>
      <section className="home-card-grid" aria-label="Explore" data-enter>
        <Link to="/spin" className="image-action-card">
          <img src={spinArt.url} alt="Blue glass reward coin" />
          <div className="image-card-top">
            <small>DAILY REWARDS</small>
            <h2>Lucky spin</h2>
          </div>
          <div className="image-card-bottom">
            <span>
              Open <ArrowRight className="size-3" />
            </span>
            <RotateCw className="size-4 text-primary" />
          </div>
        </Link>
        <Link to="/wallet" className="image-action-card">
          <img src={walletArt.url} alt="Blue glass wallet" />
          <div className="image-card-top">
            <small>YOUR ASSETS</small>
            <h2>Wallet</h2>
          </div>
          <div className="image-card-bottom">
            <span>
              Open <ArrowRight className="size-3" />
            </span>
            <Wallet className="size-4 text-primary" />
          </div>
        </Link>
      </section>
      <div className="mt-5">
        <Countdown />
      </div>
      <Button asChild variant="ghost" className="mt-4 w-full justify-between px-0 text-sm">
        <Link to="/ranks">
          <span className="inline-flex items-center gap-2">
            <Users className="size-4 text-gold" /> 30,000 GRAM community contest
          </span>
          <ArrowRight className="size-4" />
        </Link>
      </Button>
      <Button
        asChild
        variant="ghost"
        className="w-full justify-between px-0 text-sm text-muted-foreground"
      >
        <Link to="/games">
          <span>Mini games</span>
          <ArrowRight className="size-4" />
        </Link>
      </Button>
    </AppScreen>
  );
}
