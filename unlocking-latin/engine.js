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
export function choose(course,events,now=Date.now(),focus=null){events=effectiveEvents(events);const blocks=blocksOf(course);const target=focus?blocks.find(b=>b.id===focus):null;const current=target?(blocks.slice(0,blocks.indexOf(target)).find(b=>taughtAt(events,b)===null)||target):nextBlock(course,events);const known=introducedForms(course,events);const due=blocks.map(b=>({b,d:reviewDue(events,b,now)})).filter(x=>x.d).sort((a,b)=>a.d.date-b.d.date);const recent=byTime(events).filter(e=>e.kind==="answer").slice(-2);const reviewAllowed=!focus&&due.length&&(!current||recent.length===0||!recent.some(e=>e.phase==="retrieval"));if(reviewAllowed){const entry=due.find(({b})=>practiceRows(b).some(r=>!missingForms(r,known).length));if(entry){const {b,d}=entry;return {kind:"question",block:b,row:pickRow(practiceRows(b).filter(r=>!missingForms(r,known).length),events,b,"retrieval"),phase:"retrieval",interval:d.stage,direction:"produce"}}}
if(!focus){const limit=current?blocks.findIndex(b=>b.id===current.id):blocks.length;
 const prior=blocks.slice(0,limit);
 const pending=prior.find((b,i)=>{const row=b.rows.at(-1);return b.rows.length>=3&&!missingForms(row,known).length&&!blocks.slice(0,i).flatMap(x=>x.rows).some(r=>productionKey(r)===productionKey(row))&&!practiceRows(b).some(r=>productionKey(r)===productionKey(row))&&!history(events,b).some(e=>e.phase==="transfer"&&["answer","ungraded"].includes(e.kind))});
 if(pending)return {kind:"question",block:pending,row:pending.rows.at(-1),phase:"transfer",interval:0,direction:"produce"};}
if(current){if(taughtAt(events,current)===null)return {kind:"teach",block:current};const h=history(events,current);const previous=h.filter(e=>e.kind==="answer"&&e.phase==="practice").at(-1);if(previous&&!previous.correct&&previous.help===false&&h.at(-1).kind!=="repair"){const r=current.rows.find(r=>r.id===previous.row);if(r&&!missingForms(r,known).length)return {kind:"repair",block:current,row:r}}const ready=practiceRows(current).filter(r=>!missingForms(r,known).length);if(!ready.length||ready.length!==practiceRows(current).length)return {kind:"curriculum-error",block:current,missing:[...new Set(practiceRows(current).flatMap(r=>missingForms(r,known)))]};return {kind:"question",block:current,row:pickRow(ready,events,current,"practice"),phase:"practice",interval:0,direction:"produce"}}
return {kind:"complete"}}

export function metrics(course,events){const answers=effectiveEvents(events).filter(e=>e.kind==="answer");const attempts=answers.filter(e=>e.direction==="produce");const ratio=a=>({correct:a.filter(e=>e.correct).length,total:a.length});const ind=a=>({correct:a.filter(independent).length,total:a.length});const retention=attempts.filter(e=>e.phase==="retrieval"&&e.interval>=7&&Number.isFinite(e.taughtAt)&&e.at-e.taughtAt>=7*DAY);const transfer=attempts.filter(e=>e.phase==="transfer");return {accuracy:ratio(attempts),independence:ind(attempts),retention:ind(retention),transfer:ind(transfer),passed:blocksOf(course).filter(b=>passBlock(events,b)).length,total:blocksOf(course).length,minutes:Math.round(attempts.reduce((s,e)=>s+(e.ms||0),0)/60000)}}

export function unlockedCount(events,course=null){const canonical=course?new Map(blocksOf(course).flatMap(b=>b.rows.map(r=>[r.id,r.la]))):new Map();return new Set(effectiveEvents(events).filter(e=>e.direction==="produce"&&independent(e)&&e.model).map(e=>normalize(canonical.get(e.row)||e.model)).filter(Boolean)).size}
function changeSize(a,b){a=normalize(a).split(" ");b=normalize(b).split(" ");let l=0,r=0;while(l<Math.min(a.length,b.length)&&a[l]===b[l])l++;while(r<Math.min(a.length,b.length)-l&&a[a.length-1-r]===b[b.length-1-r])r++;return{shared:l+r,a:a.length-l-r,b:b.length-l-r}}
// Only authored practice rows or independently demonstrated earlier models; no reserved transfer rows.
export function builderChoices(course,events,block){
 const base=practiceRows(block)[0],all=blocksOf(course),prior=all.slice(0,all.findIndex(b=>b.id===block.id)),known=introducedForms(course,events);for(const w of Object.keys(block.forms||{}))known.add(normalize(w));const pool=practiceRows(block).filter(r=>!missingForms(r,known).length);
 for(const b of prior){const keys=distinctKeys(events,b);pool.push(...practiceRows(b).filter(r=>keys.has(productionKey(r))))}
 const seen=new Set([productionKey(base)]),choices=[base];for(const r of pool){const k=productionKey(r),c=changeSize(base.la,r.la);if(seen.has(k)||missingForms(r,known).length||!c.shared||c.a>1||c.b>1)continue;seen.add(k);choices.push(r);if(choices.length===6)break}return choices
}
export function rapidRows(course,events,limit=8){const list=[],seen=new Set(),all=effectiveEvents(events),known=introducedForms(course,all);for(const b of blocksOf(course)){if(taughtAt(all,b)===null)continue;for(const row of practiceRows(b)){const k=productionKey(row);if(seen.has(k)||missingForms(row,known).length)continue;seen.add(k);const h=all.filter(e=>(e.kind==="rapid"||e.kind==="answer")&&normalize(e.model)===k),last=byTime(h).at(-1);list.push({block:b,row,last:last?.at||0,again:last?.kind==="rapid"&&last.result==="again"})}}return list.sort((a,b)=>Number(b.again)-Number(a.again)||a.last-b.last||a.row.id.localeCompare(b.row.id)).slice(0,limit)}

