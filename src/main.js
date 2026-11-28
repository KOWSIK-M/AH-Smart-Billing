import './style.css';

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
const norm = s => s.toLocaleLowerCase('te-IN').replace(/[\s\p{P}\p{S}]/gu,'');
const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let cart=[]; try{cart=JSON.parse(localStorage.getItem('ah-cart')||'[]')}catch{}
let query='',notice='',pendingQty=1,recognition=null;
const app=document.querySelector('#app');
const total=()=>cart.reduce((s,p)=>s+p.price*p.qty,0);
const save=()=>localStorage.setItem('ah-cart',JSON.stringify(cart));
function search(q){const n=norm(q);if(!n)return[];return products.map(p=>{const k=norm(p.name);return {p,score:k===n?100:k.startsWith(n)?80:k.includes(n)?65:n.includes(k)?50:0}}).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,8).map(x=>x.p)}
function add(p,qty=1){const old=cart.find(x=>x.id===p.id);if(old)old.qty+=qty;else cart.push({...p,qty});save();query='';pendingQty=1;notice=p.name+' బిల్లులో చేర్చబడింది';render()}
function changeQty(id,n){const p=cart.find(x=>x.id===id);if(p){p.qty=Math.max(1,Math.min(999,Number(n)||1));save();render()}}
function startVoice(){
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!SR){notice='ఈ browserలో voice input లేదు. Chromeలో ప్రయత్నించండి లేదా టైప్ చేయండి.';render();return}
 recognition?.stop();recognition=new SR();recognition.lang='te-IN';recognition.interimResults=false;recognition.maxAlternatives=3;
 notice='వింటున్నాను… product పేరు మరియు quantity చెప్పండి';render();
 recognition.onresult=e=>{const spoken=e.results[0][0].transcript.trim();const qty=spoken.match(/\d+/);pendingQty=qty?Number(qty[0]):1;const words={'ఒకటి':1,'ఒక':1,'రెండు':2,'మూడు':3,'నాలుగు':4,'ఐదు':5,'ఆరు':6,'ఏడు':7,'ఎనిమిది':8,'తొమ్మిది':9,'పది':10};for(const [w,n] of Object.entries(words)){if(spoken.includes(w)){pendingQty=n;break}}query=spoken.replace(/\d+/,'').replace(/ఒకటి|ఒక|రెండు|మూడు|నాలుగు|ఐదు|ఆరు|ఏడు|ఎనిమిది|తొమ్మిది|పది/g,'').trim();notice='విన్నది: “'+spoken+'” — సరైన productను ఎంచుకోండి';render()};
 recognition.onerror=e=>{notice=e.error==='not-allowed'?'Microphone permission ఇవ్వండి.':'Voice గుర్తించలేకపోయింది. మళ్లీ ప్రయత్నించండి లేదా టైప్ చేయండి.';render()};
 recognition.start();
}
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
 app.innerHTML='<header class="topbar"><div class="brandmark">AH</div><div><div class="brand">అంజనేయ హెర్బల్స్</div><div class="subtitle">SMART BILLING · తెలుగు వాయిస్</div></div><span class="live">● READY</span></header><main><section class="welcome"><div><p class="eyebrow">SHOP BILLING</p><h1>కొత్త బిల్ ప్రారంభించండి</h1><p>Product పేరు వెతకండి లేదా తెలుగులో మాట్లాడండి.</p></div><div class="welcome-icon">✳</div></section><section class="search-panel"><label class="field-label" for="search">PRODUCT SEARCH</label><div class="search-row"><span class="search-icon">⌕</span><input id="search" value="'+esc(query)+'" placeholder="ఉదా: అశ్వగంధ చూర్ణం" autocomplete="off"><button class="voice-btn" id="voice">🎙 మాట్లాడండి</button></div><div class="hint">Product పేరు + quantity చెప్పండి. ఉదా: “అశ్వగంధ చూర్ణం రెండు”</div>'+(notice?'<div class="voice-message">'+esc(notice)+'</div>':'')+(query?'<div class="results-head">సరిపోలిన ఉత్పత్తులు <span>'+found.length+'</span></div><div class="results">'+(found.map(p=>'<button class="product-result" data-add="'+p.id+'"><span><strong>'+esc(p.name)+'</strong><small>'+esc(p.weight)+' · '+esc(p.category)+'</small></span><b>'+money(p.price)+'</b><i>+</i></button>').join('')||'<p class="empty">Product దొరకలేదు. వేరే spellingతో ప్రయత్నించండి.</p>')+'</div>':'<div class="quick-note">మొత్తం 142 ఉత్పత్తులు catalogueలో ఉన్నాయి</div>')+'</section><section class="bill-panel"><div class="section-head"><div><p class="eyebrow">CURRENT BILL</p><h2>బిల్ వివరాలు</h2></div><span class="item-count">'+count+' items</span></div><input id="customer" class="customer-input" placeholder="Customer పేరు (ఐచ్ఛికం)">'+(cart.length?'<div class="cart-list">'+cart.map(p=>'<div class="cart-item"><div class="item-info"><strong>'+esc(p.name)+'</strong><small>'+esc(p.weight)+' · '+money(p.price)+' / unit</small></div><div class="qty-control"><button data-dec="'+p.id+'">−</button><input data-qty="'+p.id+'" value="'+p.qty+'" inputmode="numeric"><button data-inc="'+p.id+'">+</button></div><div class="line-total">'+money(p.qty*p.price)+'</div><button class="remove" data-remove="'+p.id+'">×</button></div>').join('')+'</div>':'<div class="empty-cart"><div>🧾</div><strong>ఇంకా products చేర్చలేదు</strong><span>పై search ద్వారా products బిల్లులో చేర్చండి</span></div>')+'<div class="bill-total"><span>బిల్ మొత్తం</span><strong>'+money(total())+'</strong></div><div class="actions"><button class="clear-btn" id="clear" '+(cart.length?'':'disabled')+'>Clear</button><button class="print-btn" id="print" '+(cart.length?'':'disabled')+'>▣ బిల్ ప్రింట్ చేయండి</button></div><p class="print-hint">Print నొక్కినప్పుడు phone యొక్క print dialog తెరుచుకుంటుంది.</p></section><footer>AH SMART BILLING · Product rates Excel catalogue ఆధారంగా</footer></main>';
 document.querySelector('#search').addEventListener('input',e=>{const pos=e.target.selectionStart;query=e.target.value;render();const el=document.querySelector('#search');el.focus();el.setSelectionRange(pos,pos)});
 document.querySelector('#voice').addEventListener('click',startVoice);
 document.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>add(products.find(p=>p.id===Number(b.dataset.add)),pendingQty)));
 document.querySelectorAll('[data-inc]').forEach(b=>b.addEventListener('click',()=>{const p=cart.find(x=>x.id===Number(b.dataset.inc));changeQty(p.id,p.qty+1)}));
 document.querySelectorAll('[data-dec]').forEach(b=>b.addEventListener('click',()=>{const p=cart.find(x=>x.id===Number(b.dataset.dec));changeQty(p.id,p.qty-1)}));
 document.querySelectorAll('[data-qty]').forEach(b=>b.addEventListener('change',()=>changeQty(Number(b.dataset.qty),b.value)));
 document.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{cart=cart.filter(p=>p.id!==Number(b.dataset.remove));save();render()}));
 document.querySelector('#clear').addEventListener('click',()=>{if(confirm('ఈ బిల్‌లోని అన్ని products తొలగించాలా?')){cart=[];save();render()}});
 document.querySelector('#print').addEventListener('click',printBill);
}
render();
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));
