// Contextual grammar support and device-local learning preferences.
const rows=[
["subject pronoun","I, you, he, she, we, they","A pronoun standing for the subject of a sentence.","In I love you, I is a subject pronoun. Amō already includes I.","Latin can omit the pronoun when the verb ending identifies the subject."],
["verb phrase","a verb with supporting words","A group of words built around a verb.","I want to see: want to see is a verb phrase.","Nōn can negate a verb or a larger phrase."],
["verb ending","the changing end of an action word","The end of a verb can tell us who acts and when.","amō = I love; amās = you love; amat = he/she loves.","Latin endings mark person, number, tense, mood and voice in different combinations."],
["verb","an action or state","A verb describes what happens or what something is like.","I see you: see is the verb. I am here: am is also a verb.","A finite Latin verb usually expresses person and number."],
["infinitive","the 'to do' form of a verb","An infinitive names an action without saying who does it. In English it often starts with to.","To see, to love, to carry. I want + to see combines intention and action.","In volō vidēre, volō identifies the person and desire; vidēre is the present active infinitive. Latin also has other infinitives."],
["object","who or what receives the action","The direct object is the person or thing that the action is directed at.","I love you: I = subject, love = verb, you = object. Latin: tē amō.","The direct object normally takes the accusative. Tū is singular subject 'you'; tē is singular accusative 'you'."],
["subject","who or what does the action","The subject is who or what acts or is being described.","The girl sees the boy: the girl is the subject.","The Latin subject normally takes the nominative. The finite verb agrees with it in person and number."],
["pronoun","a word standing for a noun","A pronoun refers to someone or something without repeating a noun.","The girl sees me: me is a pronoun.","Latin pronouns change according to grammatical role, e.g. tū / tē."],
["negate","make negative","Negating a statement makes it negative.","I love → I do not love; amō → nōn amō.","Pay attention to the scope of a negative word."],
["clause","a group of words with a verb","A clause expresses an action or situation.","I see you and I hear you contains two clauses.","A finite clause normally has a finite verb; its subject can be implied."],
["conjugation","a family of verb forms","Changing a verb to express who acts, when and other meanings.","amō, amās and amat are forms of the same verb.","Amāre and vidēre belong to different conjugation patterns; their endings and stem vowels differ."],
["person","who is speaking, addressed or discussed","First person is I/we; second is you; third is he/she/it/they.","amō = I love; amās = you love; amat = he/she loves.","Latin finite verbs mark first, second or third person and number."],
["adverb","a word adding detail to an action","An adverb can tell us when, where or how.","Today I see you: today tells us when.","Hodiē is indeclinable and does not agree with a noun."],
["nominative","the usual subject form","A noun in the nominative commonly names the subject.","puella videt: the girl sees.","The nominative also appears in predicate nouns/adjectives with verbs such as sum."],
["accusative","the usual direct-object form","The accusative commonly identifies the direct object.","puellam videō: I see the girl.","Some prepositions also govern the accusative, e.g. ad vīllam."],
["declension","a family of noun endings","Declension changes nouns according to case and number.","puella is girl as subject; puellam is girl as object.","First and second declensions are different sets of endings."],
["feminine","a grammatical gender","Feminine is one of the grammatical noun categories.","puella bona: a good girl. Aqua is feminine too.","Grammatical gender is not necessarily biological sex."],
["masculine","a grammatical gender","Masculine is a grammatical noun category.","puer bonus: a good boy.","Adjectives agree with masculine nouns in gender, number and case."],
["neuter","a third grammatical gender","Neuter is a category alongside masculine and feminine.","Quid means what? and is neuter.","Neuter nominative and accusative forms are identical in the same number."],
["singular","one person or thing","Singular means one.","One girl is singular: puella.","A singular subject normally takes a singular verb."],
["plural","more than one","Plural refers to more than one.","puellae can mean girls as a plural subject.","Some plural endings also occur in other cases."],
["stem","the base of a word","The stem is the part to which endings are attached.","portāre and portāmus share portā-.","Verbs may have different stems for different tenses."],
["irregular","not following the usual pattern","Irregular forms cannot all be predicted from the usual pattern.","sum, es, est: I am, you are, he/she is.","Irregular verbs still express grammar; their particular forms must be learnt."],
["adjective","a describing word","An adjective describes a noun.","Good in the good boy is an adjective.","A Latin adjective agrees with its noun in case, number and gender."],
["noun","a person, thing, place or idea","A noun names someone or something.","Girl, water and house are nouns.","Latin nouns have gender and inflect for case and number."],
["gender","a grammatical noun category","Latin has masculine, feminine and neuter noun categories.","Aqua is feminine; puer is masculine.","Gender controls adjective agreement; it need not describe biological sex."],
["number","one or more than one","Grammatical number distinguishes singular and plural.","Girl / girls.","Verbs agree with subjects in number; adjectives agree with nouns."],
["case","a grammatical role or relationship","Case helps indicate the role of a noun or pronoun.","puella sees; I see puellam.","Latin cases have several functions: nominative, accusative, genitive, dative, ablative and vocative."],
["genitive","often 'of' or possession","The genitive can identify an owner or relationship.","amīcus puellae: the girl's friend.","The ending -ae can also represent other cases and numbers."],
["dative","often 'to' or 'for' someone","The dative often marks a recipient or beneficiary.","I give water to the girl: to the girl is dative.","puellae aquam dō: aquam is the direct object; puellae the recipient."],
["recipient","someone receiving something","The recipient receives something.","I give water to you: you receive it.","Latin commonly uses the dative for the recipient."],
["ablative","often with, by, from or in","The ablative has several uses including accompaniment and location.","cum puellā: with the girl; in vīllā: in the house.","Context and preposition distinguish uses; vowel length may distinguish forms."],
["macron","a long-vowel mark","A macron is a line above a vowel showing its length.","ā versus a.","Macrons do not necessarily mark stress and may be omitted in this app's answers."],
["perfect","a completed past event","The perfect can describe a completed event.","vīdī = I saw / I have seen.","The perfect uses a different stem and endings from the imperfect."],
["imperfect","ongoing or repeated past action","The imperfect describes something in progress or habitual in the past.","vidēbam = I was seeing / I used to see.","It contrasts with the completed-event reading of the perfect."],
["future","what will happen","Future forms describe future actions or states.","vidēbō = I will see.","Future endings depend on conjugation."],
["present","what happens now or generally","Present forms describe current or general actions.","videō = I see / I am seeing.","Present forms do not correspond one-to-one with English aspect."],
["habitual","something done repeatedly","A habitual action happens regularly.","I used to carry water every morning.","The Latin imperfect can express repeated past actions."],
["preposition","a word showing a relationship","A preposition links a noun to a relationship such as place or direction.","In the house, to the house, with the girl.","Latin prepositions govern cases. In uses different cases for place and motion."],
["agreement","matching grammatical forms","Agreement means related words match in grammatical features.","puella bona; puer bonus.","Adjectives agree in case, number and gender; finite verbs agree with subjects."],
["tense","a verb form expressing time","Tense places an action in time.","I see / I saw / I will see.","Latin tense also interacts with aspect and mood."],
["aspect","how an action unfolds","Aspect distinguishes ongoing, repeated or completed actions.","I was reading versus I read the book.","The imperfect and perfect often express different viewpoints on past events."],
["word order","the arrangement of words","Word order is the sequence of words.","tē videō and videō tē both mean I see you.","Latin endings permit flexibility, but word order can affect emphasis and meaning."]
];
export const CONCEPTS=Object.fromEntries(rows.map(([k,...v])=>[k,v]));
const aliases={"subjects":"subject","objects":"object","verbs":"verb","verb endings":"verb ending","infinitives":"infinitive","conjugations":"conjugation","second-conjugation":"conjugation","first-conjugation":"conjugation","first-declension":"declension","clauses":"clause","adverbs":"adverb","pronouns":"pronoun","adjectives":"adjective","nouns":"noun","cases":"case","macrons":"macron","prepositions":"preposition"};
const re=new RegExp("\\b("+Object.keys({...CONCEPTS,...aliases}).sort((a,b)=>b.length-a.length).join("|")+")\\b","gi");
export function annotate(text,esc,familiar=new Set()){text=String(text||"");let html="",last=0,glossed=false;for(const m of text.matchAll(re)){const key=aliases[m[0].toLowerCase()]||m[0].toLowerCase();html+=esc(text.slice(last,m.index))+'<button type="button" class="grammar-term" data-concept="'+esc(key)+'" aria-label="Explain '+esc(m[0])+'">'+esc(m[0])+'</button>';if(!glossed&&!familiar.has(key)){html+=' <span class="inline-gloss">('+esc(CONCEPTS[key][0])+')</span>';glossed=true}last=m.index+m[0].length}return html+esc(text.slice(last))}
export function readPrefs(storage){try{const p=JSON.parse(storage.getItem("unlocking-latin:ui:v1")||"{}")||{};return{focus:p.focus!==false,autoplay:p.autoplay!==false,theme:p.theme==="light"?"light":"dark"}}catch{return{focus:true,autoplay:true,theme:"dark"}}}
export function writePrefs(storage,prefs){try{storage.setItem("unlocking-latin:ui:v1",JSON.stringify(prefs))}catch{}}
export function changes(a,b){a=String(a).split(/\s+/);b=String(b).split(/\s+/);let l=0,r=0;while(l<Math.min(a.length,b.length)&&a[l]===b[l])l++;while(r<Math.min(a.length,b.length)-l&&a[a.length-1-r]===b[b.length-1-r])r++;return{from:a.slice(l,a.length-r),to:b.slice(l,b.length-r),prefix:l,suffix:r}}
export function swapLabel(a,b){const c=changes(a.la,b.la);return c.from.length&&c.to.length?"Replace "+c.from.join(" ")+" with "+c.to.join(" "):c.to.length?"Add "+c.to.join(" "):c.from.length?"Remove "+c.from.join(" "):"Original expression"}


