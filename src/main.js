import './style.css';
import Sanscript from '@indic-transliteration/sanscript';

const categories = ['ఆయుర్వేద చూర్ణాలు', 'జ్యుసెస్ (Juices)', 'జెల్'];
const rows = `అక్కలకర్ర చూర్ణం|50 g|240|0
అడ్డసరం చూర్ణం|100 g|80|0
అతిబలా చూర్ణం|100 g|60|0
అతిమధురం చూర్ణం|100 g|140|0
అత్తిపత్తి చూర్ణం|100 g|100|0
అశ్వగంధచూర్ణం|100 g|160|0
అవిశగింజల చూర్ణం|100 g|60|0
ఆముదంవేరు చూర్ణం|100 g|100|0
ఆకుపత్రి చూర్ణం|100 g|80|0
ఉగ్గుపొడి (కాయంచూర్ణం)|50 g|80|0
ఉత్తరేణి ఆకు చూర్ణం|100 g|70|0
ఉత్తరేణి గింజల చూర్ణం|100 g|100|0
ఉసిరి చూర్ణం|100 g|80|0
కటుకరోహిణి చూర్ణం|50 g|400|0
కమల తొక్క చూర్ణం|100 g|60|0
కరక్కాయ చూర్ణం|100 g|60|0
కరివేపాకు చూర్ణం|100 g|80|0
కలబంద చూర్ణం|100 g|80|0
కలింగ రాష్టం చూర్ణం|100 g|200|0
కస్తూరి పసుపు చూర్ణం|100 g|100|0
కాకరకాయ చూర్ణం|100 g|100|0
కుంకుడు చూర్ణం|100 g|60|0
కొండపిండి చూర్ణం|100 g|80|0
క్యారెట్ చూర్ణం|50 g|70|0
గంధకచ్చూరాల చూర్ణం|100 g|280|0
గలిజేరు చూర్ణం|100 g|100|0
గుంటగలగర చూర్ణం|100 g|80|0
గురువింద గింజల చూర్ణం|100 g|120|0
గులాబీపువ్వు చూర్ణం|50 g|100|0
గోధుమ గడ్డి (Wheat Grass)|100 g|325|0
గోరింటాకు చూర్ణం|100 g|60|0
గ్యాస్ క్యూర్‌ చూర్ణం|50 g|80|0
చంగల్వ కోష్టు చూర్ణం|50 g|120|0
చందనం పొడి|50 g|80|0
చింత గింజల చూర్ణం|100 g|80|0
జఠామాంసి చూర్ణం|50 g|300|0
జమ్మిబెరడు చూర్ణం|100 g|120|0
జాజికాయ చూర్ణం|50 g|160|0
జాపత్రి చూర్ణం|50 g|450|0
జీలకర్ర చూర్ణం|100 g|120|0
తంగేడు పువ్వు చూర్ణం|100 g|100|0
తలస్నానం చూర్ణం|250 g|150|0
తానికాయ చూర్ణం|100 g|60|0
తామర గింజల చూర్ణం|100 g|120|0
తామర పువ్వు చూర్ణం|100 g|120|0
తాలీస పత్రి చూర్ణం|100 g|100|0
తిప్ప సత్తు చూర్ణం|100 g|100|0
తిప్పతీగ చూర్ణం|100 g|60|0
తీర్థం పొడి|50 g|400|0
తుంగగడ్డల చూర్ణం|100 g|60|0
తులసి చూర్ణం|100 g|100|0
తెల్ల ఈశ్వరి వేరు చూర్ణం|100 g|120|0
తెల్ల తెగడ చూర్ణం|100 g|160|0
తెల్ల మిరియాలు చూర్ణం|100 g|300|0
తెల్లమద్ది చూర్ణం / Arjuna|100 g|60|0
త్రికటు చూర్ణం|50 g|140|0
త్రిఫల చూర్ణం|100 g|80|0
దానిమ్మ బెరడు చూర్ణం|100 g|60|0
దాల్చిన చెక్క చూర్ణం|50 g|80|0
దుంప రాష్టంచూర్ణం|100 g|100|0
దూల గొండి చూర్ణం|100 g|140|0
దేవదారు చూర్ణం|100 g|100|0
ధనియాలు చూర్ణం|100 g|60|0
ధవనం చూర్ణం|100 g|100|0
నల్ల తుమ్మ చెక్క చూర్ణం|100 g|80|0
నల్లజీర చూర్ణం|100 g|120|0
నల్లేరు చూర్ణం|100 g|80|0
నాగకేసరముల చూర్ణం|50 g|400|0
నిమ్మతొక్క చూర్ణం|100 g|80|0
నీలి ఆకు చూర్ణం|100 g|120|0
నేరేడు గింజల చూర్ణం|100 g|60|0
నేల ఉసిరి చూర్ణం|100 g|80|0
నేల గుమ్మడి చూర్ణం|100 g|80|0
నేల తంగేడు చూర్ణం|100 g|100|0
నేల తాడి చూర్ణం|100 g|180|0
నేలవేము చూర్ణం|100 g|80|0
పచ్చిపసుపు చూర్ణం|100 g|80|0
పటికబెల్లం చూర్ణం|1 kg|200|0
పనస పొడి|100 g|100|0
పల్లేరు చూర్ణం|100 g|100|0
పొడపత్రి చూర్ణం|100 g|100|0
పింపుల్ క్యూర్ చూర్ణం|100 g|160|0
పిప్పళ్ళ చూర్ణం|50 g|160|0
పుష్కర మూలం|50 g|180|0
ఫిరంగి చెక్క చూర్ణం|100 g|200|0
బలా చూర్ణం|100 g|60|0
బార్లీ పొడి చూర్ణం|100 g|60|0
బావంచాల చూర్ణం|100 g|80|0
బిడాలవణ చూర్ణం|100 g|20|0
బీట్‌రూట్ చూర్ణం|50 g|70|0
బొప్పాయి ఆకు చూర్ణం|100 g|140|0
బోడతరం చూర్ణం|100 g|80|0
బ్రౌన్ హెన్నా|100 g|80|0
బ్లాక్ హెన్నా|1 piece|38|0
మంజిష్ట చూర్ణం|100 g|160|0
మందార ఆకు చూర్ణం|100 g|60|0
మందార పువ్వు చూర్ణం|50 g|80|0
మొగలింగ చెక్క చూర్ణం|100 g|120|0
మధుమేహ నివారణ చూర్ణం (డయావన్ పౌడర్)|100 g|140|0
మరువం చూర్ణం|100 g|100|0
మర్రి ఊడల చూర్ణం|100 g|80|0
మర్రి పళ్ళ చూర్ణం|100 g|100|0
మర్రి బెరడు చూర్ణం|100 g|80|0
మాచికాయ చూర్ణం|50 g|240|0
మానిపసుపు చూర్ణం|100 g|80|0
మామిడి జీడి పొడి|100 g|120|0
మామిడి బెరడు చూర్ణం|100 g|80|0
మారేడు ఆకు చూర్ణం|100 g|80|0
మారేడు గుజ్జు చూర్ణం|100 g|80|0
మిక్సిడ్ హెన్నా|100 g|80|0
మిరియాలు చూర్ణం|50 g|140|0
మునగ ఆకు చూర్ణం|100 g|140|0
మునగ బెరడు చూర్ణం|100 g|180|0
ముల్తానా మట్టి|100 g|60|0
మెంతి చూర్ణం|100 g|60|0
మేడిపండ్ల చూర్ణం|100 g|100|0
రత్నపురుష చూర్ణం|100 g|120|0
లవంగాల చూర్ణం|100 g|300|0
లొద్దుగ చెక్క చూర్ణం|100 g|80|0
వట్టివేళ్ళ చూర్ణం|100 g|140|0
వరుణచెక్క చూర్ణం|100 g|120|0
వస చూర్ణం|100 g|120|0
వాము చూర్ణం|100 g|100|0
వాయువిడంగాల చూర్ణం|50 g|160|0
వావిలాకు చూర్ణం|100 g|80|0
వెంపలి చూర్ణం|100 g|80|0
వేగీశ బెరడు చూర్ణం|100 g|100|0
వేప బెరడు చూర్ణం|100 g|80|0
వేపగింజల చూర్ణం|100 g|100|0
వేపాకు చూర్ణం|100 g|60|0
శంఖపుష్పి చూర్ణం|100 g|120|0
శతావరి చూర్ణం|100 g|180|0
శీకాయ చూర్ణం|100 g|70|0
శీతాఫలం ఆకు చూర్ణం|100 g|100|0
శొంఠి చూర్ణం|50 g|90|0
సరస్వతీ ఆకు చూర్ణం|100 g|100|0
సుగంధవేరు చూర్ణం|100 g|200|0
సునాముఖి చూర్ణం|100 g|60|0
సైంధవ లవణం చూర్ణం|100 g|20|0
హెర్బల్ స్లిమ్ పౌడర్|100 g|200|0
వాము వాటర్|500 ml|120|1
అలోవెరా జెల్|250 g|300|2`;
let products = rows.trim().split('\n').map((line, i) => {
  const [name, weight, price, category] = line.split('|');
  return { id:i+1, name, weight, price:Number(price), category:categories[Number(category)], available:true, stock:null };
});
const money = n => '₹' + new Intl.NumberFormat('en-IN',{maximumFractionDigits:0}).format(n);
try {
 const saved=JSON.parse(localStorage.getItem('ah-products')||'null');
 if(Array.isArray(saved))products=saved;
 else if(saved&&typeof saved==='object')products=products.map(p=>({...p,...(saved[p.id]||{})}));
} catch {}
let activeTab='billing';
const quickQty={};
const saveCatalogue=()=>{
 localStorage.setItem('ah-products',JSON.stringify(products));
 cart.forEach(item=>{const current=products.find(p=>p.id===item.id);if(current){item.price=current.price;item.weight=current.weight;item.available=current.available;item.stock=current.stock}});
 save();
};

