// node testes.mjs — confere o motor de pontuação de index.html
import fs from 'node:fs';import assert from 'node:assert/strict';
const src=fs.readFileSync(new URL('index.html',import.meta.url),'utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const {best,CARDS,BY,points}=new Function(src+';return{best,CARDS,BY,points}')();
const N=new Map(CARDS.map(c=>[c.en,c.n]));
const t=(h,a=[])=>{const f=l=>l.map(x=>{assert(N.has(x),x);return N.get(x)});const r=best(f(h),f(a));r.of=x=>r.rows.find(y=>y.card.n===N.get(x));return r};
let k=0;const eq=(a,b,m)=>{assert.equal(a,b,m);k++};
eq(CARDS.length,80);for(const[s,n]of Object.entries({gods:16,heroes:19,items:11,locations:12,monsters:11,quests:11}))eq(CARDS.filter(c=>c.suit===s).length,n,s);
// Exemplo oficial do livro de regras (p. 6). O livro imprime 92, mas os próprios valores por carta somam 94.
let r=t(['Hera','Arachne','Hippolyta','Orpheus','Antaeus','Apotheosis','Moly'],['Pomegranate','River Styx']);
eq(r.total,94);for(const[c,v]of Object.entries({Hera:18,Arachne:13,Hippolyta:10,Orpheus:12,Antaeus:18,Apotheosis:28,Moly:4,Pomegranate:6,'River Styx':5}))eq(r.of(c).sum,v,c);
// FAQ
eq(t(['Argo','Poseidon','Agamemnon','Atalanta','Theseus']).of('Argo').sum,30);
eq(t(['Hector','Ares','Apollo']).of('Hector').sum,12);
eq(t(['Poseidon','Sirens']).of('Poseidon').sum,15);
eq(t(['Persephone'],['Cornucopia']).of('Persephone').sum,9);
// p. 5: Teseu perde símbolos por Circe, Atena ainda adiciona um
r=t(['Circe','Theseus','Athena','Sirens']);assert(r.of('Theseus').card.tags.length===1);eq(r.of('Theseus').card.dead,false);
// Circe age também no Além
eq(t(['Helen','Ares'],['Circe']).of('Helen').sum,2);
// Ágil vence a Medusa, mas os outros podem cair antes se render mais
r=t(['Medusa','Atalanta','Agamemnon','Hippolyta']);eq(r.after,0);
r=t(['Medusa','Atalanta','Helen','Hermes','Orpheus'],['Sacrificial Altar','Cerberus','Hades']);assert(r.of('Helen').card.dead&&!r.of('Atalanta').card.dead);k++;
// Javali e Hidra
eq(t(['Calydonian Boar','Atalanta','Theseus']).after,2);eq(t(['Calydonian Boar','Atalanta','Theseus','Tiresias']).after,0);
eq(t(['Lernaean Hydra','Theseus','Medea']).after,2);eq(t(['Lernaean Hydra','Penelope','Theseus']).after,0);
// Elmo, Rédea
eq(t(['Sirens','Tiresias','Helm of Hades']).after,0);eq(t(['Sirens','Tiresias','Charmed Bridle']).after,0);
eq(t(['Sirens','Antaeus','Tiresias','Helm of Hades']).after,1);
// Héracles: um outro Herói cai; morto antes, não leva ninguém
eq(t(['Herakles','Tiresias']).after,1);
// Romã
eq(t(['Pomegranate','Zeus']).after,1);
// Lete
eq(t(['Ares'],['River Lethe','Achilles']).of('Ares').sum,7);eq(t(['Ares'],['Achilles']).of('Ares').sum,14);
eq(t(['River Lethe']).total,-14);eq(t([],['River Lethe']).total,-4);
// Lótus mantém valor de base e família
r=t(['Lotus Field','Theseus','Atalanta','Hera']);eq(r.of('Theseus').sum,10);eq(r.of('Hera').sum,18);
// Dionísio
eq(t(['Dionysus','Circe']).of('Dionysus').sum,18);
eq(t(['Apple of Discord','Zeus','Hera','Theseus','Atalanta','Dryads','Pegasus']).of('Apple of Discord').sum,10);
// Exemplo de resenha (124)
eq(t(['Theseus','Artemis','Golden Apples','Minotaur','Antaeus','The Labyrinth','Epic Quest']).total,124);
eq(best([],[]).total,0);
// Mãos aleatórias: consistência e tempo
let worst=0;for(let i=0;i<1500;i++){const d=CARDS.map(c=>c.n).sort(()=>Math.random()-.5),h=d.slice(0,7),a=d.slice(7).filter(n=>BY.get(n).after).slice(0,i%5);const s=performance.now(),x=best(h,a);worst=Math.max(worst,performance.now()-s);assert.equal(x.total,x.rows.reduce((q,y)=>q+y.sum,0)-10*x.after);assert(Number.isInteger(x.total))}
let s=performance.now();t(['Athena','Chiron','Pegasus','Winged Sandals','Moly','Helen','Herakles'],['Pomegranate','River Lethe','River Styx','Cerberus']);
console.log(k,'verificações ok; pior mão aleatória',worst.toFixed(0)+'ms; mão mais pesada',(performance.now()-s).toFixed(0)+'ms');
