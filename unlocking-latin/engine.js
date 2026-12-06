export const DAY=86400000;
export function normalize(s){return String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:]/g,"").replace(/\s+/g," ").trim()}

export function grade(row,answer){const target=normalize(answer);const variants=[row.la,...row.alt].map(normalize);if(variants.includes(target))return true;
 // Only allow free rearrangement in simple positive clauses; keep scope and prepositional groups intact otherwise.
 const constrained=/\b(non|nolo|et|sed|quia|cum|in|ad|ubi|quid|cur)\b/;
 const sorted=t=>t.split(" ").sort().join(" ");
 const subject={amo:"ego",video:"ego",audio:"ego",volo:"ego",possum:"ego",porto:"ego",sum:"ego",do:"ego",eo:"ego",amavi:"ego",vidi:"ego",audivi:"ego",amabam:"ego",videbam:"ego",portabam:"ego",amabo:"ego",videbo:"ego",portabo:"ego",amas:"tu",vides:"tu",portas:"tu",es:"tu",amamus:"nos",videmus:"nos",portamus:"nos"};
 return variants.some(v=>{if(constrained.test(v))return false;const tokens=v.split(" ");if(sorted(v)===sorted(target))return true;const p=tokens.map(t=>subject[t]).find(Boolean);return p&&!tokens.includes(p)&&sorted(v+" "+p)===sorted(target)})}

export function blocksOf(course){return course.flatMap(c=>c.blocks.map(b=>({...b,chapter:c.id})))}

export function effectiveEvents(events){const suppressed=new Set(events.filter(e=>e.kind==="ungraded"&&e.supersedes).map(e=>e.supersedes));return events.filter(e=>!suppressed.has(e.id))}
export function byTime(events){return [...events].sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id))}

export function history(events,block){return byTime(effectiveEvents(events).filter(e=>e.block===block.id))}

export function taughtAt(events,block){return history(events,block).find(e=>e.kind==="teach")?.at??null}

export function independent(e){return e.kind==="answer"&&e.correct===true&&e.help===false}

export function productionKey(row){return normalize(row.la)}

export function distinctKeys(events,block){const ids=new Set(history(events,block).filter(e=>e.direction==="produce"&&independent(e)).map(e=>productionKey(block.rows.find(r=>r.id===e.row)||{la:""})));ids.delete("");return ids}

export function practiceRows(block){return block.rows.length>=3?block.rows.slice(0,-1):block.rows}

export function passBlock(events,block){if(taughtAt(events,block)===null)return false;const keys=new Set(practiceRows(block).map(productionKey));const target=Math.min(2,keys.size);return [...distinctKeys(events,block)].filter(k=>keys.has(k)).length>=target}

export function nextBlock(course,events){return blocksOf(course).find(b=>!passBlock(events,b))||null}

export function reviewDue(events,block,now){const t=taughtAt(events,block);if(t===null||!passBlock(events,block))return null;const done=new Set(history(events,block).filter(e=>e.kind==="answer"&&e.phase==="retrieval"&&independent(e)&&e.at>=t+(e.interval||0)*DAY).map(e=>e.interval));const stage=[1,3,7,14,30].find(d=>!done.has(d));if(!stage)return null;const last=history(events,block).filter(e=>e.phase==="retrieval"&&e.interval===stage).at(-1);const date=Math.max(t+stage*DAY,last&&!independent(last)?last.at+3600000:0);return date<=now?{stage,date}:null}

