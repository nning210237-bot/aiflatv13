import {uid,saveCase,getCase,listCaseIds,storageInfo} from "./_store.js";
import {defaultQuestions} from "./_constants.js";
export default async function handler(req,res){
 try{
  if(req.method==="GET"){
   const ids=await listCaseIds(); const cases=[];
   for(const id of ids){const c=await getCase(id); if(c) cases.push(c)}
   return res.status(200).json({ok:true,cases,storage:storageInfo()});
  }
  if(req.method==="POST"){
   const b=req.body||{}; const topic=b.topic||"成人吞嚥評估"; const mode=b.mode||"臨床決策題";
   const c={id:b.id||uid("case"),title:b.title||`${topic}案例`,topic,level:b.level||"UGY",mode,caseContent:b.caseContent||"",aiDraft:b.aiDraft||"",questions:Array.isArray(b.questions)&&b.questions.length?b.questions:defaultQuestions(topic,mode),createdAt:Date.now(),updatedAt:Date.now()};
   await saveCase(c); return res.status(200).json({ok:true,case:c,storage:storageInfo()});
  }
  res.status(405).json({ok:false,error:"Method not allowed"});
 }catch(e){res.status(500).json({ok:false,error:e.message,storage:storageInfo()})}
}