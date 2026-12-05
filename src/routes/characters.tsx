import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Check, Palette, Sparkles, Zap } from "lucide-react";
import { AppScreen } from "@/components/gram/AppScreen";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/experience/PageHeader";
import { useCharacter } from "@/components/experience/ThemeProvider";
import { characters, experienceHead } from "@/lib/experience";
const Avatar = lazy(() => import("@/components/experience/CharacterAvatar"));
export const Route = createFileRoute("/characters")({
  head: () =>
    experienceHead(
      "Characters",
      "Meet your LUMI companions. A different character, a whole new world.",
    ),
  component: CharactersPage,
});
function CharactersPage() {
  const { ready } = useCharacter();
  return ready ? (
    <CharacterCollection />
  ) : (
    <AppScreen>
      <PageHeader title="Your world. Your character." />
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
  return (
    <AppScreen>
      <PageHeader title="Your world. Your character." subtitle="The collection" />
      <section className="character-stage" data-enter>
        <div className="character-carousel" ref={emblaRef}>
          <div className="flex">
            {characters.map((item, i) => (
              <div className={`character-slide ${index === i ? "is-selected" : ""}`} key={item.id}>
                <ClientOnly fallback={<div className="avatar-placeholder" />}>
                  <Suspense fallback={<div className="avatar-placeholder" />}>
                    <Avatar type={item.id} size={260} paused={index !== i} />
                  </Suspense>
                </ClientOnly>
              </div>
            ))}
          </div>
        </div>
        <div className="character-caption">
          <span className="rarity-label">{current.rarity}</span>
          <h2>{current.name}</h2>
          <p>{current.subtitle}</p>
        </div>
        <div className="flex items-center justify-center gap-5">
          <Button
            variant="secondary"
            size="icon"
            title="Previous character"
            className="size-10 rounded-full"
            onClick={() => embla?.scrollPrev()}
            disabled={index === 0}
          >
            <ArrowLeft />
          </Button>
          <div className="flex gap-2">
            {characters.map((item, i) => (
              <Button
                key={item.id}
                variant="ghost"
                title={item.name}
                aria-label={`Select ${item.name}`}
                aria-pressed={i === index}
                className={`character-dot ${i === index ? "active" : ""}`}
                onClick={() => embla?.scrollTo(i)}
              />
            ))}
          </div>
          <Button
            variant="secondary"
            size="icon"
            title="Next character"
            className="size-10 rounded-full"
            onClick={() => embla?.scrollNext()}
            disabled={index === characters.length - 1}
          >
            <ArrowRight />
          </Button>
        </div>
      </section>
      <div className="selected-character">
        <Check className="size-4 text-success" />
        <span>{current.name} selected</span>
        <span className="ml-auto text-xs text-muted-foreground">Saved</span>
      </div>
      <section className="feature-rows" aria-label="Character features">
        <div>
          <span className="row-icon">
            <Palette />
          </span>
          <span>
            <strong>Signature world</strong>
            <small>Colors & living background</small>
          </span>
          <Check className="ml-auto size-5 text-success" />
        </div>
        <div>
          <span className="row-icon gold">
            <Zap />
          </span>
          <span>
            <strong>Mining boost</strong>
            <small>Coming soon</small>
          </span>
          <Sparkles className="ml-auto size-5 text-muted-foreground" />
        </div>
        <div>
          <span className="row-icon rose">
            <Sparkles />
          </span>
          <span>
            <strong>Special abilities</strong>
            <small>Coming soon</small>
          </span>
        </div>
      </section>
    </AppScreen>
  );
}
