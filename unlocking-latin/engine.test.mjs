import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const load=async name=>import('data:text/javascript;base64,'+Buffer.from(await readFile(new URL(name,import.meta.url))).toString('base64'));
const {COURSE}=await load('./course.js');
const {choose,grade,metrics,blocksOf,passBlock,taughtAt,reviewDue,effectiveEvents,DAY,pickRow,unlockedCount,builderChoices,rapidRows,courseIssues,introducedForms,missingForms,displayAnswer,answerParts,alternativeFeedback,alignAnswer,diagnoseMistake,correctionCheck}=await load('./engine.js');
test('all 35 blocks advance using distinct independent models, without loops',()=>{
 let events=[],now=1000000,transfers=0;
 for(let i=0;i<300;i++){
  const q=choose(COURSE,events,now);
  if(q.kind==='complete'){assert.equal(metrics(COURSE,events).passed,35);assert.ok(transfers>=20);return}
  if(q.kind==='teach')events.push({id:'t'+i,kind:'teach',block:q.block.id,at:now++});
  else {assert.equal(q.kind,'question');assert.ok(grade(q.row,q.row.la));events.push({id:'a'+i,kind:'answer',block:q.block.id,row:q.row.id,at:now++,correct:true,help:false,direction:'produce',phase:q.phase,interval:q.interval,taughtAt:taughtAt(events,q.block)});if(q.phase==='transfer')transfers++}
 }
 assert.fail('Course did not terminate');
});
test('accepts macrons and flexible simple word order, rejects reversed cases',()=>{
 const row={la:'puella puerum videt',alt:[]};
 assert.ok(grade(row,'Puerum videt puella!'));assert.ok(!grade(row,'puer puellam videt'));assert.ok(grade({la:'te amo',alt:[]},'ego amō tē'));
});
test('assisted attempts do not pass a block and reviews are delayed',()=>{
 const b=blocksOf(COURSE)[0],at=1000,events=[{id:'t',kind:'teach',block:b.id,at},{id:'a',kind:'answer',block:b.id,row:b.rows[0].id,direction:'produce',correct:true,help:true,phase:'practice',at:at+1}];
 assert.ok(!passBlock(events,b));events[1].help=false;assert.ok(passBlock(events,b));assert.equal(reviewDue(events,b,at+DAY-1),null);assert.equal(reviewDue(events,b,at+DAY).stage,1);assert.equal(metrics(COURSE,events).retention.total,0);
});
test('flagged alternatives preserve original evidence but exclude it from score',()=>{assert.equal(effectiveEvents([{id:'a',kind:'answer'},{id:'u',kind:'ungraded',supersedes:'a'}]).length,1)});

const {annotate,changes,readPrefs,CONCEPTS}=await load('./hybrid.js');
test('fast independent production moves to a different expression and counts once',()=>{
 const b=blocksOf(COURSE).find(b=>b.id==='video'),r=b.rows[0],e={id:'a',at:1,kind:'answer',block:b.id,row:r.id,model:r.la,correct:true,help:false,direction:'produce',ms:1800};
 assert.notEqual(pickRow(b.rows,[e],b,'practice').id,r.id);
 assert.equal(unlockedCount([e,{...e,id:'b',at:2},{...e,id:'c',kind:'rapid'},{...e,id:'d',help:true}]),1);
});
test('builder only swaps authored practice or independently demonstrated prior models',()=>{
 const b=blocksOf(COURSE).find(b=>b.id==='video'),earlier=blocksOf(COURSE).find(b=>b.id==='te'),r=earlier.rows[0],e={id:'a',at:1,kind:'answer',block:earlier.id,row:r.id,model:r.la,correct:true,help:false,direction:'produce',ms:1800};
 assert.ok(!builderChoices(COURSE,[],b).some(x=>x.la===r.la));assert.ok(builderChoices(COURSE,[e],b).some(x=>x.la===r.la));assert.ok(builderChoices(COURSE,[e],b).every(x=>x.id!==b.rows.at(-1).id));assert.deepEqual(changes('te video','te amo').to,['amo']);
});
test('quick recall is limited to taught models and cannot count as independent production',()=>{
 const b=blocksOf(COURSE)[0],e={id:'t',at:1,kind:'teach',block:b.id},deck=rapidRows(COURSE,[e]);assert.equal(deck.length,1);assert.equal(deck[0].block.id,b.id);
 const recall={id:'r',at:2,kind:'rapid',block:b.id,row:b.rows[0].id,model:b.rows[0].la,result:'remembered'};assert.equal(unlockedCount([e,recall]),0);assert.equal(passBlock([e,recall],b),false);assert.equal(metrics(COURSE,[e,recall]).accuracy.total,0);
});
test('grammar familiarity only hides the inline gloss and links remain',()=>{
 const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
 const a=annotate('An infinitive <test>',esc);assert.ok(a.includes('data-concept="infinitive"'));assert.ok(a.includes('inline-gloss'));assert.ok(a.includes('&lt;test>'));
 const b=annotate('An infinitive',esc,new Set(['infinitive']));assert.ok(b.includes('data-concept="infinitive"'));assert.ok(!b.includes('inline-gloss'));assert.ok(CONCEPTS.object[2].includes('I love you'));assert.deepEqual(readPrefs({getItem:()=>null}),{focus:true,autoplay:true,theme:'dark'});
});

