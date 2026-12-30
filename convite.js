let R={},P={},playing=false;
const hash=()=>decodeURIComponent(location.hash.slice(1));
const guest=()=>G.find(n=>slug(n)===hash());
function setup(){const g=guest();renderGifts();
 $('cg').textContent=g||'';$('g2').textContent=g||'';$('rsvp').hidden=!g;
 $('cdate').textContent=CONFIG.dateText;$('dd').textContent=CONFIG.dateText;$('tt').textContent=CONFIG.timeText;status()}
function status(){const g=guest();if(!g)return;const r=R[slug(g)],no=!!r&&r.status==='no',yes=!!r&&r.status==='yes';
 $('yes').classList.toggle('o',no);$('no').classList.toggle('o',!no);$('yes').textContent=yes?'✓ Presença confirmada':'Confirmo presença';$('no').textContent=no?'✓ Não poderei ir':'Não poderei ir';
 $('rmsg').textContent=yes?'Presença confirmada. Obrigado! ♥ Você pode mudar de ideia tocando no outro botão.':no?'Registramos que você não poderá ir. Sentiremos sua falta.':''}
function tick(){const d=new Date(CONFIG.dateISO)-Date.now();if(d<0)return;$('cdw').hidden=false;
 $('c1').textContent=Math.floor(d/864e5);$('c2').textContent=Math.floor(d/36e5)%24;$('c3').textContent=Math.floor(d/6e4)%60;$('c4').textContent=Math.floor(d/1e3)%60}
setInterval(tick,1000);tick();
const U=a=>'https://www.youtube.com/embed/'+CONFIG.musicId+'?playsinline=1&rel=0&loop=1&playlist='+CONFIG.musicId+(a?'&autoplay=1':'');
$('yt').src=U(false);
$('music').onclick=()=>$('mus').scrollIntoView({behavior:'smooth'});
$('open').onclick=()=>{$('cover').classList.add('hide');$('yt').src=U(true)};
function renderGifts(){}
async function refresh(){try{[R,P]=await Promise.all([Store.list('rsvp'),Store.list('gifts')]);status();renderGifts()}catch(e){}}
async function save(s){const g=guest();if(!g)return;$('yes').disabled=$('no').disabled=true;$('rmsg').textContent='Salvando...';
 try{await Store.set('rsvp',slug(g),{name:g,status:s,ts:Date.now()});R[slug(g)]={status:s};status()}catch(e){$('rmsg').textContent='Não foi possível confirmar agora ('+(e&&e.message?e.message.slice(0,90):'sem conexão')+'). Tente novamente.'}
 $('yes').disabled=$('no').disabled=false}
$('yes').onclick=()=>save('yes');$('no').onclick=()=>save('no');
$('cpix').onclick=()=>{const t='06224233390';(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{$('cpix').textContent='Chave copiada!'}).catch(()=>{$('gmsg').textContent='Chave Pix: 062.242.333-90'})};
window.addEventListener('hashchange',setup);setup();refresh();setInterval(refresh,20000);
