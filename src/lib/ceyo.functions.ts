import {FREE_CHARACTER} from './character-purchase';
import {createServerFn} from '@tanstack/react-start';
import {z} from 'zod';
const identity=z.object({initData:z.string().min(1).max(16384)});
export const readCeyoAccount=createServerFn({method:'POST'}).inputValidator(identity).handler(async({data})=>{
 const {telegramIdentity}=await import('./lumi-identity.server');const user=await telegramIdentity(data.initData);
 const {supabaseAdmin:db}=await import('@/integrations/supabase/client.server');
 const [owned,referrals,used,pending,passes,completions]=await Promise.all([
 db.from('ceyo_character_ownership').select('character_id').eq('player_id',user.id),
 db.from('lumi_players').select('id').eq('referrer_id',user.id).not('verified_at','is',null),
 db.from('ceyo_spins').select('referral_id').eq('player_id',user.id).eq('mode','referral'),
 db.from('ceyo_orders').select('id,kind,item,amount_nano,status,created_at').eq('player_id',user.id).eq('status','pending').order('created_at',{ascending:false}).limit(10),
 db.from('ceyo_passes').select('player_id').eq('player_id',user.id).maybeSingle(),
 db.from('ceyo_pass_completions').select('requirement_id').eq('player_id',user.id)]);
 if([owned,referrals,used,pending,passes,completions].some(x=>x.error))throw new Error('Unable to load account');
 const consumed=new Set((used.data??[]).map(x=>x.referral_id));
 return {owned:[FREE_CHARACTER,...(owned.data??[]).map(x=>x.character_id)],spins:(referrals.data??[]).filter(x=>!consumed.has(x.id)).length,pending:pending.data??[],pass:Boolean(passes.data),completed:(completions.data??[]).map(x=>x.requirement_id)};
});
export const createCeyoOrder=createServerFn({method:'POST'}).inputValidator(identity.extend({kind:z.enum(['character','campaign','spin','pass']),item:z.string().max(80),url:z.string().url().max(2048).optional(),name:z.string().max(60).optional()})).handler(async({data})=>{
 const {createOrder}=await import('./ceyo.server');return createOrder(data);
});
export const confirmCeyoOrder=createServerFn({method:'POST'}).inputValidator(identity.extend({orderId:z.string().uuid()})).handler(async({data})=>{
 const {confirmOrder}=await import('./ceyo.server');return confirmOrder(data);
});
export const claimReferralSpin=createServerFn({method:'POST'}).inputValidator(identity).handler(async({data})=>{
 const {telegramIdentity}=await import('./lumi-identity.server');const user=await telegramIdentity(data.initData);
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {spinReward,secureRoll}=await import('./ceyo-economy');
 const {data:result,error}=await supabaseAdmin.rpc('ceyo_referral_spin',{p_player:user.id,p_reward:spinReward('referral',secureRoll())});
 if(error)throw new Error('No verified referral spins available.');return result as {id:string;reward:number};
});
export const saveCeyoCharacter=createServerFn({method:'POST'}).inputValidator(identity.extend({character:z.string().max(40)})).handler(async({data})=>{
 const {telegramIdentity}=await import('./lumi-identity.server');const user=await telegramIdentity(data.initData);const {characters}=await import('./experience');
 if(!characters.some(x=>x.id===data.character))throw new Error('Unknown character');
 const {supabaseAdmin:db}=await import('@/integrations/supabase/client.server');
 if(data.character!==FREE_CHARACTER){const {data:owned}=await db.from('ceyo_character_ownership').select('character_id').eq('player_id',user.id).eq('character_id',data.character).maybeSingle();if(!owned)throw new Error('Purchase this character first.');}
 const {error}=await db.from('lumi_players').update({character_id:data.character}).eq('id',user.id);if(error)throw new Error('Could not select character');return {ok:true};
});

export const readPassRequirements=createServerFn({method:'GET'}).handler(async()=>{const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {data,error}=await supabaseAdmin.from('ceyo_pass_requirements').select('id,title,image_url,kind,url,amount').eq('published',true).order('created_at');if(error)throw new Error('Unable to load Pass requirements');return data??[]});
export const claimCeyoPass=createServerFn({method:'POST'}).inputValidator(identity).handler(async({data})=>{const {telegramIdentity}=await import('./lumi-identity.server');const user=await telegramIdentity(data.initData);const {supabaseAdmin}=await import('@/integrations/supabase/client.server');const {data:issued,error}=await supabaseAdmin.rpc('ceyo_claim_pass',{p_player:user.id});if(error)throw new Error('Could not issue Pass');return {issued:Boolean(issued)}});
