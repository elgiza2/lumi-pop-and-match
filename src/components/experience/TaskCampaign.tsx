import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Drawer, DrawerContent, DrawerTitle, DrawerDescription } from "@/components/ui/drawer";
import { GramIcon } from "@/components/gram/GramIcon";
import { TASK_CAMPAIGN_FEE_GRAM, TASK_CAMPAIGN_TARGET } from "@/lib/task-campaign";

export function TaskCampaign() {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  return <>
    <Button variant="secondary" className="add-task-action" onClick={() => { setSaved(false); setOpen(true); }}><Plus /> Add task</Button>
    <Drawer open={open} onOpenChange={setOpen} shouldScaleBackground={false}>
      <DrawerContent className="ceyo-sheet">
        <DrawerTitle>Add task</DrawerTitle>
        <DrawerDescription>Campaign draft · payment not active yet</DrawerDescription>
        <div className="campaign-price"><GramIcon className="size-7" /><strong>{TASK_CAMPAIGN_FEE_GRAM} GRAM</strong><span>{TASK_CAMPAIGN_TARGET.toLocaleString()} users</span></div>
        {saved ? <p role="status" className="py-6 text-primary">Draft saved · not published</p> : <form className="campaign-form" onSubmit={event => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          localStorage.setItem("ceyo-campaign-draft", JSON.stringify(Object.fromEntries(data)));
          setSaved(true);
        }}>
          <label>Title<input name="title" required maxLength={120} /></label>
          <label>Link<input name="url" type="url" required /></label>
          <label>Type<select name="kind"><option>Channel</option><option>App</option><option>X account</option><option>Referral</option><option>Ads</option><option>Payment</option></select></label>
          <Button type="submit" className="primary-action">Save draft</Button>
        </form>}
      </DrawerContent>
    </Drawer>
  </>;
}