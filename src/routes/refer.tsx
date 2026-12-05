import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Users, ListChecks, Send, Copy, Check, ChevronRight } from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { TaskSection } from "@/components/experience/TaskSection";
import { Button } from "@/components/ui/button";
import { useReferrals } from "@/hooks/use-referrals";
import { pricesQuery, usePrices } from "@/lib/gram-price";
import { inviteLink, BOT_URL } from "@/lib/bot";
import { REFERRAL_USD } from "@/lib/mining";
import { experienceHead } from "@/lib/experience";
import { haptic, openTelegramLink } from "@/lib/telegram";
import { toast } from "sonner";
import { Companion } from "@/components/experience/Companion";
export const Route = createFileRoute("/refer")({
  head: () =>
    experienceHead("Earn", "Invite your friends and complete community tasks to earn CEYO."),
  loader: ({ context }) => context.queryClient.ensureQueryData(pricesQuery),
  component: ReferPage,
});
function ReferPage() {
  const prices = usePrices(Route.useLoaderData());
  const referrals = useReferrals();
  const [copied, setCopied] = useState(false);
  const link = referrals.data ? inviteLink(referrals.data.userId) : null;
  const copy = async () => {
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("Could not copy the invite link.");
    }
  };
  return (
    <AppScreen>
      <section className="earn-unified">
            <div className="referral-offer earn-offer">
              <div className="friends-companions">
                <Companion type="clover" size={92} paused />
                <Companion type="flower" size={130} paused />
                <Companion type="star" size={92} paused />
              </div>
              <h2>${REFERRAL_USD}</h2>
              <h3>Per qualified referral</h3>
            </div>
            <div className="flex gap-3">
              <Button
                disabled={!link}
                className="primary-action flex-1"
                onClick={() => {
                  if (!link) return;
                  haptic("medium");
                  openTelegramLink(
                    `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent("Join me on CEYO.")}`,
                  );
                }}
              >
                Invite
              </Button>
              <Button
                variant="secondary"
                size="icon"
                title="Copy invite link"
                aria-label="Copy invite link"
                disabled={!link}
                className="size-13 rounded-2xl"
                onClick={copy}
              >
                {copied ? <Check /> : <Copy />}
              </Button>
            </div>
            <div className="referral-stats">
              <div>
                <strong>{referrals.data?.qualified ?? 0}</strong>
                <small>Qualified</small>
              </div>
              <div>
                <strong>{referrals.data?.pending ?? 0}</strong>
                <small>Pending</small>
              </div>
              <div>
                <strong className="text-gold">
                  {(referrals.data?.earnedCoins ?? 0).toFixed(1)}
                </strong>
                <small>CEYO earned</small>
              </div>
            </div>
            <h2 className="section-label">YOUR REFERRALS</h2>
            {referrals.data?.friends.length ? (
              <div className="feature-rows">
                {referrals.data.friends.map((friend, i) => (
                  <div key={i}>
                    <span className="row-icon">
                      <Users />
                    </span>
                    <span>
                      <strong>{friend.name || "Telegram friend"}</strong>
                      <small>{friend.qualified ? "Qualified" : "Pending verification"}</small>
                    </span>
                    {friend.qualified && <Check className="ml-auto size-4 text-success" />}
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-ranking">
                <Users className="mx-auto mb-4 size-7 text-muted-foreground" />
                <h3>No referrals yet</h3>
              </div>
            )}
            {!referrals.inTelegram && (
              <Button
                variant="secondary"
                className="w-full rounded-2xl"
                onClick={() => openTelegramLink(BOT_URL)}
              >
                <Send /> Open in Telegram <ChevronRight />
              </Button>
            )}
            {referrals.error && (
              <div role="alert" className="mt-4 text-sm text-destructive">
                Unable to load referrals.
                <Button variant="ghost" onClick={() => void referrals.refetch()}>
                  Retry
                </Button>
              </div>
            )}
      </section>
      <div className="section-heading"><h2>Tasks</h2></div>
      <TaskSection coinPrice={prices.coin} />
    </AppScreen>
  );
}
