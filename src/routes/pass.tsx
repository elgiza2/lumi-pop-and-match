import { createFileRoute, Link } from "@tanstack/react-router";
import { LockKeyhole, Play, Ticket, ArrowUpRight, ShieldCheck, Send, Users } from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/experience/PageHeader";
import { experienceHead } from "@/lib/experience";
import passArt from "@/assets/rebuild/pass.webp.asset.json";
export const Route = createFileRoute("/pass")({
  head: () =>
    experienceHead("Withdrawal Pass", "Your LUMI withdrawal pass and eligibility status."),
  component: PassPage,
});
function PassPage() {
  return (
    <AppScreen>
      <PageHeader title="The Pass" subtitle="Your ticket to the next chapter." />
      <section className="pass-artwork" data-enter>
        <img src={passArt.url} alt="Engraved golden withdrawal ticket" />
        <div className="pass-art-label">
          <span>
            <Ticket className="size-4" /> LUMI EXCLUSIVE
          </span>
          <h2>Withdrawal Pass</h2>
        </div>
        <span className="pass-art-status">
          <LockKeyhole className="size-3" /> Not issued
        </span>
      </section>
      <div className="pass-intro">
        <h2>One account. One pass.</h2>
        <p>Get ready for the LUMI airdrop.</p>
      </div>
      <div className="section-heading">
        <h2>Unlock your pass</h2>
        <span className="text-xs text-muted-foreground">Coming soon</span>
      </div>
      <div className="feature-rows pass-tasks">
        <div>
          <span className="row-icon">
            <Send />
          </span>
          <span>
            <strong>Telegram verification</strong>
            <small>Eligibility requirements coming soon</small>
          </span>
          <LockKeyhole className="ml-auto size-4 text-muted-foreground" />
        </div>
        <div>
          <span className="row-icon rose">
            <Users />
          </span>
          <span>
            <strong>Invite your friends</strong>
            <small>Pass requirements coming soon</small>
          </span>
          <LockKeyhole className="ml-auto size-4 text-muted-foreground" />
        </div>
        <div>
          <span className="row-icon gold">
            <Play />
          </span>
          <span>
            <strong>Watch & earn</strong>
            <small>Ad tasks coming soon</small>
          </span>
          <Button variant="secondary" size="icon" title="Ad tasks coming soon" disabled>
            <LockKeyhole className="size-4" />
          </Button>
        </div>
      </div>
      <Button disabled className="primary-action mt-5 w-full">
        <LockKeyhole className="size-4" /> Unlock the Pass
      </Button>
      <p className="pass-footer">
        <ShieldCheck className="size-4" /> TON NETWORK · LUMI AIRDROP
      </p>
      <Button asChild variant="ghost" className="mt-3 w-full text-primary">
        <Link to="/refer">
          Explore tasks <ArrowUpRight />
        </Link>
      </Button>
    </AppScreen>
  );
}
