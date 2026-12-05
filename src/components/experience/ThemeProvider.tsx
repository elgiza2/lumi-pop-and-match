import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  lazy,
  Suspense,
  type ReactNode,
} from "react";
import { ClientOnly } from "@tanstack/react-router";
import { characters, type CharacterId } from "@/lib/experience";
const Heatwave = lazy(() => import("@/components/effects/Heatwave.jsx"));
const ThemeContext = createContext<{ ready: boolean; character: CharacterId; select: (id: CharacterId) => void }>({
  ready: false,
  character: "drop",
  select: () => {},
});
export const useCharacter = () => useContext(ThemeContext);
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const select = useCallback((id: CharacterId) => setCharacter(id), []);
  const [character, setCharacter] = useState<CharacterId>("drop");
  const [colors, setColors] = useState<string[]>([]);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("lumi-character");
    const found = characters.find((x) => x.id === saved);
    if (found) setCharacter(found.id);
    setReady(true);
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const selected = characters.find((x) => x.id === character);
    document.documentElement.dataset["character"] = selected?.theme ?? "aqua";
    localStorage.setItem("lumi-character", character);
    const style = getComputedStyle(document.documentElement);
    setColors(
      ["--wave-one", "--wave-two", "--wave-three"].map((x) => style.getPropertyValue(x).trim()),
    );
  }, [character]);
  return (
    <ThemeContext.Provider value={{ ready, character, select }}>
      <div className="heatwave-background" aria-hidden="true">
        <ClientOnly fallback={null}>
          <Suspense fallback={null}>
            {colors.length > 0 && (
              <Heatwave
                colors={colors}
                speed={reduced ? 0 : 0.35}
                grain={0.035}
                heat={0.7}
                opacity={0.75}
                intro={false}
                mouseInteraction={!reduced}
              />
            )}
          </Suspense>
        </ClientOnly>
      </div>
      {children}
    </ThemeContext.Provider>
  );
}
