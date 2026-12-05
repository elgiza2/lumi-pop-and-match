import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Gift,
  Users,
  Zap,
  Wallet,
  RotateCw,
  Ticket,
  Sparkles,
  ArrowRight,
  Trophy,
} from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { UserHeader } from "@/components/gram/UserHeader";
import { GramIcon } from "@/components/gram/GramIcon";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/experience/Countdown";
import { Companion } from "@/components/experience/Companion";
import { useCharacter } from "@/components/experience/ThemeProvider";
import { useMining } from "@/hooks/use-mining";
import { formatUsd, pricesQuery, usePrices } from "@/lib/gram-price";
import {
  COIN_SYMBOL,
  dailyMiningCap,
  nextSessionReward,
  SESSION_MS,
  sessionProgress,
} from "@/lib/mining";
import { experienceHead, characters } from "@/lib/experience";
import spinArt from "@/assets/rebuild/slot.webp.asset.json";
import walletArt from "@/assets/rebuild/wallet.webp.asset.json";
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
  const { character } = useCharacter();
  const selected = characters.find((x) => x.id === character);
  const progress = sessionProgress(state, now);
  const mining = state.sessionStartedAt != null;
  const done = mining && progress >= 1;
  const reward = nextSessionReward(state, now);
  const liveCoins = state.coins + (mining ? reward * progress : 0);
  const cap = dailyMiningCap(state);
  const seconds = Math.ceil(
    Math.max(0, SESSION_MS - (now - (state.sessionStartedAt ?? now))) / 1000,
  );
  const time = `${Math.floor(seconds / 3600)}:${String(Math.floor((seconds % 3600) / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  return (
    <AppScreen home>
      <UserHeader balance={state.coins} />
      <section className="home-balance" data-enter>
        <p>Total balance</p>
        <div className="balance-number">
          <GramIcon />
          <h1>{liveCoins.toLocaleString("en-US", { maximumFractionDigits: 3 })}</h1>
        </div>
        <p className="balance-currency">
          {COIN_SYMBOL}
          <span className="mx-2">·</span>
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
      <Countdown />
      <section className="home-card-grid" aria-label="Explore" data-enter>
        <Link to="/spin" className="image-action-card slot-card">
          <img src={spinArt.url} alt="Pink slot machine with gold reward coins" />
          <div className="image-card-top">
            <small>DAILY REWARDS</small>
            <h2>Lucky spin</h2>
          </div>
          <div className="image-card-bottom">
            <span>
              Spin now <ArrowRight className="size-3" />
            </span>
          </div>
        </Link>
        <Link to="/wallet" className="image-action-card wallet-card">
          <img src={walletArt.url} alt="Blue wallet with floating silver and turquoise coins" />
          <div className="image-card-top">
            <small>YOUR ASSETS</small>
            <h2>Wallet</h2>
          </div>
          <div className="image-card-bottom">
            <span>
              Open <ArrowRight className="size-3" />
            </span>
          </div>
        </Link>
      </section>
      <section className="mining-area" data-enter>
        <div className="mining-heading">
          <span className="row-icon">
            <Zap />
          </span>
          <div>
            <h2>{done ? "Ready to collect" : mining ? "Mining in progress" : "Let's mine"}</h2>
            <p>{reward} LUMI per 2-hour session</p>
          </div>
          <span className="mining-live">{mining ? "LIVE" : "READY"}</span>
        </div>
        <div className="mining-stats">
          <span>Daily mining</span>
          <strong>
            {state.minedToday} <small>/ {cap} LUMI</small>
          </strong>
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
      <Link to="/characters" className="companion-band">
        <Companion type={character} size={82} />
        <div>
          <small>YOUR COMPANION</small>
          <h2>{selected?.name}</h2>
          <p>{selected?.rarity} collection</p>
        </div>
        <ArrowRight className="ml-auto size-5" />
      </Link>
      <Button asChild variant="ghost" className="explore-row">
        <Link to="/ranks">
          <Trophy className="size-5 text-gold" />
          <span>30,000 GRAM contest</span>
          <ArrowRight className="ml-auto size-4" />
        </Link>
      </Button>
      <Button asChild variant="ghost" className="explore-row">
        <Link to="/games">
          <Users className="size-5 text-rose" />
          <span>Mini games</span>
          <ArrowRight className="ml-auto size-4" />
        </Link>
      </Button>
    </AppScreen>
  );
}
