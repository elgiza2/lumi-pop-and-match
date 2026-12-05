import { Link } from "@tanstack/react-router";
import { ChevronLeft, Wallet, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
export function PageHeader({
  title,
  subtitle,
  back = false,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
}) {
  return (
    <header className="experience-header">
      <div className="flex items-center gap-3">
        {back && (
          <Button
            asChild
            variant="secondary"
            size="icon"
            className="rounded-full"
            title="Back to mining"
          >
            <Link to="/">
              <ChevronLeft />
            </Link>
          </Button>
        )}
        <div>
          <p className="brand-eyebrow">
            <Sparkles className="size-3" /> LUMI
          </p>
          <h1>{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
      </div>
      <Button
        asChild
        variant="secondary"
        size="icon"
        className="size-11 rounded-full"
        title="Wallet"
      >
        <Link to="/wallet">
          <Wallet className="size-5" />
        </Link>
      </Button>
    </header>
  );
}
