export const DAY=86400000;
export function normalize(s){return String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?;:]/g,"").replace(/\s+/g," ").trim()}

export function grade(row,answer){return [row.la,...row.alt].some(a=>normalize(a)===normalize(answer))}

export function blocksOf(course){return course.flatMap(c=>c.blocks.map(b=>({...b,chapter:c.id})))}

export function byTime(events){return [...events].sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id))}

export function history(events,block){return byTime(events.filter(e=>e.block===block.id))}

export function taughtAt(events,block){return history(events,block).find(e=>e.kind==="teach")?.at??null}

export function independent(e){return e.kind==="answer"&&e.correct===true&&e.help===false}

export function productionKey(row){return normalize(row.la)}

export function distinctKeys(events,block){const ids=new Set(history(events,block).filter(e=>e.direction==="produce"&&independent(e)).map(e=>productionKey(block.rows.find(r=>r.id===e.row)||{la:""})));ids.delete("");return ids}

export function practiceRows(block){return block.rows.length>=3?block.rows.slice(0,-1):block.rows}

export function passBlock(events,block){if(taughtAt(events,block)===null)return false;const keys=new Set(practiceRows(block).map(productionKey));const target=Math.min(2,keys.size);return [...distinctKeys(events,block)].filter(k=>keys.has(k)).length>=target}

export function nextBlock(course,events){return blocksOf(course).find(b=>!passBlock(events,b))||null}

export function reviewDue(events,block,now){const t=taughtAt(events,block);if(t===null||!passBlock(events,block))return null;const done=new Set(history(events,block).filter(e=>e.kind==="answer"&&e.phase==="retrieval"&&independent(e)&&e.at>=t+(e.interval||0)*DAY).map(e=>e.interval));const stage=[1,3,7,14,30].find(d=>!done.has(d));if(!stage)return null;const last=history(events,block).filter(e=>e.phase==="retrieval"&&e.interval===stage).at(-1);const date=Math.max(t+stage*DAY,last&&!independent(last)?last.at+3600000:0);return date<=now?{stage,date}:null}

export function pickRow(rows,events,block,phase){const h=history(events,block).filter(e=>e.kind==="answer");const recent=new Set(byTime(events).filter(e=>e.kind==="answer").slice(-3).map(e=>e.row));return [...rows].sort((a,b)=>{const count=r=>h.filter(e=>e.row===r.id).length;const wins=r=>h.filter(e=>e.row===r.id&&e.direction==="produce"&&independent(e)).length;const was=r=>Number(recent.has(r.id));const score=r=>phase==="practice"?wins(r)*10+was(r)*3+count(r):was(r)*10+count(r);return score(a)-score(b)||a.id.localeCompare(b.id)})[0]}

export function choose(course,events,now=Date.now(),focus=null){const blocks=blocksOf(course);const current=focus?blocks.find(b=>b.id===focus):nextBlock(course,events);const due=blocks.map(b=>({b,d:reviewDue(events,b,now)})).filter(x=>x.d).sort((a,b)=>a.d.date-b.d.date);const recent=byTime(events).filter(e=>e.kind==="answer").slice(-2);const reviewAllowed=!focus&&due.length&&(!current||recent.length===0||!recent.some(e=>e.phase==="retrieval"));if(reviewAllowed){const {b,d}=due[0];return {kind:"question",block:b,row:pickRow(practiceRows(b),events,b,"retrieval"),phase:"retrieval",interval:d.stage,direction:"produce"}}
if(current){if(taughtAt(events,current)===null)return {kind:"teach",block:current};const h=history(events,current);const previous=h.filter(e=>e.kind==="answer").at(-1);if(previous&&!previous.correct&&previous.help===false&&h.at(-1).kind!=="repair")return {kind:"repair",block:current,row:current.rows.find(r=>r.id===previous.row)};return {kind:"question",block:current,row:pickRow(practiceRows(current),events,current,"practice"),phase:"practice",interval:0,direction:"produce"}}
const pending=blocks.filter(b=>b.rows.length>=3&&!history(events,b).some(e=>e.phase==="transfer"&&independent(e)));if(pending.length){const b=pending[0];return {kind:"question",block:b,row:b.rows.at(-1),phase:"transfer",interval:0,direction:"produce"}}
return {kind:"complete"}}

export function metrics(course,events){const answers=events.filter(e=>e.kind==="answer");const attempts=answers.filter(e=>e.direction==="produce");const ratio=a=>({correct:a.filter(e=>e.correct).length,total:a.length});const ind=a=>({correct:a.filter(independent).length,total:a.length});const retention=attempts.filter(e=>e.phase==="retrieval"&&e.interval>=7&&Number.isFinite(e.taughtAt)&&e.at-e.taughtAt>=7*DAY);const transfer=attempts.filter(e=>e.phase==="transfer");return {accuracy:ratio(attempts),independence:ind(attempts),retention:ind(retention),transfer:ind(transfer),passed:blocksOf(course).filter(b=>passBlock(events,b)).length,total:blocksOf(course).length,minutes:Math.round(events.reduce((s,e)=>s+(e.ms||0),0)/60000)}}
