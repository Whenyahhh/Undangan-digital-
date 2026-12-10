
const $=id=>document.getElementById(id);
const ph=(src,label)=>`<div class="ph" ${src?`style="background-image:url('${src}')"`:''}>${src?'':label}</div>`;
const copy=(t,btn)=>{(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).catch(()=>{const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()});const o=btn.textContent;btn.textContent='Tersalin';setTimeout(()=>btn.textContent=o,1600)};

// nama tamu dari tautan: undangan.html?to=Budi+Santoso
const to=new URLSearchParams(location.search).get('to'); if(to)$('guest').textContent=to;

$('cvPh').outerHTML=ph(C.coverPhoto,'Foto cover');
$('heroPh').outerHTML=ph(C.heroPhoto,'Foto utama');
['cvName','heroName','endName'].forEach(i=>$(i).textContent=C.coupleShort);
['cvDate','heroDate'].forEach(i=>$(i).textContent=C.dateText);
$('quote').textContent=C.quote; $('quoteSrc').textContent=C.quoteSrc;
const dt=new Date(C.dateISO),f=o=>dt.toLocaleDateString('id-ID',{...o,timeZone:'Asia/Jakarta'});
$('sdDay').textContent=f({day:'2-digit'});$('sdMon').textContent=f({month:'long'});$('sdYear').textContent=f({year:'numeric'});
if(C.saveDatePhoto)$('sd').style.setProperty('--sdbg',`url("${new URL(C.saveDatePhoto,document.baseURI).href}")`); // jalur diubah ke absolut agar tidak salah dihitung dari folder css/
$('thanks').textContent=C.thanks;

$('couple').innerHTML=[C.bride,'&',C.groom].map((p,i)=>p==='&'?'<div class="amp rv">&amp;</div>':
 `<div class="person rv">
   <div class="gate ${i===2?'gate-groom':''}">${ph(p.photo,'Foto '+p.nick)}</div>
   <h3>${p.nick}</h3>
   <p class="full">${p.full.toUpperCase()}</p>
   <p>${p.parents}</p>
   <a class="ig" href="${p.ig}" target="_blank" rel="noopener">@instagram</a>
 </div>`).join('');

$('events').innerHTML=C.events.map(e=>`<div class="ev rv"><h3>${e.title}</h3><p class="t">${e.day}<br>${e.time}</p><p>${e.place}<br>${e.address}</p><a class="btn" href="${e.map}" target="_blank" rel="noopener">Buka Maps</a></div>`).join('');
if(C.live.show)$('live').innerHTML=`<div class="rv" style="margin-top:44px"><h3 style="font-size:26px;color:#7a1f2b">Live Streaming</h3><p style="margin-top:8px">${C.live.text}</p><a class="btn" href="${C.live.url}" target="_blank" rel="noopener">${C.live.label}</a></div>`;
$('story').innerHTML=C.story.map(s=>`<div class="rv"><h3>${s.t}</h3><p>${s.d}</p></div>`).join('');
$('gal').innerHTML=(C.gallery.length?C.gallery:['','','','','','']).map(g=>ph(g,'Foto')).join('');

$('bank').innerHTML=`<b>${C.gift.bank}</b><br>No. Rekening ${C.gift.no}<br>a.n. ${C.gift.name}<br><button class="btn" id="cpNo">Salin nomor</button>`;
$('addr').innerHTML=`<b>Kirim kado</b><br>${C.gift.address}<br>a.n. ${C.gift.name}<br><button class="btn" id="cpAd">Salin alamat</button>`;
$('cpNo').onclick=e=>copy(C.gift.no,e.target); $('cpAd').onclick=e=>copy(C.gift.address,e.target);

// hitung mundur
const unit=['Hari','Jam','Menit','Detik'];
function tick(){let d=Math.max(0,new Date(C.dateISO)-Date.now())/1000;const v=[d/86400,d%86400/3600,d%3600/60,d%60].map(Math.floor);
 $('count').innerHTML=v.map((n,i)=>`<div><b>${String(n).padStart(2,'0')}</b><span>${unit[i]}</span></div>`).join('')}
tick(); setInterval(tick,1000);

const vEl=$('vidEl'),vSec=$('vid');
if(C.video){
  vEl.src=C.video; if(C.videoPoster)vEl.poster=C.videoPoster; vEl.loop=C.videoLoop!==false;
  vEl.addEventListener('error',()=>{vSec.style.display='none'}); // file video tidak ditemukan/rusak -> halaman 1 disembunyikan
}else vSec.style.display='none';
new IntersectionObserver((es,o)=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target)}}),{threshold:.4}).observe(document.querySelector('.hero'));

// buka undangan + musik
const audio=C.music?new Audio(C.music):null; if(audio){audio.loop=true;audio.volume=C.musicVolume??0.7}

// selalu mulai dari halaman 1 (video): jangan biarkan browser mengingat posisi scroll lama
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.scrollTo(0,0);
$('openBtn').onclick=()=>{$('cover').classList.add('open');document.body.classList.add('go');
 window.scrollTo({top:0,left:0,behavior:'instant'}); // balik ke halaman 1
 if(C.video){vEl.currentTime=0;vEl.play().catch(()=>{})} // video diputar dari awal setiap kali dibuka
 setTimeout(()=>{$('cover').classList.add('done');document.body.classList.remove('lock')},3300);setTimeout(()=>$('cover').style.display='none',4500);
 if(audio){audio.play().catch(()=>{});$('music').style.display='block'}};
const musicBtn=$('music');
if(audio){
  const sync=()=>{const on=!audio.paused;musicBtn.classList.toggle('on',on);musicBtn.setAttribute('aria-pressed',on)};
  audio.addEventListener('play',sync);audio.addEventListener('pause',sync);
  musicBtn.onclick=()=>audio.paused?audio.play().catch(()=>{}):audio.pause();
}

// muncul saat di-scroll
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
