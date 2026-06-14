import {listCaseIds,getCase,saveRecord,uid,storageInfo} from "./_store.js";
export default async function handler(req,res){
 try{
  if(req.method==="GET"){
   const topic=req.query.topic; const level=req.query.level;
   const ids=await listCaseIds(); let selected=null;
   for(const id of ids){const c=await getCase(id); if(c && (!topic||c.topic===topic) && (!level||c.level===level)){selected=c; break;}}
   if(!selected) return res.status(404).json({ok:false,error:"目前案例庫尚無符合條件的案例，請教師先生成並儲存案例。",storage:storageInfo()});
   const studentCase={...selected,questions:selected.questions.map(q=>({stem:q.stem,options:q.options}))};
   return res.status(200).json({ok:true,case:studentCase,storage:storageInfo()});
  }
  if(req.method==="POST"){
   const b=req.body||{}; const c=b.caseData; const answers=b.answers||[];
   let correct=0;
   (c.questions||[]).forEach((q,i)=>{ if(Number(answers[i])===Number(q.answer)) correct++; });
   const total=(c.questions||[]).length||0; const score=total?Math.round(correct/total*100):0;
   const record={id:uid("record"),studentName:b.studentName||"匿名學員",studentNo:b.studentNo||"",level:b.level||c.level||"UGY",topic:c.topic,caseId:c.id,caseTitle:c.title,answers,score,correct,total,feedback:`本次得分 ${score} 分。建議回顧錯題解析，並針對${c.topic}建立下一階段學習目標。`,createdAt:Date.now()};
   await saveRecord(record);
   return res.status(200).json({ok:true,record,storage:storageInfo()});
  }
  res.status(405).json({ok:false,error:"Method not allowed"});
 }catch(e){res.status(500).json({ok:false,error:e.message,storage:storageInfo()})}
}