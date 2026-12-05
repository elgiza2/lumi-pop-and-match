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
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return (
    <BotAvatar
      type={type}
      size={size}
      paused={paused || reduced}
      shading="plastic"
      brightness={1.15}
      saturation={1.8}
      highlight={1.5}
      rim={0.8}
    />
  );
}
