import {createFileRoute} from '@tanstack/react-router';
import {useState} from 'react';
import {Copy,Check} from 'lucide-react';
import {AppScreen} from '@/components/gram/AppScreen';
import {TaskSection} from '@/components/experience/TaskSection';
import {Button} from '@/components/ui/button';
import {useReferrals} from '@/hooks/use-referrals';
import {pricesQuery,usePrices} from '@/lib/gram-price';
import {inviteLink,BOT_URL} from '@/lib/bot';
import {experienceHead} from '@/lib/experience';
import {openTelegramLink} from '@/lib/telegram';
import {toast} from 'sonner';
export const Route=createFileRoute('/refer')({head:()=>experienceHead('Earn','CEYO community tasks and verified referral rewards.'),loader:({context})=>context.queryClient.ensureQueryData(pricesQuery),component:ReferPage});
function ReferPage(){const prices=usePrices(Route.useLoaderData());const referrals=useReferrals();const [copied,setCopied]=useState(false);const link=referrals.data?inviteLink(referrals.data.userId):null;
 return <AppScreen><section className="referral-compact"><div><h1>Invite friends</h1><p>{referrals.data?.qualified??0} verified · 1 referral = 1 spin</p></div><Button className="invite-small" onClick={()=>openTelegramLink(link?`https://t.me/share/url?url=${encodeURIComponent(link)}`:BOT_URL)}>Invite</Button><Button variant="ghost" size="icon" aria-label="Copy invite link" disabled={!link} onClick={async()=>{if(!link)return;try{await navigator.clipboard.writeText(link);setCopied(true);setTimeout(()=>setCopied(false),1800)}catch{toast.error('Could not copy link')}}}>{copied?<Check/>:<Copy/>}</Button></section>
 <div className="section-heading earn-heading"><h2>Tasks</h2><span>{(referrals.data?.earnedCoins??0).toFixed(1)} CEYO earned</span></div><TaskSection coinPrice={prices.coin}/></AppScreen>
}
