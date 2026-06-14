import {storageInfo,listCaseIds,getCase,listRecordIds,getRecord,listCourseCodes,getCourse} from "./_store.js";
export default async function handler(req,res){
 try{
  const caseIds=await listCaseIds(); const cases=[];
  for(const id of caseIds){const c=await getCase(id); if(c) cases.push({id:c.id,title:c.title,topic:c.topic,level:c.level,mode:c.mode})}
  const recordIds=await listRecordIds(); const records=[];
  for(const id of recordIds){const r=await getRecord(id); if(r) records.push({id:r.id,studentName:r.studentName,topic:r.topic,level:r.level,score:r.score,createdAt:r.createdAt})}
  const courseCodes=await listCourseCodes(); const courses=[];
  for(const code of courseCodes){const c=await getCourse(code); if(c) courses.push({code:c.code,title:c.title,topic:c.topic,level:c.level})}
  res.status(200).json({ok:true,storage:storageInfo(),cases,records,courses});
 }catch(e){res.status(500).json({ok:false,error:e.message,storage:storageInfo()})}
}