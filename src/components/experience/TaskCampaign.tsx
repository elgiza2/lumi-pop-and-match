import {useState} from 'react';
import {Plus} from 'lucide-react';
import {toast} from 'sonner';
import {Button} from '@/components/ui/button';
import {Drawer,DrawerContent,DrawerTitle,DrawerDescription} from '@/components/ui/drawer';
import {GramIcon} from '@/components/gram/GramIcon';
import {TASK_CAMPAIGN_FEE_GRAM,TASK_CAMPAIGN_TARGET} from '@/lib/task-campaign';
import {useCeyoPayment} from '@/hooks/use-ceyo-account';
export function TaskCampaign(){const [open,setOpen]=useState(false);const [order,setOrder]=useState<string|null>(null);const [saved,setSaved]=useState(false);const payment=useCeyoPayment();
 return <><Button variant="secondary" className="add-task-action" onClick={()=>setOpen(true)}><Plus/> Add task</Button><Drawer open={open} onOpenChange={setOpen} shouldScaleBackground={false}><DrawerContent className="ceyo-sheet"><DrawerTitle>Add task</DrawerTitle><DrawerDescription>Submitted for review after confirmed payment.</DrawerDescription><div className="campaign-price"><GramIcon className="size-7"/><strong>{TASK_CAMPAIGN_FEE_GRAM} GRAM</strong><span>{TASK_CAMPAIGN_TARGET.toLocaleString()} users target</span></div>
 {saved?<p role="status">Submitted for admin review</p>:order?<Button disabled={payment.busy} onClick={async()=>{try{const result=await payment.check(order);if(result.status==='confirmed'){setSaved(true)}else toast.info('Awaiting network confirmation')}catch(e){toast.error(e instanceof Error?e.message:'Confirmation failed')}}}>Confirm payment</Button>:<form className="campaign-form" onSubmit={async e=>{e.preventDefault();const url=String(new FormData(e.currentTarget).get('url')??'');try{const id=await payment.pay('campaign','task',url);if(id)setOrder(id)}catch(error){toast.error(error instanceof Error?error.message:'Payment failed')}}}><label>Link<input name="url" type="url" placeholder="https://" required/></label><Button type="submit" disabled={payment.busy} className="primary-action">{payment.busy?'Processing…':<><GramIcon className="size-5"/>Pay 1 GRAM</>}</Button></form>}
 </DrawerContent></Drawer></>
}
