import { createFileRoute, Link } from "@tanstack/react-router";
import { Ticket, Sparkles, Trophy, Users, ArrowRight, Zap } from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/experience/Countdown";
import { Companion } from "@/components/experience/Companion";
import { useCharacter } from "@/components/experience/ThemeProvider";
import { useMining } from "@/hooks/use-mining";
import { COIN_SYMBOL, nextSessionReward, sessionProgress, SESSION_MS } from "@/lib/mining";
import { experienceHead } from "@/lib/experience";
import spinArt from "@/assets/aura/slot.webp.asset.json";
import walletArt from "@/assets/aura/wallet.webp.asset.json";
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
  return <AppScreen home>
    <section className="ceyo-home" data-enter>
      <div className="ceyo-balance"><p>{COIN_SYMBOL}</p><h1>{(state.coins + (mining ? reward * progress : 0)).toLocaleString("en-US", { maximumFractionDigits: 3 })}</h1></div>
      <Button asChild variant="ghost" className="home-character"><Link to="/characters" aria-label="Your character"><Companion type={character} size={300} /></Link></Button>
      <Button className="primary-action home-mine" disabled={(mining && !done) || (!mining && reward <= 0)} onClick={() => done ? claim() : start()}><Zap />{done ? `Collect ${reward} CEYO` : mining ? time : reward > 0 ? "Start mining" : "Daily limit reached"}</Button>
    </section>
    <section className="aura-card-grid" aria-label="Explore" data-enter>
      {[{ to: "/spin", title: "Spin", art: spinArt }, { to: "/wallet", title: "Wallet", art: walletArt }].map(item => <Button asChild variant="ghost" className="aura-card" key={item.to}><Link to={item.to as "/spin" | "/wallet"}><img src={item.art.url} alt={item.title === "Spin" ? "Opal chrome slot machine" : "Frosted opal wallet"} /><span>{item.title}<ArrowRight /></span></Link></Button>)}
    </section>
    <Countdown />
    <div className="home-utility-grid">
      {([{ to: "/pass", label: "Pass", Icon: Ticket }, { to: "/characters", label: "Characters", Icon: Sparkles }, { to: "/ranks", label: "Contest", Icon: Trophy }, { to: "/games", label: "Games", Icon: Users }] as const).map(({to,label,Icon}) => <Button asChild variant="ghost" key={to}><Link to={to}><Icon />{label}</Link></Button>)}
    </div>
  </AppScreen>;
}
