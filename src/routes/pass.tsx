import {createFileRoute} from '@tanstack/react-router';
import {useQuery} from '@tanstack/react-query';
import {useServerFn} from '@tanstack/react-start';
import {useState} from 'react';
import {toast} from 'sonner';
import {Check,Send,Wallet,Users,ListChecks,Megaphone,Globe} from 'lucide-react';
import {AppScreen} from '@/components/gram/AppScreen';
import {Button} from '@/components/ui/button';
import {experienceHead} from '@/lib/experience';
import {openTelegramLink} from '@/lib/telegram';
import {readPassRequirements,claimCeyoPass} from '@/lib/ceyo.functions';
import {useCeyoPayment} from '@/hooks/use-ceyo-account';
import coinArt from '@/assets/ceyo/coin.png.asset.json';
export const Route=createFileRoute('/pass')({head:()=>experienceHead('Pass','Your CEYO whitelist pass.'),component:PassPage});
const icons:Record<string,typeof Send>={channel:Send,app:Globe,x:Megaphone,referral:Users,ads:ListChecks,payment:Wallet};
function PassPage(){const read=useServerFn(readPassRequirements);const claim=useServerFn(claimCeyoPass);const payment=useCeyoPayment();const [orders,setOrders]=useState<Record<string,string>>({});
 const requirements=useQuery({queryKey:['ceyo-pass-requirements'],queryFn:()=>read(),staleTime:30000});const account=payment.account.data;const done=new Set(account?.completed??[]);const list=requirements.data??[];
 const act=async(item:(typeof list)[number])=>{try{if(item.kind==='payment'){const pending=orders[item.id];if(pending){const r=await payment.check(pending);if(r.status==='pending')toast.info('Awaiting network confirmation');return}const id=await payment.pay('pass',item.id);if(id)setOrders(x=>({...x,[item.id]:id}))}else if(item.url)openTelegramLink(item.url)}catch(e){toast.error(e instanceof Error?e.message:'Unable to continue')}};
 return <AppScreen>
  <header className="page-title" data-enter><h1>Pass</h1><p>Your whitelist pass</p></header>
  <section className="gold-pass" data-enter><span className="gold-pass-brand">CEYO</span><h2>WHITELIST PASS</h2><img src={coinArt.url} alt="CEYO coin" width="120" height="120"/><div className="gold-pass-number"><b>#</b>{account?.pass?<span>Issued</span>:<span className="dots">••••</span>}</div><p className="gold-pass-status">{account?.pass?'Verified holder':'Not issued yet'}</p></section>
  <h3 className="ios-label">Reserve it</h3>
  {list.length===0?<p className="pass-empty">No requirements published yet</p>:<div className="ios-group">{list.map(item=>{const Icon=icons[item.kind]??ListChecks;const ok=done.has(item.id);return <div className="ios-row" key={item.id}><span className="ios-icon tone-blue">{item.image_url?<img src={item.image_url} alt=""/>:<Icon/>}</span><span className="ios-text"><strong>{item.title}</strong><small>{ok?'Done':item.kind==='payment'?`${Number(item.amount)} TON`:item.kind}</small></span>{ok?<span className="ios-done"><Check/></span>:<Button className="ios-pill" disabled={payment.busy} onClick={()=>void act(item)}>{orders[item.id]?'Check':item.kind==='payment'?'Pay':'Open'}</Button>}</div>})}</div>}
  <Button disabled={!list.length||done.size<list.length||account?.pass} className="primary-action w-full mt-4" onClick={async()=>{try{const r=await claim({data:{initData:payment.account.initData}});if(r.issued){toast.success('Pass issued');await payment.account.refetch()}}catch(e){toast.error(e instanceof Error?e.message:'Unable to issue Pass')}}}>{account?.pass?'Pass verified':'Reserve the Pass'}</Button>
 </AppScreen>}
