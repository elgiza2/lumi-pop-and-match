import { createFileRoute, Link } from "@tanstack/react-router";
import { Ticket, Trophy, ArrowUpRight, Zap, Send, Bot, Globe } from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/experience/Countdown";
import { Companion } from "@/components/experience/Companion";
import { CharacterMark } from "@/components/experience/CharacterMark";
import { useCharacter } from "@/components/experience/ThemeProvider";
import { useMining } from "@/hooks/use-mining";
import { COIN_SYMBOL, nextSessionReward, sessionProgress, SESSION_MS } from "@/lib/mining";
import { COMMUNITY_URL, AI_COMMUNITY_URL, CEYO_SITE } from "@/lib/bot";
import { experienceHead } from "@/lib/experience";
import spinArt from "@/assets/glass/slot.webp.asset.json";
import walletArt from "@/assets/glass/wallet.webp.asset.json";
export const Route = createFileRoute("/")({
  head: () => experienceHead("Mining", "Your CEYO balance, personal companion and mining."),
  component: HomePage,
});
function HomePage() {
  const { state, now, start, claim } = useMining();
  const { character } = useCharacter();
  const progress = sessionProgress(state, now);
  const mining = state.sessionStartedAt != null;
  const done = mining && progress >= 1;
  const reward = nextSessionReward(state, now);
  const seconds = Math.ceil(Math.max(0, SESSION_MS - (now - (state.sessionStartedAt ?? now))) / 1000);
  const time = `${Math.floor(seconds / 3600)}:${String(Math.floor(seconds % 3600 / 60)).padStart(2,"0")}:${String(seconds % 60).padStart(2,"0")}`;
  return (
    <AppScreen home>
      <div className="mining-dashboard">
        <section className="ceyo-home" data-enter>
          <div className="ceyo-balance">
            <p>{COIN_SYMBOL}</p>
            <h1>{(state.coins + (mining ? reward * progress : 0)).toLocaleString("en-US", { maximumFractionDigits: 3 })}</h1>
          </div>
          <Button asChild variant="ghost" className="home-character">
            <Link to="/characters" aria-label="Your character">
              <Companion type={character} size={250} />
            </Link>
          </Button>
          <Button className="primary-action home-mine" disabled={(mining && !done) || (!mining && reward <= 0)} onClick={() => done ? claim() : start()}>
            <Zap />
            {done ? `Collect ${reward} CEYO` : mining ? time : reward > 0 ? "Start mining" : "Daily limit reached"}
          </Button>
        </section>
        <section className="home-destinations" aria-label="Explore" data-enter>
          {([{ to: "/spin", title: "Spin", art: spinArt, alt: "Blue-violet glass slot machine" }, { to: "/wallet", title: "Wallet", art: walletArt, alt: "Blue-violet glass wallet" }] as const).map(item => (
            <Button asChild variant="ghost" className="home-destination" key={item.to}>
              <Link to={item.to} aria-label={item.title}>
                <img src={item.art.url} alt={item.alt} width="180" height="180" />
                <span><strong>{item.title}</strong><ArrowUpRight /></span>
              </Link>
            </Button>
          ))}
        </section>
        <Countdown />
        <div className="home-shortcuts" aria-label="More from CEYO">
          {([{ to: "/pass", label: "Pass", Icon: Ticket }, { to: "/characters", label: "Characters", Icon: CharacterMark }, { to: "/ranks", label: "Contest", Icon: Trophy }] as const).map(({ to, label, Icon }) => (
            <Button asChild variant="ghost" key={to}><Link to={to}><Icon />{label}</Link></Button>
          ))}
        </div>
        <div className="home-community">
          {([{ href: COMMUNITY_URL, label: "Community", Icon: Send }, { href: AI_COMMUNITY_URL, label: "CEYO AI", Icon: Bot }, { href: CEYO_SITE, label: "ceyo.si", Icon: Globe }] as const).map(({ href, label, Icon }) => (
            <Button asChild variant="ghost" key={label}><a href={href} target="_blank" rel="noreferrer"><Icon />{label}<ArrowUpRight /></a></Button>
          ))}
        </div>
      </div>
    </AppScreen>
  );
}