export function pickRow(rows,events,block,phase){
 const all=byTime(effectiveEvents(events)).filter(e=>e.kind==="answer"),local=history(events,block).filter(e=>e.kind==="answer"),recent=all.slice(-4),seen=new Set();
 const candidates=rows.filter(r=>{const k=productionKey(r);if(seen.has(k))return false;seen.add(k);return true});
 function score(r){const k=productionKey(r),matches=e=>e.block===block.id?(e.row===r.id||normalize(e.model)===k):normalize(e.model)===k;
 const own=local.filter(matches),global=all.filter(matches),last=global.at(-1),wins=own.filter(e=>e.direction==="produce"&&independent(e)).length;
 const known=global.some(e=>e.direction==="produce"&&independent(e)),repeated=recent.some(matches),fast=last&&independent(last)&&Number.isFinite(last.ms)&&last.ms<=Math.max(6000,2500*k.split(" ").length+3000);
 return phase==="practice"?wins*100+Number(known)*12+Number(repeated)*20+own.length+(last&&!last.correct?-2:0):Number(repeated)*30+Number(!!fast)*12+Number(!!last&&independent(last))*4+global.length*.2;
 }
 return candidates.sort((a,b)=>score(a)-score(b)||a.id.localeCompare(b.id))[0];
}
export function choose(course,events,now=Date.now(),focus=null){events=effectiveEvents(events);const blocks=blocksOf(course);const current=focus?blocks.find(b=>b.id===focus):nextBlock(course,events);const due=blocks.map(b=>({b,d:reviewDue(events,b,now)})).filter(x=>x.d).sort((a,b)=>a.d.date-b.d.date);const recent=byTime(events).filter(e=>e.kind==="answer").slice(-2);const reviewAllowed=!focus&&due.length&&(!current||recent.length===0||!recent.some(e=>e.phase==="retrieval"));if(reviewAllowed){const {b,d}=due[0];return {kind:"question",block:b,row:pickRow(practiceRows(b),events,b,"retrieval"),phase:"retrieval",interval:d.stage,direction:"produce"}}
if(!focus){const limit=current?blocks.findIndex(b=>b.id===current.id):blocks.length;
 const prior=blocks.slice(0,limit);
 const pending=prior.find((b,i)=>{const row=b.rows.at(-1);return b.rows.length>=3&&!blocks.slice(0,i).flatMap(x=>x.rows).some(r=>productionKey(r)===productionKey(row))&&!practiceRows(b).some(r=>productionKey(r)===productionKey(row))&&!history(events,b).some(e=>e.phase==="transfer"&&["answer","ungraded"].includes(e.kind))});
 if(pending)return {kind:"question",block:pending,row:pending.rows.at(-1),phase:"transfer",interval:0,direction:"produce"};}
if(current){if(taughtAt(events,current)===null)return {kind:"teach",block:current};const h=history(events,current);const previous=h.filter(e=>e.kind==="answer"&&e.phase==="practice").at(-1);if(previous&&!previous.correct&&previous.help===false&&h.at(-1).kind!=="repair")return {kind:"repair",block:current,row:current.rows.find(r=>r.id===previous.row)};return {kind:"question",block:current,row:pickRow(practiceRows(current),events,current,"practice"),phase:"practice",interval:0,direction:"produce"}}
return {kind:"complete"}}

export function metrics(course,events){const answers=effectiveEvents(events).filter(e=>e.kind==="answer");const attempts=answers.filter(e=>e.direction==="produce");const ratio=a=>({correct:a.filter(e=>e.correct).length,total:a.length});const ind=a=>({correct:a.filter(independent).length,total:a.length});const retention=attempts.filter(e=>e.phase==="retrieval"&&e.interval>=7&&Number.isFinite(e.taughtAt)&&e.at-e.taughtAt>=7*DAY);const transfer=attempts.filter(e=>e.phase==="transfer");return {accuracy:ratio(attempts),independence:ind(attempts),retention:ind(retention),transfer:ind(transfer),passed:blocksOf(course).filter(b=>passBlock(events,b)).length,total:blocksOf(course).length,minutes:Math.round(attempts.reduce((s,e)=>s+(e.ms||0),0)/60000)}}

export function unlockedCount(events){return new Set(effectiveEvents(events).filter(e=>e.direction==="produce"&&independent(e)&&e.model).map(e=>normalize(e.model)).filter(Boolean)).size}
function changeSize(a,b){a=normalize(a).split(" ");b=normalize(b).split(" ");let l=0,r=0;while(l<Math.min(a.length,b.length)&&a[l]===b[l])l++;while(r<Math.min(a.length,b.length)-l&&a[a.length-1-r]===b[b.length-1-r])r++;return{shared:l+r,a:a.length-l-r,b:b.length-l-r}}
// Only authored practice rows or independently demonstrated earlier models; no reserved transfer rows.
export function builderChoices(course,events,block){
 const base=practiceRows(block)[0],pool=[...practiceRows(block)],all=blocksOf(course),prior=all.slice(0,all.findIndex(b=>b.id===block.id));
 for(const b of prior){const keys=distinctKeys(events,b);pool.push(...practiceRows(b).filter(r=>keys.has(productionKey(r))))}
 const seen=new Set([productionKey(base)]),choices=[base];for(const r of pool){const k=productionKey(r),c=changeSize(base.la,r.la);if(seen.has(k)||!c.shared||c.a>1||c.b>1)continue;seen.add(k);choices.push(r);if(choices.length===6)break}return choices
}
export function rapidRows(course,events,limit=8){const list=[],seen=new Set(),all=effectiveEvents(events);for(const b of blocksOf(course)){if(taughtAt(all,b)===null)continue;for(const row of practiceRows(b)){const k=productionKey(row);if(seen.has(k))continue;seen.add(k);const h=all.filter(e=>(e.kind==="rapid"||e.kind==="answer")&&normalize(e.model)===k),last=byTime(h).at(-1);list.push({block:b,row,last:last?.at||0,again:last?.kind==="rapid"&&last.result==="again"})}}return list.sort((a,b)=>Number(b.again)-Number(a.again)||a.last-b.last||a.row.id.localeCompare(b.row.id)).slice(0,limit)}
