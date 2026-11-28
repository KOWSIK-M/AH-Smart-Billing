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
const products = rows.trim().split('\n').map((line, i) => {
  const [name, weight, price, category] = line.split('|');
  return { id:i+1, name, weight, price:Number(price), category:categories[Number(category)] };
});
const money = n => '₹' + new Intl.NumberFormat('en-IN',{maximumFractionDigits:0}).format(n);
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
 try { return Sanscript.t(value,'itrans_dravidian','telugu'); }
 catch { return value; }
};
const romanProductKey = name => {
 try { return romanNorm(Sanscript.t(name,'telugu','itrans_dravidian')); }
 catch { return ''; }
};
function editDistance(a,b){const row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let prev=row[0];row[0]=i;for(let j=1;j<=b.length;j++){const old=row[j];row[j]=Math.min(row[j]+1,row[j-1]+1,prev+(a[i-1]===b[j-1]?0:1));prev=old}}return row[b.length]}
function matchScore(q,p){const n=norm(q),k=norm(p.name);if(!n)return 0;if(k===n)return 100;if(k.includes(n)||n.includes(k))return 82;const alias=(aliases[p.name]||[]).map(norm);if(alias.some(a=>a===n||a.includes(n)||n.includes(a)))return 98;const qt=n.match(/[\p{L}\p{N}]+/gu)||[],pt=(p.name.match(/[\p{L}\p{N}]+/gu)||[]).map(norm);const overlap=qt.filter(t=>pt.some(x=>x.includes(t)||t.includes(x))).length/Math.max(1,qt.length);const dist=editDistance(n,k),similarity=1-dist/Math.max(n.length,k.length);return Math.max(overlap*72,similarity>=.48?similarity*78:0)}
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cart=[]; try{cart=JSON.parse(localStorage.getItem('ah-cart')||'[]')}catch{}
let query='',notice='',pendingQty=1,recognition=null,isListening=false,micStream=null,requestedWeightLabel='';
const app=document.querySelector('#app');
const total=()=>cart.reduce((s,p)=>s+p.price*p.qty,0);
const save=()=>localStorage.setItem('ah-cart',JSON.stringify(cart));
const productSearchIndex=products.map(p=>({p,key:norm(p.name),roman:romanProductKey(p.name)}));
function search(q){
 const n=norm(q),rn=romanNorm(q);
 if(Math.max(n.length,rn.length)<2)return[];
 return productSearchIndex.map(entry=>({p:entry.p,score:matchScore(q,entry.p,entry)}))
  .filter(x=>x.score>=38).sort((a,b)=>b.score-a.score).slice(0,6).map(x=>x.p);
}
function updateSearchResults(){
 const host=document.querySelector('#searchResults');if(!host)return;
 const found=search(query);
 host.innerHTML=query?'<div class="results-head">సరిపోలిన ఉత్పత్తులు <span>'+found.length+'</span></div><div class="results">'+(found.map(p=>'<div class="product-result"><span><strong>'+esc(p.name)+'</strong><small>'+esc(p.weight)+' · '+esc(p.category)+'</small></span><b>'+money(p.price)+'</b><button class="result-add" data-add="'+p.id+'">＋ Add</button></div>').join('')||'<p class="empty">Product దొరకలేదు. వేరే spellingతో ప్రయత్నించండి.</p>')+'</div>':'<div class="quick-note">మొత్తం '+products.length+' ఉత్పత్తులు catalogueలో ఉన్నాయి</div>';
}
function add(p,qty=1){const old=cart.find(x=>x.id===p.id);if(old)old.qty+=qty;else cart.push({...p,qty});save();query='';pendingQty=1;requestedWeightLabel='';notice=p.name+' బిల్లులో చేర్చబడింది';render()}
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
 const lines=cart.map((p,i)=>'<tr><td>'+(i+1)+'</td><td>'+esc(p.name)+'<small>'+esc(p.weight)+'</small></td><td>'+p.qty+'</td><td>'+money(p.price)+'</td><td>'+money(p.qty*p.price)+'</td></tr>').join('');
 const w=window.open('','_blank','width=420,height=720');if(!w){alert('Receipt తెరవడానికి pop-up permission ఇవ్వండి');return}
 w.document.write('<!doctype html><html lang="te"><meta charset="utf-8"><title>AH Receipt</title><style>@page{size:80mm auto;margin:5mm}body{font-family:Arial,sans-serif;width:100%;font-size:12px}h2{text-align:center}p{text-align:center;font-size:11px}table{width:100%;border-collapse:collapse;font-size:10px}td,th{padding:5px 2px;border-bottom:1px dotted #aaa;text-align:left}td:nth-child(n+3),th:nth-child(n+3){text-align:right}small{display:block}.total{text-align:right;font-weight:bold;font-size:17px;margin:12px 0}.thanks{text-align:center;margin-top:15px}</style><h2>అంజనేయ హెర్బల్స్</h2><p>బిల్ రసీదు<br>'+new Date().toLocaleString('te-IN')+(customer?'<br>Customer: '+esc(customer):'')+'</p><table><thead><tr><th>#</th><th>Product</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>'+lines+'</tbody></table><div class="total">మొత్తం: '+money(total())+'</div><div class="thanks">ధన్యవాదాలు! మళ్లీ రండి 🙏</div><script>window.onload=()=>window.print()<\/script></html>');
 w.document.close();
}
function render(){
 const found=search(query),count=cart.reduce((s,p)=>s+p.qty,0);
 app.innerHTML=[
 '<header class="topbar"><div class="brandmark">AH</div><div><div class="brand">అంజనేయ హెర్బల్స్</div><div class="subtitle">SMART BILLING · తెలుగు వాయిస్</div></div><span class="live">● READY</span></header>',
 '<main><section class="welcome"><div><p class="eyebrow">SHOP BILLING</p><h1>కొత్త బిల్ ప్రారంభించండి</h1><p>Product పేరు వెతకండి లేదా తెలుగులో మాట్లాడండి.</p></div><div class="welcome-icon">✳</div></section>',
 '<section class="search-panel"><label class="field-label" for="search">PRODUCT SEARCH</label><div class="search-row"><span class="search-icon">⌕</span><input id="search" value="'+esc(query)+'" placeholder="ఉదా: అశ్వగంధ చూర్ణం" autocomplete="off"><button class="clear-search" id="clearSearch" aria-label="Clear search" '+(query?'':'hidden')+'>×</button><button class="voice-btn '+(isListening?"listening":"")+'" id="voice">'+(isListening?"■ Stop":"🎙 మాట్లాడండి")+'</button></div>',
 '<div class="hint">తెలుగు లేదా Englishలో టైప్ చేయండి. ఉదా: ashwagandha churnam · Voice: “అశ్వగంధ చూర్ణం రెండు”</div>',
 notice?'<div class="voice-message">'+esc(notice)+'</div>':'',
 '<div id="searchResults"></div>',
 '</section><section class="bill-panel"><div class="section-head"><div><p class="eyebrow">CURRENT BILL</p><h2>బిల్ వివరాలు</h2></div><span class="item-count">'+count+' packs</span></div><input id="customer" class="customer-input" placeholder="Customer పేరు (ఐచ్ఛికం)">',
 cart.length?'<div class="cart-list">'+cart.map(p=>'<div class="cart-item"><div class="item-info"><strong>'+esc(p.name)+'</strong><small>'+esc(p.weight)+' pack · '+money(p.price)+' / pack · '+weightSummary(p)+'</small></div><div class="qty-control"><button data-dec="'+p.id+'" aria-label="Decrease quantity">−</button><input data-qty="'+p.id+'" value="'+p.qty+'" inputmode="numeric" aria-label="Package quantity"><button data-inc="'+p.id+'" aria-label="Increase quantity">+</button></div><div class="line-total">'+money(p.qty*p.price)+'</div><button class="remove" data-remove="'+p.id+'" aria-label="Remove product">×</button></div>').join('')+'</div>':'<div class="empty-cart"><div>🧾</div><strong>ఇంకా products చేర్చలేదు</strong><span>పై search ద్వారా products బిల్లులో చేర్చండి</span></div>',
 '<div class="bill-total"><span>బిల్ మొత్తం</span><strong>'+money(total())+'</strong></div><div class="actions"><button class="clear-btn" id="clear">Clear</button><button class="print-btn" id="print">▣ బిల్ ప్రింట్ చేయండి</button></div><p class="print-hint">Print నొక్కినప్పుడు phone యొక్క print dialog తెరుచుకుంటుంది.</p></section><footer>AH SMART BILLING · Product rates Excel catalogue ఆధారంగా</footer></main>'
 ].join('');
 const searchInput=document.querySelector('#search');
 let composing=false,searchTimer=null;
 const refreshSearch=()=>{query=searchInput.value;clearTimeout(searchTimer);searchTimer=setTimeout(updateSearchResults,180);};
 searchInput.setAttribute('lang','te');
 searchInput.setAttribute('autocapitalize','off');
 searchInput.setAttribute('spellcheck','false');
 searchInput.addEventListener('compositionstart',()=>{composing=true});
 searchInput.addEventListener('compositionend',()=>{composing=false;query=searchInput.value;updateSearchResults()});
 searchInput.addEventListener('input',e=>{query=e.target.value;if(composing||e.isComposing)return;refreshSearch()});
 const commitRomanInput=()=>{
   const raw=searchInput.value.trim();
   if(!raw || !/[a-z]/i.test(raw))return;
   const exact=Object.entries(romanAliases).find(([,list])=>list.some(alias=>romanNorm(alias)===romanNorm(raw)));
   const converted=exact?exact[0]:toTelugu(raw);
   if(converted && converted!==raw){query=converted;searchInput.value=converted;updateSearchResults()}
 };
 searchInput.addEventListener('blur',e=>{if(e.relatedTarget?.closest?.('.result-add'))return;setTimeout(commitRomanInput,120)});
 searchInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commitRomanInput();searchInput.blur()}});

 const resultHost=document.querySelector('#searchResults');
 resultHost.addEventListener('click',e=>{const button=e.target.closest('[data-add]');if(button)add(products.find(p=>p.id===Number(button.dataset.add)),pendingQty)});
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
