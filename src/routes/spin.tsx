import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { RotateCw, Sparkles, LockKeyhole, ArrowUpRight } from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { PageHeader } from "@/components/experience/PageHeader";
import { Button } from "@/components/ui/button";
import { GramIcon } from "@/components/gram/GramIcon";
import { experienceHead } from "@/lib/experience";
export const Route = createFileRoute("/spin")({
  head: () =>
    experienceHead(
      "Spin",
      "The LUMI reward spin. Preview the experience while reward rules are prepared.",
    ),
  component: SpinPage,
});
function SpinPage() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(false);
  const reel = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);
  useEffect(() => () => animation.current?.cancel(), []);
  const preview = () => {
    if (busy || !reel.current) return;
    setBusy(true);
    setResult(false);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    animation.current = reel.current.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-936px)" }],
      { duration: reduced ? 100 : 3300, easing: "cubic-bezier(.12,.65,.15,1)", fill: "forwards" },
    );
    animation.current.onfinish = () => {
      setBusy(false);
      setResult(true);
    };
  };
  return (
    <AppScreen>
      <PageHeader title="A little luck" subtitle="The daily spin" back />
      <section className="spin-experience" data-enter>
        <div className="spin-title">
          <span className="row-icon rose">
            <RotateCw />
          </span>
          <h2>Spin & discover</h2>
          <p>Something good is around the corner.</p>
        </div>
        <div className="spin-window">
          <div className="spin-pointer" />
          <div className="spin-reel" ref={reel}>
            {Array.from({ length: 24 }, (_, i) => (
              <div className="spin-prize" key={i}>
                {i % 3 === 0 ? (
                  <Sparkles className="size-14 text-gold" />
                ) : (
                  <GramIcon className="size-14" />
                )}
                <strong>{i % 3 === 0 ? "Mystery" : "GRAM"}</strong>
                <small>Reward</small>
              </div>
            ))}
          </div>
          <div className="spin-selection" />
        </div>
        <Button onClick={preview} disabled={busy} className="primary-action mt-7 w-full">
          <RotateCw className={busy ? "animate-spin" : ""} />
          {busy ? "Spinning…" : "Preview spin"}
        </Button>
        <p className="mt-3 text-center text-xs text-muted-foreground">
          Preview only · no balance changes
        </p>
        {result && (
          <div role="status" className="spin-result">
            <Sparkles className="size-5 text-gold" />
            <span>Preview complete</span>
          </div>
        )}
      </section>
      <div className="feature-rows mt-5">
        <div>
          <span className="row-icon gold">
            <LockKeyhole />
          </span>
          <span>
            <strong>Reward spins</strong>
            <small>Rules & availability coming soon</small>
          </span>
        </div>
      </div>
      <Button asChild variant="ghost" className="mt-4 w-full text-primary">
        <Link to="/pass">
          Your withdrawal pass <ArrowUpRight />
        </Link>
      </Button>
    </AppScreen>
  );
}
