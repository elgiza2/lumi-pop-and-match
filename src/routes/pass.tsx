import { createFileRoute } from "@tanstack/react-router";
import { AppScreen } from "@/components/gram/AppScreen";
import { Button } from "@/components/ui/button";
import { experienceHead } from "@/lib/experience";
import passArt from "@/assets/grain/pass.webp.asset.json";
export const Route = createFileRoute("/pass")({ head: () => experienceHead("Pass", "Your CEYO Pass and confirmed requirements."), component: PassPage });
function PassPage() {
  return <AppScreen>
    <section className="ceyo-pass" data-enter><img src={passArt.url} alt="Iridescent platinum CEYO membership pass" /><div><h1>CEYO Pass</h1><span>Not issued</span></div></section>
    <div className="section-heading"><h2>Tasks</h2><span className="text-sm text-muted-foreground">0 / 0</span></div>
    <p className="pass-empty">No requirements published yet</p>
    <Button disabled className="primary-action w-full">Get Pass</Button>
  </AppScreen>;
}
