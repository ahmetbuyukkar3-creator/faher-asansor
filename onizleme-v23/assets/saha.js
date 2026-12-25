/* Sahadan (v23): yan yana üç asansör. Kapılar kapanır, kat değişir, açılınca yeni bina çıkar.
   Yalnız transform/opacity oynar (Web Animations), kare başına kod çalışmaz; ekranda değilken durur. */
(function(){
  'use strict';
  const F=window.FAHER_SAHA||[],stage=document.getElementById('saha-stage'),say=document.getElementById('saha-count');
  if(!stage||!F.length)return;
  const N=F.length,mod=i=>(i%N+N)%N,iki=n=>String(n).padStart(2,'0'),az=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* her binanın kapısı ayrı renk: [zemin, açık renkli kapı mı (logo lacivert olur)] */
  const RENK=[['#0b2f63'],['#c8a873',1],['#2f353c'],['#b8745a'],['#0e4c3b'],['#b3bfcc',1],['#611722'],['#6e4b2f'],['#9dbcd6',1],['#0d0f14'],['#e9e5dc',1],['#12505f']];
  let on=0,yon=1,acildi=false,gorunur=false,bekle=0,sx=null,surdu=false;
  stage.replaceChildren(); stage.classList.add('as3');
  const L=[-1,0,1].map(k=>{
    const b=document.createElement('button'); b.type='button'; b.className='as'+(k?' as-yan':' as-on');
    b.innerHTML='<span class="as-kat" aria-hidden="true"><i>↑</i><b></b></span><span class="as-ic"><img alt="" decoding="async" draggable="false"><span class="as-k as-sol"><u></u></span><span class="as-k as-sag"><u></u></span><span class="as-isik"></span></span>';
    const q=s=>b.querySelector(s),l={k,b,img:q('img'),sol:q('.as-sol'),sag:q('.as-sag'),isik:q('.as-isik'),no:q('.as-kat b'),ok:q('.as-kat i'),var:-1,ist:mod(k),mesgul:false};
    b.addEventListener('click',()=>{if(surdu){surdu=false;return}dur(9000);if(k)git(k);else if(window.faherKutu)window.faherKutu(F,'Sahadan · tamamlanan projeler',on,b,j=>{if(mod(j)!==on)git(mod(j)-on)})});
    stage.append(b); return l;
  });
  const boyut=l=>Math.round(l.b.offsetWidth||300)+'px';
  function koy(l,i){const p=F[i];l.var=i;l.img.sizes=boyut(l);l.img.srcset=p.thumb+' '+p.width+'w, '+p.mid+' '+p.midWidth+'w';l.img.src=p.thumb;l.img.alt=p.caption;l.no.textContent=iki(i+1);
    l.b.setAttribute('aria-label',l.k?p.caption+', bu binaya geç':p.caption+', tam ekran aç')}
  /* fotoğraf inmeden kapı açılmaz; takılırsa en çok 2,5 sn beklenir */
  const hazir=l=>Promise.race([l.img.decode().catch(()=>{}),new Promise(r=>setTimeout(r,2500))]);
  function oyna(e,k,ms,ease,g){const a=e.animate(k,{duration:az?1:ms,easing:ease,delay:az?0:g||0,fill:'both'});return a.finished.then(()=>{const s=k[k.length-1];for(const p in s)e.style[p]=s[p];a.cancel()},()=>{})}
  const KAPAN='cubic-bezier(.6,0,.3,1)',AC='cubic-bezier(.7,0,.12,1)';
  function kapat(l,g){return Promise.all([oyna(l.sol,[{transform:'translateX(-101%)'},{transform:'translateX(0)'}],520,KAPAN,g),oyna(l.sag,[{transform:'translateX(101%)'},{transform:'translateX(0)'}],520,KAPAN,g),oyna(l.img,[{transform:'scale(1)'},{transform:'scale(.94)'}],520,KAPAN,g)])}
  function ac(l){return Promise.all([oyna(l.sol,[{transform:'translateX(0)'},{transform:'translateX(-101%)'}],1050,AC),oyna(l.sag,[{transform:'translateX(0)'},{transform:'translateX(101%)'}],1050,AC),oyna(l.img,[{transform:'scale(1.22)'},{transform:'scale(1)'}],1500,'cubic-bezier(.22,1,.36,1)'),l.isik.animate([{opacity:0,transform:'scaleX(.2)'},{opacity:1,transform:'scaleX(1)',offset:.3},{opacity:0,transform:'scaleX(26)'}],{duration:az?1:1050,easing:'ease-in'}).finished])}
  async function sur(l,g){
    if(l.mesgul)return; l.mesgul=true; l.ok.textContent=yon>0?'↑':'↓';
    const boya=()=>{const q=RENK[l.ist%RENK.length];l.b.style.setProperty('--kapi',q[0]);l.b.classList.toggle('acik-kapi',!!q[1])};boya();
    if(l.var>=0)await kapat(l,g);else if(g)await new Promise(r=>setTimeout(r,g));
    do{koy(l,l.ist);await Promise.all([hazir(l),new Promise(r=>setTimeout(r,az?0:420))])}while(l.var!==l.ist);   // kapı kapalıyken logo okunacak kadar durur
    await ac(l); l.mesgul=false; if(l.var!==l.ist)sur(l,0);
  }
  function yaz(){say.textContent=iki(on+1)+' / '+iki(N)}
  function git(d,oto){if(!acildi||!d)return;yon=d>0?1:-1;on=mod(on+d);say.setAttribute('aria-live',oto?'off':'polite');L.forEach(l=>{l.ist=mod(on+l.k);sur(l,(yon>0?l.k+1:1-l.k)*110)});yaz()}
  function dur(ms){bekle=Math.max(bekle,performance.now()+ms)}
  document.getElementById('saha-prev').addEventListener('click',()=>{dur(9000);git(-1)});
  document.getElementById('saha-next').addEventListener('click',()=>{dur(9000);git(1)});
  stage.addEventListener('pointerdown',e=>{sx=e.clientX;surdu=false});
  addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>36){surdu=true;setTimeout(()=>{surdu=false},60);dur(9000);git(d<0?1:-1)}});
  addEventListener('pointercancel',()=>{sx=null});
  let fare=false; stage.addEventListener('mouseenter',()=>{fare=true}); stage.addEventListener('mouseleave',()=>{fare=false;dur(1500)});
  if(!az)setInterval(()=>{if(gorunur&&acildi&&!fare&&!document.hidden&&!stage.contains(document.activeElement)&&!document.querySelector('.lightbox.open,dialog[open]')&&performance.now()>bekle){git(1,true);dur(4800)}},400);
  new IntersectionObserver(es=>{gorunur=es[0].isIntersecting;if(gorunur&&!acildi){acildi=true;dur(5200);L.forEach(l=>sur(l,(l.k+1)*170))}},{threshold:.3}).observe(stage);
  const sar=document.createElement('div'),bp=document.getElementById('saha-prev'),bn=document.getElementById('saha-next');sar.className='ok-sar ok-saha';stage.replaceWith(sar);bp.classList.add('ok-sol');bn.classList.add('ok-sag');sar.append(stage,bp,bn);
  yaz(); window.faherSaha=()=>({on,katlar:L.map(l=>l.var),mesgul:L.map(l=>l.mesgul)});
})();
