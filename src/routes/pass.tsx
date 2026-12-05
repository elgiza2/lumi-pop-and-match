import { createFileRoute, Link } from "@tanstack/react-router";
import { LockKeyhole, Play, Ticket, ArrowUpRight, ShieldCheck } from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/experience/PageHeader";
import { GramIcon } from "@/components/gram/GramIcon";
import { experienceHead } from "@/lib/experience";
export const Route = createFileRoute("/pass")({
  head: () =>
    experienceHead("Withdrawal Pass", "Your LUMI withdrawal pass and eligibility status."),
  component: PassPage,
});
function PassPage() {
  return (
    <AppScreen>
      <PageHeader title="The Pass" subtitle="Your next chapter starts here" />
      <section className="pass-ticket" data-enter>
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold">LUMI</span>
          <Ticket className="size-5" />
        </div>
        <span className="pass-type">WITHDRAWAL PASS</span>
        <div className="pass-emblem">
          <GramIcon className="size-24" />
        </div>
        <div className="pass-serial">
          <span>№ ••••••</span>
          <LockKeyhole className="size-4" />
        </div>
        <div className="pass-rule" />
        <div className="flex items-center justify-between text-xs">
          <span>One account. One pass.</span>
          <span>TON NETWORK</span>
        </div>
      </section>
      <div className="mt-6 flex items-center justify-between">
        <h2 className="section-label">YOUR STATUS</h2>
        <span className="text-xs text-gold">Not issued</span>
      </div>
      <div className="feature-rows">
        <div>
          <span className="row-icon gold">
            <ShieldCheck />
          </span>
          <span>
            <strong>Eligibility</strong>
            <small>Requirements coming soon</small>
          </span>
          <LockKeyhole className="ml-auto size-4 text-muted-foreground" />
        </div>
        <div>
          <span className="row-icon">
            <Play />
          </span>
          <span>
            <strong>Watch & earn</strong>
            <small>Ad tasks coming soon</small>
          </span>
          <Button variant="secondary" size="sm" disabled className="rounded-full">
            Soon
          </Button>
        </div>
      </div>
      <Button disabled className="primary-action mt-5 w-full">
        <LockKeyhole className="size-4" /> Unlock the Pass
      </Button>
      <Button asChild variant="ghost" className="mt-4 w-full text-primary">
        <Link to="/refer">
          Explore tasks <ArrowUpRight />
        </Link>
      </Button>
    </AppScreen>
  );
}
