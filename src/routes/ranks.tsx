import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Trophy,
  Users,
  Megaphone,
  Plus,
  ChevronRight,
  ShieldCheck,
  Send,
  Link as LinkIcon,
  X,
  Check,
} from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { PageHeader } from "@/components/experience/PageHeader";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  channelUsername,
  CONTEST_POOL,
  USER_PRIZE_POOL,
  CHANNEL_PRIZE_POOL,
  experienceHead,
} from "@/lib/experience";
import { BOT_USERNAME } from "@/lib/bot";
import { Companion } from "@/components/experience/Companion";
export const Route = createFileRoute("/ranks")({
  head: () =>
    experienceHead(
      "Rankings",
      "The LUMI community competition. 30,000 GRAM for top users and channels.",
    ),
  component: RanksPage,
});
function RanksPage() {
  const [tab, setTab] = useState<"users" | "channels">("users");
  const [open, setOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  useEffect(() => setDraft(localStorage.getItem("lumi-channel-draft") ?? ""), []);
  const save = () => {
    const clean = channelUsername(username);
    if (!clean) {
      setError("Enter a public channel username, such as @mychannel.");
      return;
    }
    localStorage.setItem("lumi-channel-draft", clean);
    setDraft(clean);
    setOpen(false);
    setError("");
  };
  return (
    <AppScreen>
      <PageHeader title="Leaderboard" subtitle="Big communities. Bigger possibilities." />
      <section className="contest-band" data-enter>
        <div className="flex items-center justify-between">
          <span className="contest-label">
            <Trophy className="size-4" /> COMMUNITY CONTEST
          </span>
          <span className="text-xs text-gold">Prize pool</span>
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <h2>{CONTEST_POOL.toLocaleString("en-US")}</h2>
          <span className="text-lg font-semibold text-gold">GRAM</span>
        </div>
        <div className="contest-split">
          <span>
            <Users className="size-4" /> {USER_PRIZE_POOL.toLocaleString()} users
          </span>
          <span>
            <Megaphone className="size-4" /> {CHANNEL_PRIZE_POOL.toLocaleString()} channels
          </span>
        </div>
      </section>
      <div className="segmented-control mt-6" role="tablist" aria-label="Rankings">
        <Button
          role="tab"
          aria-selected={tab === "users"}
          variant="ghost"
          className={tab === "users" ? "selected" : ""}
          onClick={() => setTab("users")}
        >
          <Users /> Top users
        </Button>
        <Button
          role="tab"
          aria-selected={tab === "channels"}
          variant="ghost"
          className={tab === "channels" ? "selected" : ""}
          onClick={() => setTab("channels")}
        >
          <Megaphone /> Top channels
        </Button>
      </div>
      <section role="tabpanel" className="mt-6" data-enter>
        {tab === "users" ? (
          <>
            <div className="ranking-podium">
              <span className="podium second">
                <Companion type="drop" size={70} paused />
                <small>02</small>
              </span>
              <span className="podium first">
                <Companion type="star" size={100} />
                <small>01</small>
              </span>
              <span className="podium third">
                <Companion type="flower" size={70} paused />
                <small>03</small>
              </span>
            </div>
            <div className="empty-ranking">
              <h3>The race is coming</h3>
              <p>Verified rankings will appear here.</p>
              <span className="inline-flex items-center gap-2 text-xs text-primary">
                <ShieldCheck className="size-4" /> Qualified referrals only
              </span>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h2 className="section-label">COMMUNITY CHANNELS</h2>
              <Button
                variant="secondary"
                size="sm"
                className="rounded-full text-primary"
                onClick={() => setOpen(true)}
              >
                <Plus /> Add channel
              </Button>
            </div>
            {draft ? (
              <div className="channel-draft">
                <span className="row-icon">
                  <Megaphone />
                </span>
                <span>
                  <strong>@{draft}</strong>
                  <small>Draft · not registered yet</small>
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  title="Remove draft"
                  onClick={() => {
                    localStorage.removeItem("lumi-channel-draft");
                    setDraft("");
                  }}
                >
                  <X />
                </Button>
              </div>
            ) : (
              <div className="empty-ranking">
                <Megaphone className="mx-auto mb-4 size-9 text-muted-foreground" />
                <h3>Your channel belongs here</h3>
                <p>Get your community ready for the competition.</p>
              </div>
            )}
            <section className="channel-how">
              <h3>Grow together</h3>
              <div>
                <span className="row-icon">
                  <ShieldCheck />
                </span>
                <span>
                  <strong>Add the bot as an admin</strong>
                  <small>@{BOT_USERNAME} · allow posting</small>
                </span>
              </div>
              <div>
                <span className="row-icon gold">
                  <Send />
                </span>
                <span>
                  <strong>Two posts every day</strong>
                  <small>Scheduled posting will activate later</small>
                </span>
              </div>
              <div>
                <span className="row-icon rose">
                  <LinkIcon />
                </span>
                <span>
                  <strong>More referrals. More points.</strong>
                  <small>Verified referrals count toward your rank</small>
                </span>
              </div>
            </section>
          </>
        )}
      </section>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="channel-dialog">
          <DialogTitle>Add your channel</DialogTitle>
          <DialogDescription>
            Prepare your channel now. Registration and posting are not active yet.
          </DialogDescription>
          <div className="feature-rows">
            <div>
              <ShieldCheck className="size-5 text-primary" />
              <span>
                <strong>Add @{BOT_USERNAME}</strong>
                <small>Make the bot an admin with posting permission</small>
              </span>
            </div>
          </div>
          <label htmlFor="channel-name" className="text-sm font-medium">
            Public channel
          </label>
          <input
            id="channel-name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="@yourchannel"
            className="channel-input"
          />
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button onClick={save} className="primary-action">
            <Check /> Save draft
          </Button>
        </DialogContent>
      </Dialog>
    </AppScreen>
  );
}