// Search-only Telugu phonetic normalization: spoken aspirated/non-aspirated
// and common dental/retroflex variants share a comparison form. Display names stay unchanged.
const norm = s => s.toLocaleLowerCase('te-IN').normalize('NFC')
 .replace(/[ఖ]/g,'క').replace(/[ఘ]/g,'గ').replace(/[ఛ]/g,'చ').replace(/[ఝ]/g,'జ')
 .replace(/[ఠ]/g,'ట').replace(/[ఢ]/g,'డ').replace(/[థ]/g,'త').replace(/[ధ]/g,'ద')
 .replace(/[ఫ]/g,'ప').replace(/[భ]/g,'బ')
 .replace(/[ట]/g,'త').replace(/[డ]/g,'ద').replace(/[ణ]/g,'న')
 .replace(/[శష]/g,'స').replace(/[ఱ]/g,'ర')
 .replace(/[\s\p{P}\p{S}]/gu,'');
const aliases = {'అశ్వగంధచూర్ణం':['అశ్వగంధ చూర్ణం','అశ్వగంధ పొడి','అశ్వగంధం'],'ఉత్తరేణి ఆకు చూర్ణం':['ఉత్తరేణి చూర్ణం','ఉత్తరేణి ఆకు పొడి'],'ఉసిరి చూర్ణం':['ఉసిరి పొడి','ఆమ్లా పొడి'],'త్రిఫల చూర్ణం':['త్రిఫల పొడి'],'తులసి చూర్ణం':['తులసి పొడి'],'వాము చూర్ణం':['వాము పొడి'],'శతావరి చూర్ణం':['శతావరి పొడి'],'శొంఠి చూర్ణం':['సొంటి చూర్ణం','సుంఠి చూర్ణం','సుంతి చూర్ణం','శొంటి చూర్ణం','సొంఠి చూర్ణం']};
// Roman spellings commonly used by shop customers. These aliases resolve to the
// exact Telugu catalogue names; the catalogue itself is never rewritten.
const romanAliases = {
 'అశ్వగంధచూర్ణం':['ashwagandha churnam','ashwagandha choornam','ashwagandha powder','ashwagandha'],
 'ఉత్తరేణి ఆకు చూర్ణం':['uttareni aaku churnam','uttareni aku churnam','uttareni churnam'],
 'ఉసిరి చూర్ణం':['usiri churnam','usiri powder','amla powder','amla churnam'],
 'తులసి చూర్ణం':['tulasi churnam','tulsi churnam','tulasi powder','tulsi powder'],
 'వాము చూర్ణం':['vamu churnam','vaamu churnam','ajwain powder','vamu powder'],
 'శతావరి చూర్ణం':['shatavari churnam','shatavari powder'],
 'శొంఠి చూర్ణం':['shonti churnam','sonthi churnam','sunthi churnam','sonti churnam','sunthi powder','dry ginger powder'],
 'త్రిఫల చూర్ణం':['triphala churnam','triphal churnam','triphala powder'],
 'వాము వాటర్':['vamu water','vaamu water','ajwain water'],
 'అలోవెరా జెల్':['aloe vera gel','aloevera gel']
};
const romanNorm = s => String(s).toLowerCase().normalize('NFKD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const toTelugu = text => {
 const value=String(text||'').trim();
 if(!value || !/[a-z]/i.test(value)) return value;
 const key=romanNorm(value);
 for(const [name,list] of Object.entries(romanAliases)){
  if(list.some(alias=>romanNorm(alias)===key)) return name;
 }
 try { return Sanscript.t(value,'itrans','telugu'); }
 catch { return value; }
};
function editDistance(a,b){
 if(Math.abs(a.length-b.length)>2)return Math.max(a.length,b.length);
 const row=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){
  let prev=row[0];row[0]=i;
  for(let j=1;j<=b.length;j++){
   const old=row[j];
   row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));
   prev=old;
  }
 }
 return row[b.length];
}
function romanProductKey(name){
 try{return romanNorm(Sanscript.t(name,'telugu','itrans'))}catch{return ''}
}
function matchScore(n,rn,entry){
 const k=entry.key;
 if(!n&&!rn)return 0;
 if(k===n)return 110;
 if(k.startsWith(n)&&n.length>=2)return 96;
 if(k.includes(n)&&n.length>=3)return 88;
 if(n.includes(k)&&k.length>=3)return 78;
 for(const a of entry.teluguAliases){if(a===n)return 105;if(a.startsWith(n)&&n.length>=3)return 94;if(a.includes(n)&&n.length>=4)return 86}
 for(const a of entry.romanAliases){if(a===rn)return 110;if(a.startsWith(rn)&&rn.length>=3)return 96;if(a.includes(rn)&&rn.length>=4)return 88}
 if(entry.romanKey&&rn.length>=4){
  if(entry.romanKey===rn)return 108;
  if(entry.romanKey.startsWith(rn))return 93;
  if(rn.startsWith(entry.romanKey)&&entry.romanKey.length>=4)return 84;
 }
 if(rn.length>=5){
  const romanCandidates=entry.romanKey?[...entry.romanAliases,entry.romanKey]:entry.romanAliases;
  for(const a of romanCandidates){
   if(Math.abs(a.length-rn.length)>2)continue;
   const d=editDistance(rn,a),score=1-d/Math.max(rn.length,a.length);
   if(score>=.72)return Math.max(72,score*92);
  }
 }
 if(n.length>=5&&Math.abs(k.length-n.length)<=2){
  const d=editDistance(n,k),score=1-d/Math.max(n.length,k.length);
  if(score>=.72)return score*86;
 }
 return 0;
}
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cart=[]; try{cart=JSON.parse(localStorage.getItem('ah-cart')||'[]')}catch{}
let query='',notice='',pendingQty=1,recognition=null,isListening=false,micStream=null,requestedWeightLabel='';
const app=document.querySelector('#app');
const total=()=>cart.reduce((s,p)=>s+p.price*p.qty,0);
const save=()=>localStorage.setItem('ah-cart',JSON.stringify(cart));
let productSearchIndex=[];
const exactRomanLookup=new Map();
function rebuildSearchIndex(){
 productSearchIndex=products.map(p=>({
  p,key:norm(p.name),romanKey:romanProductKey(p.name),
  teluguAliases:(aliases[p.name]||[]).map(norm),
  romanAliases:(romanAliases[p.name]||[]).map(romanNorm)
 }));
 exactRomanLookup.clear();
 for(const entry of productSearchIndex)for(const alias of entry.romanAliases)exactRomanLookup.set(alias,entry.p);
}
rebuildSearchIndex();
function search(q){
 const raw=String(q||'').trim(),n=norm(raw),rn=romanNorm(raw);
 if(Math.max(n.length,rn.length)<2)return[];
 const exact=exactRomanLookup.get(rn);
 if(exact)return exact.available===false?[]:[exact];
 const ranked=[];
 for(const entry of productSearchIndex){
  if(entry.p.available===false)continue;
  const score=matchScore(n,rn,entry);
  if(score>=68)ranked.push({p:entry.p,score});
 }
 ranked.sort((a,b)=>b.score-a.score);
 return ranked.slice(0,6).map(x=>x.p);
}
function updateSearchResults(){
 const host=document.querySelector('#searchResults');if(!host)return;
 const found=search(query);
 host.innerHTML=query?'<div class="results-head">సరిపోలిన ఉత్పత్తులు <span>'+found.length+'</span></div><div class="results">'+(found.map(p=>'<div class="product-result"><span><strong>'+esc(p.name)+'</strong><small>'+esc(p.weight)+' · '+esc(p.category)+'</small></span><b>'+money(p.price)+'</b><div class="quick-qty"><button data-qminus="'+p.id+'" aria-label="Decrease quick quantity">−</button><span>'+Math.max(1,quickQty[p.id]||pendingQty)+'</span><button data-qplus="'+p.id+'" aria-label="Increase quick quantity">+</button></div><button class="result-add" data-add="'+p.id+'">＋ Add</button></div>').join('')||'<p class="empty">Product దొరకలేదు. వేరే spellingతో ప్రయత్నించండి.</p>')+'</div>':'<div class="quick-note">మొత్తం '+products.length+' ఉత్పత్తులు catalogueలో ఉన్నాయి</div>';
}
function add(p,qty=1){if(!p||p.available===false)return;const old=cart.find(x=>x.id===p.id);if(old)old.qty+=qty;else cart.push({...p,qty});save();query='';pendingQty=1;requestedWeightLabel='';notice=p.name+' బిల్లులో చేర్చబడింది';render()}
function changeQty(id,n){const p=cart.find(x=>x.id===id);if(!p)return;const next=Number(n);if(!Number.isFinite(next)||next<=0)cart=cart.filter(x=>x.id!==id);else p.qty=Math.min(999,Math.floor(next));save();render()}
function packGrams(weight){const m=String(weight||'').match(/([0-9.]+)\s*(kg|kgs|g|gm|gms|gram|grams)/i);if(!m)return null;return Number(m[1])*(/^kg/i.test(m[2])?1000:1)}
function weightSummary(p){const g=packGrams(p.weight);if(!g)return p.qty+' × '+p.weight;const total=g*p.qty;return total%1000===0?(total/1000)+' kg total':total+' g total'}
function requestedGrams(text){const s=text.toLowerCase().replace(/,/g,' ');let m=s.match(/(\d+(?:\.\d+)?)\s*(kg|kgs|kilogram|kilograms|కిలోలు?|కేజీలు?)/i);if(m)return Number(m[1])*1000;m=s.match(/(\d+(?:\.\d+)?)\s*(g|gm|gms|gram|grams|గ్రాములు?)/i);if(m)return Number(m[1]);const words={'one':1,'ఒక':1,'ఒకటి':1,'రెండు':2,'మూడు':3,'నాలుగు':4,'ఐదు':5,'ఆరు':6,'ఏడు':7,'ఎనిమిది':8,'తొమ్మిది':9,'పది':10,'oka':1,'rendu':2,'moodu':3,'naalugu':4,'aidu':5,'aaru':6,'edu':7,'enimidi':8,'tommidi':9,'padi':10};for(const [w,n] of Object.entries(words)){const re=new RegExp('(?:^|\\s)'+w+'\\s*(?:kg|kgs|kilograms?|కిలోలు?|కేజీలు?)','i');if(re.test(s))return n*1000;const rg=new RegExp('(?:^|\\s)'+w+'\\s*(?:g|gm|gms|grams?|గ్రాములు?)','i');if(rg.test(s))return n;}return null}
function parseSpoken(text){const weight=requestedGrams(text);const countMatch=text.match(/\d+/);const numberWords={'ఒకటి':1,'ఒక':1,'రెండు':2,'మూడు':3,'నాలుగు':4,'ఐదు':5,'ఆరు':6,'ఏడు':7,'ఎనిమిది':8,'తొమ్మిది':9,'పది':10,'one':1,'two':2,'three':3,'four':4,'five':5,'six':6,'seven':7,'eight':8,'nine':9,'ten':10,'oka':1,'okati':1,'rendu':2,'moodu':3,'naalugu':4,'aidu':5,'aaru':6,'edu':7,'enimidi':8,'tommidi':9,'padi':10};let count=countMatch?Number(countMatch[0]):1;for(const [w,n] of Object.entries(numberWords)){if(new RegExp('(?:^|\\s)'+w+'(?:$|\\s)','i').test(text)){count=n;break}}let clean=text.replace(/\b\d+(?:\.\d+)?\s*(?:kg|kgs|kilograms?|g|gm|gms|grams?)\b/ig,' ').replace(/\d+/g,' ').replace(/\b(?:kg|kgs|kilograms?|g|gm|gms|grams?)\b/ig,' ').replace(/కిలోలు?|కేజీలు?|గ్రాములు?/g,' ').replace(/ఒకటి|ఒక|రెండు|మూడు|నాలుగు|ఐదు|ఆరు|ఏడు|ఎనిమిది|తొమ్మిది|పది|one|two|three|four|five|six|seven|eight|nine|ten/gi,' ').replace(/\s+/g,' ').trim();if(weight){const best=search(clean)[0]||products.find(p=>norm(p.name)===norm(toTelugu(clean)));if(best){const unit=packGrams(best.weight);if(unit)count=Math.max(1,Math.ceil(weight/unit));requestedWeightLabel=weight>=1000?(weight/1000)+' kg':weight+' g';}}pendingQty=Math.max(1,count);return clean}
async function startVoice(){
 if(isListening){stopVoice();return}
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){notice='ఈ browser speech recognition support చేయడం లేదు. Androidలో Chrome లేదా Google voice typing ప్రయత్నించండి.';render();return}
 if(!navigator.mediaDevices?.getUserMedia){notice='ఈ browser microphone permission API support చేయడం లేదు. Chromeలో site microphone permission తనిఖీ చేయండి.';render();return}
 try{micStream=await navigator.mediaDevices.getUserMedia({audio:true});micStream.getTracks().forEach(t=>t.stop());micStream=null}catch(e){notice=e.name==='NotAllowedError'?'Microphone permission blocked ఉంది. Browser site settingsలో Microphone → Allow చేయండి.':e.name==='NotFoundError'?'Phoneలో microphone దొరకలేదు.':'Microphone access కాలేదు: '+e.name;render();return}
 recognition=new SR();recognition.lang='te-IN';recognition.continuous=true;recognition.interimResults=true;recognition.maxAlternatives=3;isListening=true;notice='వింటున్నాను… పూర్తయ్యాక Stop నొక్కండి.';render();
 recognition.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const result=e.results[i];if(!result.isFinal)continue;const spoken=(result[0]?.transcript||'').trim();const clean=parseSpoken(spoken);if(norm(clean).length<3)continue;query=clean;notice='విన్నది: “'+spoken+'” · '+pendingQty+' pack(s) — సరైన productను చూసి ＋ Add నొక్కండి';render();break}}
 recognition.onerror=e=>{const messages={'not-allowed':'Microphone permission blocked. Chrome Site settings → Microphone → Allow చేయండి.','service-not-allowed':'ఈ browser speech serviceను అనుమతించడం లేదు. Chrome/Google appలో ప్రయత్నించండి.','no-speech':'శబ్దం వినిపించలేదు. Phone microphone permission మరియు internet connection తనిఖీ చేయండి.','audio-capture':'Microphone అందుబాటులో లేదు. ఇంకో app microphone వాడుతుందేమో చూడండి.','network':'Speech recognitionకు internet connection అవసరం కావచ్చు. Network తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.','language-not-supported':'ఈ browserలో Telugu speech recognition అందుబాటులో లేదు.'};notice=messages[e.error]||('Voice error: '+e.error);if(['not-allowed','service-not-allowed','audio-capture','language-not-supported'].includes(e.error))stopVoice(false);render()};
 recognition.onend=()=>{if(isListening){try{recognition.start()}catch(e){setTimeout(()=>{if(isListening)try{recognition.start()}catch(_){}},500)}}else{render()}};
 try{recognition.start()}catch(e){isListening=false;notice='Microphone ప్రారంభం కాలేదు. మళ్లీ ప్రయత్నించండి.';render()}
}
function stopVoice(update=true){isListening=false;if(recognition){recognition.onend=null;try{recognition.stop()}catch(e){}}if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null}if(update){notice='Voice ఆపబడింది. Product match చేసి బిల్లులో చేర్చండి.';render()}}
function printBill(){
 if(!cart.length)return;
 const customer=document.querySelector('#customer')?.value.trim()||'';
 const lines=cart.map((p,i)=>'<article class="line"><div class="line-top"><span class="index">'+(i+1)+'.</span><strong>'+esc(p.name)+'</strong></div><div class="line-bottom"><span>'+p.qty+' × '+money(p.price)+' / '+esc(p.weight)+'</span><b>'+money(p.qty*p.price)+'</b></div></article>').join('');
 const w=window.open('','_blank','width=420,height=720');if(!w){alert('Receipt తెరవడానికి pop-up permission ఇవ్వండి');return}
 w.document.write('<!doctype html><html lang="te"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AH Receipt</title><style>*{box-sizing:border-box}@page{size:80mm auto;margin:2mm}html,body{margin:0;padding:0;width:100%;max-width:100%;overflow-wrap:anywhere}body{font-family:Arial,"Noto Sans Telugu",sans-serif;font-size:11px;color:#111;padding:2mm;width:100%}h2{text-align:center;font-size:17px;margin:2px 0 5px}p{text-align:center;font-size:10px;line-height:1.5;margin:4px 0 10px}.line{padding:6px 0;border-bottom:1px dotted #999;break-inside:avoid}.line-top{display:flex;align-items:flex-start;gap:4px}.line-top strong{font-size:11px;line-height:1.45;min-width:0;overflow-wrap:anywhere}.index{flex:0 0 14px}.line-bottom{display:flex;justify-content:space-between;align-items:flex-start;gap:6px;margin:3px 0 0 18px;font-size:10px}.line-bottom span{min-width:0;overflow-wrap:anywhere}.line-bottom b{white-space:nowrap;text-align:right;flex:0 0 auto;font-size:11px}.total{display:flex;justify-content:space-between;gap:8px;font-weight:bold;font-size:16px;margin:12px 0;padding-top:8px;border-top:1px solid #222}.total span:last-child{white-space:nowrap}.thanks{text-align:center;margin-top:12px;font-size:11px}@media print{body{width:auto;max-width:none}}</style><h2>అంజనేయ హెర్బల్స్</h2><p>బిల్ రసీదు<br>'+new Date().toLocaleString('te-IN')+(customer?'<br>Customer: '+esc(customer):'')+'</p>'+lines+'<div class="total"><span>మొత్తం</span><span>'+money(total())+'</span></div><div class="thanks">ధన్యవాదాలు! మళ్లీ రండి 🙏</div><script>window.onload=()=>window.print()<\\/script></html>');
 w.document.close();
}
function render(){
 const found=search(query),count=cart.reduce((s,p)=>s+p.qty,0);
 const header='<header class="topbar"><div class="brandmark">AH</div><div><div class="brand">అంజనేయ హెర్బల్స్</div><div class="subtitle">SMART BILLING · తెలుగు వాయిస్</div></div><span class="live">● READY</span></header>';
 const nav='<nav class="main-nav"><button data-tab="billing" class="'+(activeTab==='billing'?'active':'')+'">▣ Billing</button><button data-tab="products" class="'+(activeTab==='products'?'active':'')+'">▤ Products & Stock</button></nav>';
 if(activeTab==='products'){
  app.innerHTML=header+nav+'<main><section class="welcome"><div><p class="eyebrow">CATALOGUE MANAGEMENT</p><h1>ఉత్పత్తుల వివరాలు</h1><p>ధరలు, ప్యాక్ బరువు, స్టాక్ మరియు availability మార్చండి.</p></div><div class="welcome-icon">✎</div></section><section class="bill-panel"><div class="section-head"><div><p class="eyebrow">PRODUCT DATA</p><h2>'+products.length+' Products</h2></div><span class="item-count">ఈ deviceలో save అవుతుంది</span></div><input id="adminFilter" class="customer-input" placeholder="ఉత్పత్తి పేరు వెతకండి..."><div class="admin-list" id="adminList">'+products.map(p=>'<article class="admin-product" data-admin-row="'+p.id+'"><div class="admin-product-head"><strong>'+esc(p.name)+'</strong><span class="admin-id">#'+p.id+'</span></div><div class="admin-fields"><label>ధర (₹)<input type="number" min="0" step="1" data-price="'+p.id+'" value="'+p.price+'"></label><label>ప్యాక్ / బరువు<input type="text" data-weight="'+p.id+'" value="'+esc(p.weight)+'"></label><label>స్టాక్ (packs)<input type="number" min="0" step="1" data-stock="'+p.id+'" value="'+(p.stock??'')+'" placeholder="తెలియదు"></label></div><div class="admin-actions"><label class="availability"><input type="checkbox" data-available="'+p.id+'" '+(p.available!==false?'checked':'')+'> అమ్మకానికి అందుబాటులో ఉంది</label><button class="save-product" data-save-product="'+p.id+'">Save changes</button></div></article>').join('')+'</div><div class="admin-add"><h3>కొత్త ఉత్పత్తి చేర్చండి</h3><div class="admin-fields"><label>పేరు<input id="newName" placeholder="ఉత్పత్తి పేరు"></label><label>ధర (₹)<input id="newPrice" type="number" min="0" placeholder="0"></label><label>బరువు<input id="newWeight" placeholder="100 g"></label></div><button class="save-product" id="addProduct">＋ Add product</button></div><p class="admin-note">గమనిక: ఈ వెర్షన్‌లో మార్పులు ఈ browser/deviceలో మాత్రమే నిల్వ ఉంటాయి. ఇతర phonesలో కూడా ఒకేసారి కనిపించాలంటే secure shared database మరియు admin login అవసరం.</p></section><footer>AH SMART BILLING · CATALOGUE SETTINGS</footer></main>';
  document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{activeTab=b.dataset.tab;render()}));
  const filter=document.querySelector('#adminFilter');
  filter.addEventListener('input',()=>{const q=norm(filter.value);document.querySelectorAll('[data-admin-row]').forEach(row=>row.hidden=!norm(row.querySelector('.admin-product-head strong').textContent).includes(q))});
  document.querySelectorAll('[data-save-product]').forEach(b=>b.addEventListener('click',()=>{
   const id=Number(b.dataset.saveProduct),p=products.find(x=>x.id===id);if(!p)return;
   const price=Number(document.querySelector('[data-price="'+id+'"]').value),weight=document.querySelector('[data-weight="'+id+'"]').value.trim(),stockRaw=document.querySelector('[data-stock="'+id+'"]').value;
   if(!Number.isFinite(price)||price<0||!weight){alert('ధర మరియు బరువు సరిగ్గా నమోదు చేయండి.');return}
   p.price=price;p.weight=weight;p.stock=stockRaw===''?null:Math.max(0,Number(stockRaw));if(p.stock!==null&&!Number.isFinite(p.stock)){alert('స్టాక్ సంఖ్య సరిగ్గా నమోదు చేయండి.');return}p.available=document.querySelector('[data-available="'+id+'"]').checked;
   saveCatalogue();rebuildSearchIndex();notice='Product వివరాలు save అయ్యాయి';b.textContent='✓ Saved';setTimeout(()=>{if(b.isConnected)b.textContent='Save changes'},1200);
  }));
  document.querySelector('#addProduct').addEventListener('click',()=>{
   const name=document.querySelector('#newName').value.trim(),price=Number(document.querySelector('#newPrice').value),weight=document.querySelector('#newWeight').value.trim();
   if(!name||document.querySelector('#newPrice').value.trim()===''||!Number.isFinite(price)||price<0||!weight){alert('పేరు, సరైన ధర మరియు బరువు నమోదు చేయండి.');return}
   const id=Math.max(0,...products.map(p=>p.id))+1;products.push({id,name,price,weight,category:'ఇతర ఉత్పత్తులు',available:true,stock:null});saveCatalogue();rebuildSearchIndex();render();
  });
  return;
 }
 app.innerHTML=header+nav+[

 '<main><section class="welcome"><div><p class="eyebrow">SHOP BILLING</p><h1>కొత్త బిల్ ప్రారంభించండి</h1><p>Product పేరు వెతకండి లేదా తెలుగులో మాట్లాడండి.</p></div><div class="welcome-icon">✳</div></section>',
 '<section class="search-panel"><label class="field-label" for="search">PRODUCT SEARCH</label><div class="search-row"><span class="search-icon">⌕</span><input id="search" value="'+esc(query)+'" placeholder="ఉదా: అశ్వగంధ చూర్ణం" autocomplete="off"><button class="clear-search" id="clearSearch" aria-label="Clear search" '+(query?'':'hidden')+'>×</button><button class="voice-btn '+(isListening?"listening":"")+'" id="voice">'+(isListening?"■ Stop":"🎙 మాట్లాడండి")+'</button></div>',
 '<div class="hint">తెలుగు లేదా Englishలో టైప్ చేయండి. ఉదా: ashwagandha churnam · Voice: “అశ్వగంధ చూర్ణం రెండు”</div>',
 notice?'<div class="voice-message">'+esc(notice)+'</div>':'',
 '<div id="searchResults"></div>',
 '</section><section class="bill-panel"><div class="section-head"><div><p class="eyebrow">CURRENT BILL</p><h2>బిల్ వివరాలు</h2></div><span class="item-count">'+count+' packs</span></div><input id="customer" class="customer-input" placeholder="Customer పేరు (ఐచ్ఛికం)">',
 cart.length?'<div class="cart-list">'+cart.map(p=>'<div class="cart-item"><div class="item-info"><strong>'+esc(p.name)+'</strong><small>'+esc(p.weight)+' pack · '+money(p.price)+' / pack · '+weightSummary(p)+'</small></div><div class="qty-control"><button data-dec="'+p.id+'" aria-label="Decrease quantity">−</button><input data-qty="'+p.id+'" value="'+p.qty+'" inputmode="numeric" aria-label="Package quantity"><button data-inc="'+p.id+'" aria-label="Increase quantity">+</button></div><div class="line-total">'+money(p.qty*p.price)+'</div><button class="remove" data-remove="'+p.id+'" aria-label="Remove product">×</button></div>').join('')+'</div>':'<div class="empty-cart"><div>🧾</div><strong>ఇంకా products చేర్చలేదు</strong><span>పై search ద్వారా products బిల్లులో చేర్చండి</span></div>',
 '<div class="bill-total"><span>బిల్ మొత్తం</span><strong>'+money(total())+'</strong></div><div class="actions"><button class="clear-btn" id="clear">Clear</button><button class="print-btn" id="print">▣ బిల్ ప్రింట్ చేయండి</button></div><p class="print-hint">Print నొక్కినప్పుడు phone యొక్క print dialog తెరుచుకుంటుంది.</p></section><footer>AH SMART BILLING · Product rates Excel catalogue ఆధారంగా</footer></main>'
 ].join('');
 document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{activeTab=b.dataset.tab;render()}));
 const searchInput=document.querySelector('#search');
 let composing=false,searchTimer=null,lastScheduledValue='';
 const SEARCH_IDLE_MS=260;
 const scheduleSearch=(value=searchInput.value,immediate=false)=>{
   query=value;
   clearTimeout(searchTimer);
   lastScheduledValue=value;
   if(immediate){updateSearchResults();return}
   searchTimer=setTimeout(()=>{
     if(!composing && searchInput.isConnected && searchInput.value===lastScheduledValue){
       query=searchInput.value;
       updateSearchResults();
     }
   },SEARCH_IDLE_MS);
 };
 searchInput.setAttribute('lang','te');
 searchInput.setAttribute('autocapitalize','off');
 searchInput.setAttribute('spellcheck','false');
 searchInput.setAttribute('autocomplete','off');
 searchInput.addEventListener('compositionstart',()=>{composing=true;clearTimeout(searchTimer)});
 searchInput.addEventListener('compositionend',()=>{
   composing=false;
   scheduleSearch(searchInput.value);
 });
 searchInput.addEventListener('input',e=>{
   if(composing||e.isComposing)return;
   scheduleSearch(e.target.value);
 });
 // Enter only forces the pending search; it is never required for live search.
 searchInput.addEventListener('keydown',e=>{
   if(e.key==='Enter'){e.preventDefault();clearTimeout(searchTimer);query=searchInput.value;updateSearchResults()}
 });

 const resultHost=document.querySelector('#searchResults');
 resultHost.addEventListener('click',e=>{
  const minus=e.target.closest('[data-qminus]'),plus=e.target.closest('[data-qplus]'),button=e.target.closest('[data-add]');
  if(minus){const id=Number(minus.dataset.qminus);quickQty[id]=Math.max(1,(quickQty[id]||pendingQty)-1);updateSearchResults();return}
  if(plus){const id=Number(plus.dataset.qplus);quickQty[id]=Math.min(999,(quickQty[id]||pendingQty)+1);updateSearchResults();return}
  if(button){const id=Number(button.dataset.add),p=products.find(x=>x.id===id);add(p,Math.max(1,quickQty[id]||pendingQty));delete quickQty[id]}
 });
 updateSearchResults();
 document.querySelector('#voice').addEventListener('click',startVoice);
 document.querySelector('#clearSearch').addEventListener('click',()=>{query='';notice='';pendingQty=1;requestedWeightLabel='';searchInput.value='';updateSearchResults();searchInput.focus()});

 document.querySelectorAll('[data-inc]').forEach(b=>b.addEventListener('click',()=>{const p=cart.find(x=>x.id===Number(b.dataset.inc));changeQty(p.id,p.qty+1)}));
 document.querySelectorAll('[data-dec]').forEach(b=>b.addEventListener('click',()=>{const p=cart.find(x=>x.id===Number(b.dataset.dec));changeQty(p.id,p.qty-1)}));
 document.querySelectorAll('[data-qty]').forEach(b=>b.addEventListener('change',()=>changeQty(Number(b.dataset.qty),b.value)));
 document.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{cart=cart.filter(p=>p.id!==Number(b.dataset.remove));save();render()}));
 document.querySelector('#clear').addEventListener('click',()=>{if(cart.length&&confirm('ఈ బిల్‌లోని అన్ని products తొలగించాలా?')){cart=[];save();render()}});
 document.querySelector('#print').addEventListener('click',printBill);
}
render();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
