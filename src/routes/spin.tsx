import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  RotateCw,
  Sparkles,
  LockKeyhole,
  ArrowUpRight,
  Play,
  ChevronRight,
  Gift,
  Clock,
} from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { PageHeader } from "@/components/experience/PageHeader";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { experienceHead } from "@/lib/experience";
import { rewardImages } from "@/lib/reward-images";
import spinArt from "@/assets/rebuild/slot.webp.asset.json";
export const Route = createFileRoute("/spin")({
  head: () =>
    experienceHead("Spin", "Daily, mystery and epic LUMI spins. Preview the reward reel."),
  component: SpinPage,
});
const prizes = [
  rewardImages.coin,
  rewardImages.gift,
  rewardImages.pass,
  rewardImages.wallet,
  rewardImages.rig,
  rewardImages.plane,
];
const labels = ["LUMI", "Mystery gift", "The Pass", "Wallet", "Mining rig", "Flight"];
function SpinPage() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(false);
  const reel = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);
  useEffect(() => () => animation.current?.cancel(), []);
  const close = (value: boolean) => {
    if (!value) {
      animation.current?.cancel();
      setBusy(false);
      setResult(false);
    }
    setOpen(value);
  };
  const preview = () => {
    if (busy || !reel.current || !windowRef.current) return;
    animation.current?.cancel();
    setBusy(true);
    setResult(false);
    const target = windowRef.current.clientWidth / 2 - (18 * 116 + 54);
    animation.current = reel.current.animate(
      [{ transform: "translateX(0)" }, { transform: `translateX(${target}px)` }],
      {
        duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 100 : 3800,
        easing: "cubic-bezier(.12,.7,.12,1)",
        fill: "forwards",
      },
    );
    animation.current.onfinish = () => {
      setBusy(false);
      setResult(true);
    };
  };
  return (
    <AppScreen>
      <PageHeader title="Lucky spin" subtitle="A little luck goes a long way." back />
      <section className="spin-cover" data-enter>
        <img src={spinArt.url} alt="Pink and chrome slot machine with golden coins" />
        <div>
          <span className="contest-label">
            <Sparkles className="size-3" /> LUMI REWARDS
          </span>
          <h2>
            Feeling
            <br />
            lucky?
          </h2>
          <p>Find your next surprise.</p>
        </div>
      </section>
      <div className="section-heading">
        <h2>Your spins</h2>
        <Gift className="size-4 text-muted-foreground" />
      </div>
      <div className="spin-options">
        <Button variant="ghost" className="spin-option" onClick={() => close(true)}>
          <span className="row-icon">
            <RotateCw />
          </span>
          <span>
            <strong>Daily spin</strong>
            <small>
              <Clock className="size-3" /> Daily rewards · preview available
            </small>
          </span>
          <span className="spin-open">
            Spin <ChevronRight className="size-4" />
          </span>
        </Button>
        <div className="spin-option">
          <span className="row-icon rose">
            <Sparkles />
          </span>
          <span>
            <strong>Mystery spin</strong>
            <small>Task unlocks coming soon</small>
          </span>
          <LockKeyhole className="ml-auto size-4 text-muted-foreground" />
        </div>
        <div className="spin-option">
          <span className="row-icon gold">
            <Play />
          </span>
          <span>
            <strong>Epic spin</strong>
            <small>Ad rewards coming soon</small>
          </span>
          <LockKeyhole className="ml-auto size-4 text-muted-foreground" />
        </div>
      </div>
      <Button asChild variant="ghost" className="mt-5 w-full text-primary">
        <Link to="/pass">
          Your withdrawal pass <ArrowUpRight />
        </Link>
      </Button>
      <Dialog open={open} onOpenChange={close}>
        <DialogContent className="spin-dialog">
          <DialogTitle>Daily spin</DialogTitle>
          <DialogDescription>Preview only · no balance changes</DialogDescription>
          <div className="spin-window" ref={windowRef}>
            <div className="spin-pointer" />
            <div className="spin-reel" ref={reel}>
              {Array.from({ length: 24 }, (_, i) => (
                <div className="spin-prize" key={i}>
                  <img src={prizes[i % prizes.length]?.url} alt="" />
                  <strong>{labels[i % labels.length]}</strong>
                </div>
              ))}
            </div>
            <div className="spin-selection" />
          </div>
          {result && (
            <div role="status" className="spin-result">
              <Sparkles className="size-5 text-gold" />
              Preview complete · LUMI
            </div>
          )}
          <Button onClick={preview} disabled={busy} className="primary-action w-full">
            <RotateCw className={busy ? "animate-spin" : ""} />
            {busy ? "Spinning…" : result ? "Spin again" : "Preview spin"}
          </Button>
        </DialogContent>
      </Dialog>
    </AppScreen>
  );
}