test('all canonical course rows use previously or explicitly introduced forms',()=>assert.deepEqual(courseIssues(COURSE),[]));
test('negative want accepts and displays the learner response',()=>{
 const b=blocksOf(COURSE).find(b=>b.id==='amare'),r=b.rows.at(-1),typed='non volo amare';
 assert.equal(r.la,'amare non volo');assert.ok(grade(r,typed));assert.ok(grade(r,'nolo amare'));assert.ok(!grade(r,'non volo'));
 assert.equal(displayAnswer(r,typed,true).la,typed);assert.equal(displayAnswer(r,'wrong',false).la,r.la);
 assert.deepEqual(answerParts(COURSE,b,typed).map(p=>p.meaning),['not','I want','to love']);
 assert.ok(answerParts(COURSE,b,'nolo amare')[0].meaning.includes('nōn volō'));
 const v=blocksOf(COURSE).find(b=>b.id==='videre').rows.at(-1);assert.ok(grade(v,'non volo te videre'));assert.ok(!v.la.includes('nolo'));
});
test('adaptive questions never require an unintroduced canonical form',()=>{
 let events=[],now=1000000,transfers=0;
 for(let i=0;i<300;i++){const q=choose(COURSE,events,now);if(q.kind==='complete'){assert.ok(transfers>=20);return}
  if(q.kind==='teach')events.push({id:'t'+i,kind:'teach',block:q.block.id,at:now++});
  else {assert.equal(q.kind,'question');assert.deepEqual(missingForms(q.row,introducedForms(COURSE,events)),[]);events.push({id:'a'+i,kind:'answer',block:q.block.id,row:q.row.id,model:q.row.la,at:now++,correct:true,help:false,direction:'produce',phase:q.phase,interval:q.interval,taughtAt:taughtAt(events,q.block)});if(q.phase==='transfer')transfers++}
 }assert.fail('Did not finish');
});
test('direct entry cannot skip untaught prerequisites',()=>{const q=choose(COURSE,[],0,'future');assert.equal(q.kind,'teach');assert.equal(q.block.id,'amo')});
test('historical canonical corrections do not double count',()=>{const e={kind:'answer',correct:true,help:false,direction:'produce',row:'amare-2',model:'amare nolo',id:'old'},f={...e,id:'new',model:'amare non volo'};assert.equal(unlockedCount([e,f],COURSE),1)});
test('glosses respect sentence roles',()=>{const blocks=blocksOf(COURSE),b=id=>blocks.find(x=>x.id===id);assert.equal(answerParts(COURSE,b('genitive'),'amicum puellae video')[1].meaning,"of the girl / the girl's");assert.equal(answerParts(COURSE,b('dative'),'puellae aquam do')[0].meaning,'to the girl');assert.equal(answerParts(COURSE,b('they'),'puellae aquam portant')[0].meaning,'girls (subject)');assert.equal(answerParts(COURSE,b('eo'),'in villam ire possum')[0].meaning,'into')});

test('another way prioritises the useful rule, not an unnecessary rearrangement',()=>{
 const b=blocksOf(COURSE).find(b=>b.id==='amare'),r=b.rows.at(-1);
 const a=alternativeFeedback(b,displayAnswer(r,'non volo amare',true));assert.equal(a.la,'amare nolo');assert.ok(a.rule.includes('irregular verb'));assert.equal(a.optional,true);
 const reverse=alternativeFeedback(b,displayAnswer(r,'nolo amare',true));assert.ok(reverse.la.includes('non volo'));assert.equal(reverse.optional,false);
 assert.ok(grade(r,a.la));assert.ok(grade(r,reverse.la));
});
test('word order and implied subject alternatives are grounded in the original row',()=>{
 const b=blocksOf(COURSE).find(b=>b.id==='te'),r=b.rows[0];
 assert.equal(alternativeFeedback(b,displayAnswer(r,'te amo',true)).la,'amo te');
 const a=alternativeFeedback(b,displayAnswer(r,'ego te amo',true));assert.ok(a.rule.includes('verb ending'));assert.ok(grade(r,a.la));
 const v=blocksOf(COURSE).find(b=>b.id==='volo'),neg=v.rows.find(r=>r.id==='volo-1');
 assert.equal(alternativeFeedback(v,neg).la,'nolo');assert.ok(grade(neg,'nolo'));assert.equal(neg.la,'non volo');
});