// Group single-component substitutions by the position they change in the
// original sentence. Options are existing authored/known complete expressions,
// not a free Cartesian product of fragments.
export function builderGroups(base,options,selected){
 const groups=new Map();
 for(const row of options){
  if(row.id===base.id)continue;
  const c=changes(base.la,row.la);
  if(!c.from.length&&!c.to.length)continue;
  const key=c.prefix+":"+c.from.length;
  if(!groups.has(key))groups.set(key,{key,from:c.from,position:c.prefix,choices:[{id:base.id,words:c.from,selected:true,row:base}]});
  const g=groups.get(key);
  g.choices.push({id:row.id,words:c.to,selected:row.id===selected.id,row});
 }
 for(const g of groups.values())g.choices[0].selected=!g.choices.slice(1).some(c=>c.selected);
 return [...groups.values()].sort((a,b)=>a.position-b.position);
}
export function builderGroupLabel(group){
 const clean=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
 const words=group.from.map(clean),alternatives=group.choices.flatMap(c=>c.words.map(clean));
 if(words.length===0)return alternatives.includes("non")?"Make it negative":"Add a component";
 if(words.length===1&&["volo","possum","nolo","debeo"].includes(words[0]))return "Change the intention";
 if(words.length===1&&["amare","videre","audire","portare","ire","legere","scribere","dormire","discere","ambulare"].includes(words[0]))return "Change the action";
 if(words.length===1&&words[0]==="te")return "Who receives the action?";
 return "Change "+group.from.join(" ");
}
