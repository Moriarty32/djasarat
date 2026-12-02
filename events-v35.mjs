// A browser-local contract for a future counter. This module never sends data.
const allowed=new Set(['page','page_id','service_id','style_id','placement','channel','intent','type','provider','point_level','mode','content_kind','filter','count','result','source_block','question_id','action_kind','offer_status','price_revision']);
export function normalizeEvent(detail){
 const p=Object.fromEntries(Object.entries(detail.parameters||{}).filter(([key])=>allowed.has(key)));
 let name=detail.name,level='A';
 if(/copy/.test(name)){
  const type=p.type||(/address/.test(name)?'address':/message/.test(name)?'message':'phone');
  name=p.result==='manual'?'copy_fallback':type==='address'?'address_copy':type==='message'?'message_copy':'contact_copy';
  p.action_kind='copy';p.result=p.result||'success';level=type==='phone'?'B':'A';
 }else if(/booking_open/.test(name)){name='booking_open';level='B'}
 else if(name==='phone_click'||(/contact_click|call_click|phone_click/.test(name)&&p.channel==='phone')){name='phone_click';level='B';p.action_kind='call'}
 else if(name==='messenger_open'||/contact_click|contact_channel_click|message_open/.test(name)){name='messenger_open';level='B';p.action_kind='open'}
 else if(/example_view|style_view|look_open/.test(name))name='example_view';
 else if(/map_open|address_open|route_click/.test(name))name='route_click';
 return{name,level,event_id:globalThis.crypto?.randomUUID?.()||`demo-${Date.now()}-${Math.random().toString(36).slice(2)}`,parameters:p};
}
