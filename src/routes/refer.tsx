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
 return <AppScreen>
 <div className="section-heading earn-heading"><h2>Tasks</h2></div><TaskSection coinPrice={prices.coin}/></AppScreen>
}
