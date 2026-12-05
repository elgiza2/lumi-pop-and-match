import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Check, Users, RotateCw, Coins } from "lucide-react";
import { toast } from "sonner";
import { AppScreen } from "@/components/gram/AppScreen";
import { PageHeader } from "@/components/experience/PageHeader";
import { Button } from "@/components/ui/button";
import { useReferrals } from "@/hooks/use-referrals";
import { inviteLink, BOT_URL } from "@/lib/bot";
import { experienceHead } from "@/lib/experience";
import { openTelegramLink } from "@/lib/telegram";
import friendsArt from "@/assets/ceyo/friends.jpg.asset.json";

export const Route = createFileRoute("/invite")({
  head: () => experienceHead("Invite friends", "Invite friends to CEYO and get a free spin for every verified friend."),
  component: InvitePage,
});

function InvitePage() {
  const referrals = useReferrals();
  const [copied, setCopied] = useState(false);
  const link = referrals.data ? inviteLink(referrals.data.userId) : null;
  const stats = [
    { label: "Verified friends", value: String(referrals.data?.qualified ?? 0), Icon: Users },
    { label: "Free spins", value: String(referrals.data?.qualified ?? 0), Icon: RotateCw },
    { label: "CEYO earned", value: (referrals.data?.earnedCoins ?? 0).toFixed(1), Icon: Coins },
  ];
  return (
    <AppScreen>
      <PageHeader title="Friends" back />
      <section className="invite-hero" data-enter>
        <img src={friendsArt.url} alt="" width="640" height="640" />
        <h1>Invite friends</h1>
        <p>1 verified friend = 1 free spin</p>
      </section>
      <div className="ios-group" data-enter>
        {stats.map(({ label, value, Icon }) => (
          <div key={label} className="ios-row">
            <span className="ios-icon tone-blue"><Icon /></span>
            <span className="ios-text"><strong>{label}</strong></span>
            <b className="ios-value">{value}</b>
          </div>
        ))}
      </div>
      <div className="invite-actions">
        <Button className="primary-action" onClick={() => openTelegramLink(link ? `https://t.me/share/url?url=${encodeURIComponent(link)}` : BOT_URL)}>Invite a friend</Button>
        <Button variant="secondary" size="icon" aria-label="Copy invite link" disabled={!link} onClick={async () => { if (!link) return; try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { toast.error("Could not copy link"); } }}>{copied ? <Check /> : <Copy />}</Button>
      </div>
    </AppScreen>
  );
}
