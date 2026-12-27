// Example server-side AI function. Add auth/role checks, rate limiting and privacy controls before production.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
const cors={ "Access-Control-Allow-Origin":"*", "Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type" };
serve(async req=>{
 if(req.method==="OPTIONS") return new Response("ok",{headers:cors});
 if(req.method!=="POST") return new Response("Method not allowed",{status:405});
 try{
  const {prompt,task}=await req.json();
  if(typeof prompt!=="string"||prompt.trim().length<2||prompt.length>8000) return new Response(JSON.stringify({error:"Swali si sahihi."}),{status:400,headers:{...cors,"Content-Type":"application/json"}});
  const key=Deno.env.get("AI_API_KEY");
  if(!key) return new Response(JSON.stringify({error:"AI_API_KEY secret haijawekwa."}),{status:503,headers:{...cors,"Content-Type":"application/json"}});
  const r=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Authorization":`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({model:"gpt-4o-mini",messages:[{role:"system",content:"You are SchoolHub AI, an educational assistant. Reply in the user's language. Generated exams are drafts and require teacher review."},{role:"user",content:`Task: ${task||"general"}\n${prompt}`}],temperature:.4})});
  if(!r.ok) return new Response(JSON.stringify({error:"AI provider request failed."}),{status:502,headers:{...cors,"Content-Type":"application/json"}});
  const data=await r.json();return new Response(JSON.stringify({answer:data.choices?.[0]?.message?.content||""}),{headers:{...cors,"Content-Type":"application/json"}});
 }catch{return new Response(JSON.stringify({error:"Ombi halijafanikiwa."}),{status:500,headers:{...cors,"Content-Type":"application/json"}})}
});
