import { Link, useLocation } from "@tanstack/react-router";
import { House, Trophy, Ticket, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
const items = [
  { to: "/", label: "Mine", icon: House },
  { to: "/ranks", label: "Top", icon: Trophy },
  { to: "/pass", label: "Pass", icon: Ticket },
  { to: "/refer", label: "Friends", icon: Users },
  { to: "/characters", label: "Characters", icon: Sparkles },
] as const;
export function BottomNav() {
  const { pathname } = useLocation();
  const path = pathname === "/index" ? "/" : pathname;
  const activeIndex = items.findIndex(
    (item) => item.to === path || (item.to === "/refer" && path === "/tasks"),
  );
  return (
    <nav aria-label="Main navigation" className="stone-dock-wrap">
      <div className="stone-dock">
        {activeIndex >= 0 && (
          <span
            aria-hidden="true"
            className="dock-indicator"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
        )}
        <ul className="relative grid grid-cols-5">
          {items.map((item, i) => (
            <li key={item.to}>
              <Button asChild variant="ghost" className="dock-link" data-active={activeIndex === i}>
                <Link to={item.to} activeOptions={{ exact: true }} aria-label={item.label}>
                  <item.icon className="size-5" />
                  <span>{item.label}</span>
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
