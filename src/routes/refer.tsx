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
    experienceHead("Earn", "Invite your friends and complete community tasks to earn LUMI."),
  loader: ({ context }) => context.queryClient.ensureQueryData(pricesQuery),
  component: ReferPage,
});
function ReferPage() {
  const prices = usePrices(Route.useLoaderData());
  const referrals = useReferrals();
  const [tab, setTab] = useState<"friends" | "tasks">("friends");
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
      <div className="earn-tabs" role="tablist" aria-label="Referrals and tasks" data-tab={tab}>
        <span className="earn-tab-indicator" aria-hidden="true" />
        <Button
          role="tab"
          id="referrals-tab"
          aria-controls="earn-panel"
          aria-selected={tab === "friends"}
          variant="ghost"
          className={tab === "friends" ? "selected" : ""}
          onClick={() => setTab("friends")}
        >
          <Users /> Referrals
        </Button>
        <Button
          role="tab"
          id="tasks-tab"
          aria-controls="earn-panel"
          aria-selected={tab === "tasks"}
          variant="ghost"
          className={tab === "tasks" ? "selected" : ""}
          onClick={() => setTab("tasks")}
        >
          <ListChecks /> Tasks
        </Button>
      </div>
      <section
        key={tab}
        id="earn-panel"
        role="tabpanel"
        aria-labelledby={tab === "friends" ? "referrals-tab" : "tasks-tab"}
        className="earn-panel"
      >
        {tab === "tasks" ? (
          <TaskSection coinPrice={prices.coin} />
        ) : (
          <>
            <div className="referral-offer earn-offer">
              <div className="friends-companions">
                <Companion type="clover" size={128} />
                <Companion type="flower" size={150} />
                <Companion type="star" size={128} />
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
                    `https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent("Join me on LUMI.")}`,
                  );
                }}
              >
                <Send /> Invite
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
                <small>LUMI earned</small>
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
          </>
        )}
      </section>
    </AppScreen>
  );
}