export function words(s){return normalize(s).split(" ").filter(Boolean)}
export function introducedForms(course,events){const known=new Set();for(const b of blocksOf(course))if(taughtAt(events,b)!==null)for(const k of Object.keys(b.forms||{}))known.add(normalize(k));return known}
export function missingForms(row,known){return [...new Set(words(row.la).filter(w=>!known.has(w)))]}
export function courseIssues(course){const known=new Set(),issues=[];for(const b of blocksOf(course)){for(const [word,meaning] of Object.entries(b.forms||{})){if(!meaning||typeof meaning!=="string")issues.push({block:b.id,word});known.add(normalize(word))}for(const r of b.rows){const missing=missingForms(r,known);if(missing.length)issues.push({block:b.id,row:r.id,missing})}}return issues}
export function displayAnswer(row,value,correct){return correct?{...row,la:String(value).trim()}:row}
export function answerParts(course,block,expression){
 const common=Object.create(null);for(const b of blocksOf(course)){for(const [w,meaning] of Object.entries(b.forms||{}))if(!(w in common))common[w]=meaning;if(b.id===block.id)break}
 const tokens=String(expression).trim().split(/\s+/),normalized=tokens.map(normalize),has=w=>normalized.includes(w);
 function gloss(w,i){
  if(w==="nolo")return "I do not want (another verb meaning nōn volō)";
  if(w==="ego")return "I (subject)";if(w==="tu")return "you (subject)";if(w==="nos")return "we (subject)";
  if(w==="puellae"){if(block.id==="dative"||has("do")||has("dat"))return "to the girl";if(block.id==="genitive"||has("amicus")||has("amicum"))return "of the girl / the girl's";return "girls (subject)"}
  if(w==="pueri"){if(block.id==="genitive"||has("amicus")||has("amicum"))return "of the boy / the boy's";return "boys (subject)"}
  if(w==="puella"&&normalized[i-1]==="cum")return "girl (ablative after cum)";
  if(w==="puero")return normalized[i-1]==="cum"?"boy (ablative after cum)":"to the boy";
  if(w==="in"&&normalized[i+1]==="villam")return "into";
  if(w==="villa")return "house (location)";
  return common[w]||"See sentence meaning";
 }
 return tokens.map((text,i)=>({text,meaning:gloss(normalized[i],i)}));
}


// Show one optional, meaning-preserving alternative, not an extra target.
// Prefer an explained new construction over a merely reordered model.
export function alternativeFeedback(block,shown){
 const row=block.rows.find(r=>r.id===shown.id);if(!row)return null;
 const actual=normalize(shown.la),candidates=[...new Set([row.la,...(row.alt||[])])].filter(v=>normalize(v)!==actual);
 const tokens=words(actual),has=w=>tokens.includes(w);
 const negativeWant=v=>/\bnon\s+volo\b/.test(normalize(v));
 const nolo=v=>words(v).includes("nolo");
 if(has("nolo")||negativeWant(actual)){
  const other=candidates.find(v=>has("nolo")?negativeWant(v):nolo(v));
  if(other)return {la:other,kind:"Negative want",rule:"Nōlō is the first-person form of a separate irregular verb meaning ‘I do not want’. In this expression, you can use nōlō instead of nōn volō; the action stays the same.",optional:!has("nolo")};
 }
 const sorted=s=>words(s).sort().join(" ");
 const order=candidates.find(v=>sorted(v)===sorted(actual));
 if(order){
  const negative=has("non");
  return {la:order,kind:negative?"Word order and negation":"Flexible word order",rule:negative?"Both of these word orders keep the same meaning here. Make sure nōn still negates the intended verb or idea.":"These two word orders preserve the grammatical roles and meaning here. Latin word order can be flexible, although emphasis may change.",optional:false};
 }
 const pronouns={ego:"I",tu:"you",nos:"we"};
 for(const pronoun of Object.keys(pronouns)){if(!has(pronoun))continue;const without=tokens.filter(w=>w!==pronoun).sort().join(" "),other=candidates.find(v=>sorted(v)===without);
  if(other)return {la:other,kind:"Implied subject",rule:"The verb ending already identifies the subject. The separate pronoun "+pronoun+" (‘"+pronouns[pronoun]+"’) can be included for emphasis or omitted here.",optional:false};
 }
 return null;
}
