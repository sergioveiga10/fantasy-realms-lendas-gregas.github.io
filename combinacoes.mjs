// node combinacoes.mjs [mãos] — compara o motor do app com um segundo cálculo, independente, por força bruta.
// Aqui cada efeito é executado passo a passo, em todas as ordens, e os Heróis enfrentam os Monstros um a um.
import fs from 'node:fs';
const src=fs.readFileSync(new URL('index.html',import.meta.url),'utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const {best,CARDS,TAG}=new Function(src+';return{best,CARDS,TAG}')();
const ID=new Map(CARDS.map(c=>[c.en,c.n])),ALLTAGS=Object.keys(TAG);
const PEN='Dionysus,Circe,Herakles,Apple of Discord,Pomegranate,Garden of the Hesperides,Lotus Field,River Lethe,River Styx,Antaeus,Calydonian Boar,Cerberus,Lernaean Hydra,Medusa,Minotaur,Pegasus,Scylla and Charybdis,Sirens'.split(',');
const PLAIN='Agamemnon,Atalanta,Circe,Hippolyta,Medea,Penelope,Theseus,Tiresias'.split(','); // Heróis sem bônus
const isH=x=>x.suit==='heroes',alive=x=>isH(x)&&!x.dead,copy=s=>s.map(x=>({...x,tags:new Set(x.tags)}));

function value(state){
  const s=copy(state);
  if(s.some(x=>x.en==='River Lethe'&&!x.np))for(const x of s)if(isH(x)&&x.dead){x.tags.clear();x.nb=true}
  let sum=0;
  for(const x of s){
    sum+=x.base;if(x.dead)sum-=10;
    let T={},O={},su={},living=0,deadH=0,grave=0,foe=0;
    for(const y of s){for(const t of y.tags){T[t]=(T[t]??0)+1;if(y!==x)O[t]=(O[t]??0)+1}su[y.suit]=(su[y.suit]??0)+1;
      if(alive(y))living++;else if(isH(y))deadH++;if(y.dead)grave++;if(y.suit==='monsters'&&y.tags.has('hostile'))foe++}
    const t=k=>T[k]??0,o=k=>O[k]??0,u=k=>su[k]??0,g=grave-(x.dead?1:0),got=(...n)=>s.some(y=>n.includes(y.en)),who=(...k)=>s.filter(y=>alive(y)&&k.some(z=>y.tags.has(z))).length;
    let b=0;
    switch(x.en){
      case'Apollo':b=o('artistic')*5;break;case'Ares':b=o('warrior')*7;break;case'Artemis':b=foe*7;break;
      case'Athena':b=who('clever','wise','artistic','warrior')*4;break;case'Demeter':b=o('plant')*5;break;
      case'Hades':b=g*3;break;case'Hecate':b=o('magic')*9;break;case'Hephaestus':b=u('items')*10;break;
      case'Hera':b=(living-living%2)*6;break;case'Hermes':b=u('locations')*5+who('nimble')*5+deadH*5;break;
      case'Muses':b=o('artistic')*8;break;case'Persephone':b=6*(g<o('plant')?g:o('plant'));break;
      case'Poseidon':b=o('aquatic')*5+u('monsters')*5;break;case'Zeus':b=(u('gods')-1)*4+t('monarch')*4;break;
      case'Dionysus':for(const y of s)if(isH(y)&&!y.tags.size&&(y.nb||PLAIN.includes(y.en)))b=Math.max(b,y.base);break;
      case'Achilles':b=got('Athena','Hera','Poseidon','River Styx')*5;break;case'Andromeda':b=(u('quests')>0&&foe>0)*17;break;
      case'Arachne':b=(u('heroes')>u('gods'))*10;break;case'Hector':b=got('Ares','Apollo','Artemis')*6;break;
      case'Helen':b=t('warrior')*10;break;case'Herakles':b=foe*5;break;case'Homer':b=t('warrior')*6+u('quests')*6;break;
      case'Jason':b=u('quests')*4+(living-(x.dead?0:1))*4;break;case'Odysseus':b=t('aquatic')*4;break;
      case'Orpheus':if(!x.dead)for(const y of s)if(y.dead)b=Math.max(b,y.base);break;
      case'Perseus':b=(u('gods')>0)*5+(u('items')>0)*5;break;case'Argo':b=t('aquatic')*living*5;break;
      case'Golden Apples':b=(u('quests')>0)*14;break;case'Golden Fleece':b=(living>0&&t('magic')>0)*12;break;
      case'Trojan Horse':b=(t('clever')>0&&living>=2)*15;break;case'Winged Sandals':b=(living>0&&u('locations')>=2)*15;break;
      case'Mount Olympus':b=u('gods')*6;break;case'Palace':b=(t('monarch')>0)*7+t('artistic')*7;break;
      case'Persephone’s Garden':b=s.filter(y=>y.suit==='items'&&y.tags.has('plant')).length*4;break;
      case'River Styx':b=(u('gods')>0&&living>0)*5;break;case'Sacrificial Altar':b=deadH*7;break;
      case'Temple':b=(u('gods')>0)*6+t('artistic')*6;break;case'The Labyrinth':b=(foe>0)*10+(who('clever')>0)*10;break;
      case'Cerberus':b=deadH*5;break;
      case'12 Labors':if(living)b=t('strong')*12+foe*12;break;case'Apotheosis':if(u('heroes')&&u('gods')&&t('divine')&&t('magic'))b=28;break;
      case'Eleusinian Mysteries':if(living&&t('plant')&&t('artistic')&&t('magic'))b=27;break;
      case'Epic Quest':if(living&&u('gods')&&u('locations')&&u('monsters')&&u('items'))b=30;break;
      case'Glimpse of the Divine':if(living)b=u('gods')*8+t('divine')*8;break;case'Long Journey':if(living)b=u('locations')*11;break;
      case'Lost Knowledge':if(living)b=(t('artistic')+t('magic')+t('wise'))*7;break;case'Olympic Games':b=who('strong','nimble')*11;break;
      case'Rebellious Kingdom':if(who('monarch')&&t('wise'))b=27;break;case'Trojan War':if(living)b=t('warrior')*13;break;
      case'Visit to the Underworld':if(living)b=grave*6;break;
    }
    if(!x.nb){sum+=b;if(b)hit.add(x.en+' bônus')}
    let p=0;const extra=n=>n>1?n-1:0;
    switch(x.en){
      case'Apple of Discord':p=5*(extra(u('gods'))+extra(living)+extra(u('monsters')));break;case'Garden of the Hesperides':p=foe?0:12;break;
      case'River Lethe':case'River Styx':p=x.dead?0:20;break;case'Cerberus':p=x.dead?0:5;break;case'Pegasus':p=t('wise')?0:10;break;
    }
    if(!x.np){sum-=p;if(p)hit.add(x.en+' penalidade')}
  }
  return sum}

const key=s=>s.map(x=>x.en+(x.dead?1:0)+(x.nb?1:0)+(x.np?1:0)+[...x.tags].sort()).join(';'),hit=new Set;
const uniq=a=>[...new Map(a.map(s=>[key(s),s])).values()];
const change=(s,en,f)=>{const c=copy(s);f(c.find(x=>x.en===en));return c};

function brute(hand,after){
  const s0=[...hand,...after].map((n,i)=>{const c=CARDS.find(c=>c.n===n);return{en:c.en,suit:c.suit,base:c.base,tags:new Set(c.tags),dead:i>=hand.length,nb:false,np:false}});
  // 1. bônus que anulam
  let L=[s0];
  if(s0.some(x=>x.en==='Moly'))L=L.flatMap(s=>[s,...s.filter(x=>PEN.includes(x.en)).map(x=>change(s,x.en,y=>y.np=true))]);
  if(s0.some(x=>x.en==='Charmed Bridle'))L=L.flatMap(s=>[s,...s.filter(x=>PEN.includes(x.en)&&x.suit==='monsters').map(x=>change(s,x.en,y=>y.np=true))]);
  // 2. penalidades que anulam, em qualquer ordem
  const step2=(s,todo)=>!todo.length?[s]:todo.flatMap(en=>{const rest=todo.filter(e=>e!==en),me=s.find(x=>x.en===en);
    if(me.np)return step2(s,rest);const wipe=x=>{x.tags.clear();x.nb=true};
    if(en==='Circe'){const c=copy(s);if(!c.some(x=>alive(x)&&x.tags.has('clever')))c.forEach(x=>alive(x)&&x.en!=='Circe'&&wipe(x));return step2(c,rest)}
    if(en==='Lotus Field'){const c=copy(s);c.forEach(x=>{if(alive(x)){wipe(x);x.np=true}});return step2(c,rest)}
    const v=s.filter(isH);return v.length?v.flatMap(h=>step2(change(s,h.en,wipe),rest)):step2(s,rest)});
  L=uniq(L.flatMap(s=>step2(s,['Circe','Lotus Field','Dionysus'].filter(e=>s.some(x=>x.en===e)))));
  // 3. símbolos adicionados
  for(const[en,opts]of[['Athena',[['clever'],['wise'],['artistic'],['warrior']]],['Chiron',ALLTAGS.map(t=>[t])],['Pegasus',[['artistic','nimble']]],['Winged Sandals',[['nimble']]]])
    if(s0.some(x=>x.en===en))L=uniq(L.flatMap(s=>[s,...s.filter(alive).flatMap(h=>opts.map(o=>change(s,h.en,y=>o.forEach(t=>y.tags.add(t)))))]));
  // 4. fim de jogo, carta por carta, Herói por Herói
  const W={Antaeus:['strong'],Medusa:['clever','nimble'],Minotaur:['clever','strong'],'Scylla and Charybdis':['nimble'],Sirens:['clever']};
  let top=-Infinity;const seen=new Set;
  const run=(s,todo,helm)=>{
    const k=key(s)+todo+helm;if(seen.has(k))return;seen.add(k);
    if(!todo.length){const v=value(s);if(v>top)top=v;return}
    for(const en of todo){const rest=todo.filter(e=>e!==en),me=s.find(x=>x.en===en),die=(c,e)=>change(c,e,x=>x.dead=true);
      const wave=(c,h,line)=>{if(!line.length)return run(c,rest,h);wave(die(c,line[0]),h,line.slice(1));if(h)wave(c,false,line.slice(1))};
      const live=s.filter(alive);
      if(en==='Pomegranate'){const g=s.filter(x=>x.suit==='gods'&&!x.dead);g.length?g.forEach(x=>run(die(s,x.en),rest,helm)):run(s,rest,helm)}
      else if(en==='Herakles'){const v=live.filter(x=>x.en!=='Herakles');me.dead||!v.length?run(s,rest,helm):v.forEach(x=>wave(s,helm,[x.en]))}
      else if(en==='Calydonian Boar')live.length>=3?run(s,rest,helm):wave(s,helm,live.map(x=>x.en));
      else if(en==='Lernaean Hydra')live.some(x=>x.tags.size>=3)?run(s,rest,helm):wave(s,helm,live.map(x=>x.en));
      else{const fight=(c,h,q)=>{if(!q.length)return run(c,rest,h);
        for(const e of q){const x=c.find(y=>y.en===e),r=q.filter(z=>z!==e);
          if(W[en].some(t=>x.tags.has(t)))run(c,rest,h);else{fight(die(c,e),h,r);if(h)fight(c,false,r)}}};
        fight(s,helm,live.map(x=>x.en))}
    }};
  for(const s of L)run(s,s.filter(x=>!x.np&&['Herakles','Pomegranate','Calydonian Boar','Lernaean Hydra',...Object.keys(W)].includes(x.en)).map(x=>x.en),s.some(x=>x.en==='Helm of Hades'));
  return top}

// Sorteio reproduzível
let seed=2025;const rnd=()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const pick=(a,n)=>{a=[...a];const r=[];while(n-->0&&a.length)r.push(a.splice(Math.floor(rnd()*a.length),1)[0]);return r};
const nums=f=>CARDS.filter(f).map(c=>c.n),all=nums(()=>true),her=nums(c=>c.suit==='heroes'),mon=nums(c=>c.suit==='monsters'),disc=nums(c=>c.after);
const tricky=['Moly','Charmed Bridle','Helm of Hades','Circe','Lotus Field','Dionysus','Athena','Winged Sandals','Pegasus','Herakles','Pomegranate','River Lethe','Orpheus','Calydonian Boar','Lernaean Hydra','Medusa'].map(e=>ID.get(e));
const total=+(process.argv[2]??6000),bad=[];let made=0;
const check=(h,a)=>{made++;const x=best(h,a).total,y=brute(h,a);if(x!==y)bad.push({mao:h.map(n=>CARDS.find(c=>c.n===n).en),alem:a.map(n=>CARDS.find(c=>c.n===n).en),app:x,bruta:y})};
for(let i=0;i<total;i++){
  let h;
  if(i%3===0)h=pick(all,7);
  else if(i%3===1){h=[...pick(her,3),...pick(mon,2)];h=[...h,...pick(all.filter(n=>!h.includes(n)),2)]}
  else{h=pick(tricky,3);h=[...h,...pick(her.filter(n=>!h.includes(n)),2)];h=[...h,...pick(all.filter(n=>!h.includes(n)),2)]}
  const a=pick(disc.filter(n=>!h.includes(n)),Math.floor(rnd()*4));
  if(a.includes(ID.get('Sacrificial Altar'))&&rnd()<.6)a.push(...pick(her.filter(n=>!h.includes(n)),1));
  check(h,a)}
// Todos os pares de cartas, com um Herói e um Monstro de apoio
for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++)check([...new Set([all[i],all[j],33,68])],[]);
console.log(`${made} combinações comparadas, ${bad.length} diferenças; ${hit.size} bônus/penalidades de pontos exercitados`);
if(bad.length){console.log(JSON.stringify(bad.slice(0,6),null,1));process.exit(1)}
