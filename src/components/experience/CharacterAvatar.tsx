import { BotAvatar } from "bot-avatars";
import { useEffect, useState } from "react";
import type { CharacterId } from "@/lib/experience";
export default function CharacterAvatar({
  type,
  size = 200,
  paused = false,
}: {
  type: CharacterId;
  size?: number;
  paused?: boolean;
}) {
  const [color, setColor] = useState<string>();
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (paused) return;
    const frame = requestAnimationFrame(() => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = getComputedStyle(document.documentElement)
          .getPropertyValue("--wave-three")
          .trim();
        setColor(ctx.fillStyle);
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [type, paused]);
  return (
    <BotAvatar
      type={type}
      size={size}
      paused={paused || reduced}
      {...(color ? { color } : {})}
      shading="plastic"
      face="mouth"
    />
  );
}
