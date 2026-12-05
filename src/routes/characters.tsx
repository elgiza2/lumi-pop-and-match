import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Palette,
  Sparkles,
  Zap,
  Shield,
  Heart,
  Wind,
  ShoppingBag,
  Gift,
  Ticket,
  Users,
  Gem,
  Timer,
  Rocket,
  Trophy,
} from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useCharacter } from "@/components/experience/ThemeProvider";
import { characters, experienceHead } from "@/lib/experience";
import { characterPurchase } from "@/lib/character-purchase";
import { Companion } from "@/components/experience/Companion";
export const Route = createFileRoute("/characters")({
  head: () =>
    experienceHead("Characters", "Explore your LUMI companions and their signature worlds."),
  component: CharactersPage,
});
const featureIcons = [Heart, Wind, Sparkles, Zap, Shield];
const extraPerks = [Gift, Ticket, Users, Gem, Timer, Rocket, Trophy];
function CharactersPage() {
  const { ready } = useCharacter();
  return (
    <AppScreen>
      {ready ? <CharacterCollection /> : <div className="character-fullscreen" />}
    </AppScreen>
  );
}
function CharacterCollection() {
  const { character, select } = useCharacter();
  const [emblaRef, embla] = useEmblaCarousel({
    align: "center",
    containScroll: false,
    startIndex: characters.findIndex((x) => x.id === character),
  });
  const [index, setIndex] = useState(characters.findIndex((x) => x.id === character));
  const [purchaseOpen, setPurchaseOpen] = useState(false);
  const wheelAt = useRef(0);
  const selector = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = selector.current?.children[index];
    if (!(target instanceof HTMLElement)) return;
    selector.current?.scrollTo({
      left: target.offsetLeft - (selector.current.clientWidth - target.clientWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [index]);
  useEffect(() => {
    if (!embla) return;
    const change = () => {
      const i = embla.selectedScrollSnap();
      setIndex(i);
      const item = characters[i];
      if (item) select(item.id);
    };
    embla.on("select", change);
    return () => {
      embla.off("select", change);
    };
  }, [embla, select]);
  const current = characters[index] ?? characters[0];
  const currentOffer = characterPurchase(current.id);
  return (
    <section
      className="character-fullscreen"
      aria-label="Character collection"
      onWheel={(event) => {
        if (Math.abs(event.deltaX) < 20 || Date.now() - wheelAt.current < 450) return;
        wheelAt.current = Date.now();
        if (event.deltaX > 0) embla?.scrollNext();
        else embla?.scrollPrev();
      }}
    >
      <div className="character-page-viewport" ref={emblaRef}>
        <div className="character-page-track">
          {characters.map((item, i) => {
            const offer = characterPurchase(item.id);
            const Feature = featureIcons[i] ?? Sparkles;
            return (
              <article
                className={`character-page-slide ${i === index ? "is-selected" : ""}`}
                key={item.id}
                aria-hidden={i !== index}
              >
                <div className="character-hero-avatar">
                  <Companion type={item.id} size={320} paused={i !== index} />
                </div>
                <h1>{item.name}</h1>
                <div className="character-perks" aria-label={`${item.name} features`}>
                  <span title="Signature theme" aria-label="Signature theme">
                    <Palette />
                  </span>
                  <span title="Mining boost · coming soon" aria-label="Mining boost · coming soon">
                    <Zap />
                  </span>
                  <span
                    title="Special ability · coming soon"
                    aria-label="Special ability · coming soon"
                  >
                    <Feature />
                  </span>
                  {extraPerks.slice(i % 4, (i % 4) + 3).map((Icon, perkIndex) => (
                    <span
                      key={perkIndex}
                      title="Bonus ability · coming soon"
                      aria-label="Bonus ability · coming soon"
                    >
                      <Icon />
                    </span>
                  ))}
                </div>
                {offer.free ? (
                  <Button variant="ghost" className="character-buy is-free" disabled>
                    <Check /> Free
                  </Button>
                ) : (
                  <Button
                    className="character-buy"
                    tabIndex={i === index ? 0 : -1}
                    onClick={() => setPurchaseOpen(true)}
                  >
                    <ShoppingBag /> Buy <span>{offer.price.toLocaleString("en-US")} GRAM</span>
                  </Button>
                )}
              </article>
            );
          })}
        </div>
      </div>
      <div className="character-switcher">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Previous character"
          disabled={index === 0}
          onClick={() => embla?.scrollPrev()}
        >
          <ArrowLeft />
        </Button>
        <div className="character-selector" ref={selector}>
          {characters.map((item, i) => (
            <Button
              key={item.id}
              variant="ghost"
              className="character-selector-item"
              aria-label={`Select ${item.name}`}
              aria-pressed={i === index}
              onClick={() => embla?.scrollTo(i)}
            >
              <Companion type={item.id} size={38} paused />
            </Button>
          ))}
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Next character"
          disabled={index === characters.length - 1}
          onClick={() => embla?.scrollNext()}
        >
          <ArrowRight />
        </Button>
      </div>
      <Dialog open={purchaseOpen} onOpenChange={setPurchaseOpen}>
        <DialogContent className="character-purchase-dialog">
          <DialogHeader>
            <DialogTitle>
              {current.name} · {currentOffer.price.toLocaleString("en-US")} GRAM
            </DialogTitle>
            <DialogDescription>Purchases and abilities are coming soon.</DialogDescription>
          </DialogHeader>
          <Button disabled>
            <ShoppingBag /> Buy with GRAM
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
}