test('builder chips group actual substitutions and track a single selected expression',async()=>{
 const {builderGroups,builderGroupLabel}=await load('./hybrid.js');
 const base={id:'base',la:'te videre volo',en:'I want to see you'},noObject={id:'no-object',la:'videre volo',en:'I want to see'},love={id:'love',la:'te amare volo',en:'I want to love you'};
 const groups=builderGroups(base,[base,noObject,love],love);
 assert.equal(groups.length,2);
 assert.equal(builderGroupLabel(groups[0]),'Who receives the action?');assert.equal(builderGroupLabel(groups[1]),'Change the action');
 assert.deepEqual(groups[0].choices.map(c=>c.selected),[true,false]);assert.deepEqual(groups[1].choices.map(c=>c.selected),[false,true]);
 assert.deepEqual(groups[0].choices[1].words,[]);assert.deepEqual(groups[1].choices[1].words,['amare']);
});

const taughtThrough=id=>{const all=blocksOf(COURSE);return all.slice(0,all.findIndex(b=>b.id===id)+1).map((b,i)=>({id:'t'+i,kind:'teach',block:b.id,at:i+1}))};
test('finite versus infinitive uses a different taught verb for its check',()=>{
 const b=blocksOf(COURSE).find(b=>b.id==='videre'),r=b.rows[0],events=taughtThrough('videre'),d=diagnoseMistake(COURSE,b,r,'te video volo',events);
 assert.equal(d.kind,'infinitive');assert.equal(d.from,'video');assert.equal(d.to,'videre');assert.equal(d.alignment.cost,1);
 const q=correctionCheck(COURSE,events,b,r,d);assert.ok(q.newSentence);assert.ok(q.la.includes('amare'));assert.ok(q.options.some(o=>o.word==='amo'&&!o.correct));assert.equal(q.options.filter(o=>o.correct).length,1);assert.equal(diagnoseMistake(COURSE,b,r,'volo te videre',events),null);
});
test('diagnoses missing negation, different tense and uncertain multiword errors',()=>{
 const all=blocksOf(COURSE),b=all.find(b=>b.id==='video'),r=b.rows[1];assert.equal(diagnoseMistake(COURSE,b,r,'te video',taughtThrough('video')).kind,'negation');
 const f=all.find(b=>b.id==='future');assert.equal(diagnoseMistake(COURSE,f,f.rows[0],'cras te video',taughtThrough('future')).kind,'tense');
 assert.equal(diagnoseMistake(COURSE,b,r,'unknown random words',taughtThrough('video')).kind,'multiple');
});
test('guided checks never alter independent accuracy or unlock expressions',()=>{
 const events=[{id:'c',kind:'correction-check',correct:true,help:true,block:'amo',row:'amo-0',model:'amo',at:10}];assert.equal(metrics(COURSE,events).accuracy.total,0);assert.equal(unlockedCount(events,COURSE),0);
});
test('completed repair prevents redundant generic repair',()=>{
 const b=blocksOf(COURSE)[0],r=b.rows[0],events=[{id:'t',kind:'teach',block:b.id,at:1},{id:'a',kind:'answer',block:b.id,row:r.id,at:2,correct:false,help:false,phase:'practice',direction:'produce',response:'x'},{id:'p',kind:'repair',block:b.id,row:r.id,at:3,sourceEvent:'a'},{id:'c',kind:'correction-check',block:b.id,row:r.id,at:4,correct:true,help:true}];assert.equal(choose(COURSE,events,5).kind,'question');
});
test('failed transfer receives a later independent followup only once',()=>{
 const b=blocksOf(COURSE).find(b=>b.id==='amare'),r=b.rows.at(-1),events=taughtThrough('amare'),e={id:'failed',kind:'answer',block:b.id,row:r.id,phase:'transfer',at:100,correct:false,help:false,direction:'produce',model:r.la,response:'amo non volo'};
 events.push(e);assert.notEqual(choose(COURSE,events,101).phase,'followup');const q=choose(COURSE,events,100+DAY);assert.equal(q.phase,'followup');assert.equal(q.followupOf,e.id);
 events.push({id:'retry',kind:'answer',block:q.block.id,row:q.row.id,phase:'followup',followupOf:e.id,at:101+DAY,correct:false,help:false,direction:'produce'});assert.notEqual(choose(COURSE,events,102+DAY).phase,'followup');
});
