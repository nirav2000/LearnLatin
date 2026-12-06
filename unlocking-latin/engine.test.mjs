import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const load=async name=>import('data:text/javascript;base64,'+Buffer.from(await readFile(new URL(name,import.meta.url))).toString('base64'));
const {COURSE}=await load('./course.js');
const {choose,grade,metrics,blocksOf,passBlock,taughtAt,reviewDue,effectiveEvents,DAY}=await load('./engine.js');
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
