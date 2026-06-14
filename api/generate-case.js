import {defaultQuestions,buildPrompt} from "./_constants.js";
export default async function handler(req,res){
 if(req.method!=="POST") return res.status(405).json({ok:false,error:"Only POST"});
 const apiKey=process.env.OPENAI_API_KEY; const model=process.env.OPENAI_MODEL||"gpt-4.1-mini";
 const p=req.body||{}; const topic=p.topic||"成人吞嚥評估"; const level=p.level||"UGY"; const mode=p.mode||"臨床決策題";
 if(!apiKey) return res.status(200).json({ok:true,warning:"OPENAI_API_KEY 尚未設定，使用內建示範案例。",aiDraft:"尚未設定 OpenAI API Key。",caseContent:`這是一個${level}程度的${topic}示範案例，可由教師修改後儲存。`,questions:defaultQuestions(topic,mode)});
 try{
  const prompt=buildPrompt(p);
  const rr=await fetch("https://api.openai.com/v1/responses",{method:"POST",headers:{Authorization:`Bearer ${apiKey}`,"Content-Type":"application/json"},body:JSON.stringify({model,input:prompt,temperature:0.4})});
  const data=await rr.json();
  if(!rr.ok) return res.status(rr.status).json({ok:false,error:data.error?.message||"OpenAI API 呼叫失敗"});
  const aiDraft=data.output_text||data.output?.map(i=>i.content?.map(c=>c.text||"").join("\n")).join("\n")||"";
  res.status(200).json({ok:true,aiDraft,caseContent:aiDraft,questions:defaultQuestions(topic,mode)});
 }catch(e){res.status(500).json({ok:false,error:e.message})}
}