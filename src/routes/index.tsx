import { createFileRoute, Link } from "@tanstack/react-router";
import { Ticket, Smile, Trophy, ArrowRight, Zap, Send, Bot, Globe } from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { Button } from "@/components/ui/button";
import { Countdown } from "@/components/experience/Countdown";
import { Companion } from "@/components/experience/Companion";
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
  return <AppScreen home>
    <section className="ceyo-home" data-enter>
      <div className="ceyo-balance"><p><span className={`mine-dot ${mining ? "is-live" : ""}`} />{mining ? "Mining" : COIN_SYMBOL}</p><h1>{(state.coins + (mining ? reward * progress : 0)).toLocaleString("en-US", { maximumFractionDigits: 3 })}</h1></div>
      <div className="home-halo" aria-hidden="true" /><Button asChild variant="ghost" className="home-character"><Link to="/characters" aria-label="Your character"><Companion type={character} size={300} /></Link></Button>
      <Button className="primary-action home-mine" disabled={(mining && !done) || (!mining && reward <= 0)} onClick={() => done ? claim() : start()}><Zap />{done ? `Collect ${reward} CEYO` : mining ? time : reward > 0 ? "Start mining" : "Daily limit reached"}</Button>
    </section>
    <section className="aura-card-grid" aria-label="Explore" data-enter>
      {[{ to: "/spin", title: "Spin", art: spinArt }, { to: "/wallet", title: "Wallet", art: walletArt }].map(item => <Button asChild variant="ghost" className="aura-card" key={item.to}><Link to={item.to as "/spin" | "/wallet"}><img src={item.art.url} alt={item.title === "Spin" ? "Opal chrome slot machine" : "Frosted opal wallet"} /><span><b>{item.title}</b><small>{item.title === "Spin" ? "Win CEYO" : "GRAM · TON"}</small></span></Link></Button>)}
    </section>
    <Countdown />
    <div className="community-links">{([{ href: COMMUNITY_URL, label: "Community", Icon: Send }, { href: AI_COMMUNITY_URL, label: "CEYO AI", Icon: Bot }, { href: CEYO_SITE, label: "ceyo.si", Icon: Globe }] as const).map(({ href, label, Icon }) => <Button asChild variant="ghost" key={label}><a href={href} target="_blank" rel="noreferrer"><Icon />{label}</a></Button>)}</div>
    <div className="home-utility-grid">
      {([{ to: "/pass", label: "Pass", Icon: Ticket }, { to: "/characters", label: "Characters", Icon: Smile }, { to: "/ranks", label: "Contest", Icon: Trophy }] as const).map(({to,label,Icon}) => <Button asChild variant="ghost" key={to}><Link to={to}><Icon />{label}</Link></Button>)}
    </div>
  </AppScreen>;
}
