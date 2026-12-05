import {createFileRoute} from '@tanstack/react-router';
import {useQuery} from '@tanstack/react-query';
import {useServerFn} from '@tanstack/react-start';
import {useState} from 'react';
import {toast} from 'sonner';
import {AppScreen} from '@/components/gram/AppScreen';
import {Button} from '@/components/ui/button';
import {GramIcon} from '@/components/gram/GramIcon';
import {experienceHead} from '@/lib/experience';
import {openTelegramLink} from '@/lib/telegram';
import {readPassRequirements,claimCeyoPass} from '@/lib/ceyo.functions';
import {useCeyoPayment} from '@/hooks/use-ceyo-account';
import passArt from '@/assets/glass/pass.webp.asset.json';
export const Route=createFileRoute('/pass')({head:()=>experienceHead('Pass','Your CEYO Pass and confirmed requirements.'),component:PassPage});
function PassPage(){const read=useServerFn(readPassRequirements);const claim=useServerFn(claimCeyoPass);const payment=useCeyoPayment();const [orders,setOrders]=useState<Record<string,string>>({});
 const requirements=useQuery({queryKey:['ceyo-pass-requirements'],queryFn:()=>read(),staleTime:30000});const account=payment.account.data;const done=new Set(account?.completed??[]);const list=requirements.data??[];
 return <AppScreen><section className="ceyo-pass" data-enter><img src={passArt.url} alt="Polished metallic gold CEYO Pass" width="640" height="519"/><div><h1>CEYO Pass</h1><span className="pass-status">{account?.pass?'Verified':'Not issued'}</span></div></section>
 <div className="section-heading"><h2>Tasks</h2><span className="text-sm text-muted-foreground">{done.size} / {list.length}</span></div>
 {list.length===0?<p className="pass-empty">No requirements published yet</p>:<div className="task-list illustrated-tasks">{list.map(item=><div className="task-row" key={item.id}>{item.image_url&&<span className="task-art"><img src={item.image_url} alt=""/></span>}<div><strong>{item.title}</strong><small>{item.kind==='payment'?<span className="inline-flex items-center gap-1"><GramIcon className="size-3"/>{Number(item.amount)} GRAM</span>:item.kind}</small></div><Button className="task-go" disabled={done.has(item.id)||payment.busy} onClick={async()=>{try{if(item.kind==='payment'){const pending=orders[item.id];if(pending){const r=await payment.check(pending);if(r.status==='pending')toast.info('Awaiting network confirmation');return}const id=await payment.pay('pass',item.id);if(id)setOrders(x=>({...x,[item.id]:id}))}else if(item.url)openTelegramLink(item.url)}catch(e){toast.error(e instanceof Error?e.message:'Unable to continue')}}}>{done.has(item.id)?'Done':orders[item.id]?'Check':item.kind==='payment'?'Pay':'Go'}</Button></div>)}</div>}
 <Button disabled={!list.length||done.size<list.length||account?.pass} className="primary-action w-full" onClick={async()=>{try{const r=await claim({data:{initData:payment.account.initData}});if(r.issued){toast.success('Pass issued');await payment.account.refetch()}}catch(e){toast.error(e instanceof Error?e.message:'Unable to issue Pass')}}}>{account?.pass?'Pass verified':'Get Pass'}</Button></AppScreen>}
