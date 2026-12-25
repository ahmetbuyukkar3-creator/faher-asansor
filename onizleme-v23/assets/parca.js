/* Asansörün içi (v23): canlı 3B asansör parçalarına ayrılır, yakından gösterilir, yeniden kurulur. Kütüphane sayfa oturduktan sonra iner; ekranda değilken durur. */
(function(){
  'use strict';
  var d=document,sah=d.querySelector('.sah');if(!sah)return;var pin=sah.querySelector('.sah-pin'),kap=d.getElementById('sah-3b'),H=function(s){return [].slice.call(sah.querySelectorAll(s))},az=matchMedia('(prefers-reduced-motion: reduce)').matches,uc=null,istendi=false,gor=null,sonP=-1;
  function clamp(v){return v<0?0:v>1?1:v} function ara(a,b,v){v=clamp((v-a)/(b-a));return v*v*(3-2*v)}
  function yaz(e,k,v){var o=e._y||(e._y={});if(o[k]!==v){o[k]=v;e.style[k]=v}} function gorun(e,v){yaz(e,'opacity',v.toFixed(3));yaz(e,'visibility',v<.004?'hidden':'visible')}
  var yz=H('.sah-buyuk,.bl').map(function(e){return{e:e,a:+e.dataset.a,b:+e.dataset.b}}),kuyu=sah.querySelector('.sah-kuyu'),kab=kuyu.querySelector('i');
  function oran(){var r=sah.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-pin.clientHeight))}
  function sahne(q){var p=.05+q*.95;yz.forEach(function(y){var g=y.a<=.05?1:ara(y.a,y.a+.022,p),c=ara(y.b-.02,y.b,p);gorun(y.e,g*(1-c));yaz(y.e,'transform','translate3d(0,'+((1-g)*60-c*50).toFixed(1)+'px,0)')});gorun(kuyu,1-ara(.94,.98,p));yaz(kab,'transform','translate3d(0,'+(-q*100).toFixed(2)+'cqh,0)');if(uc)uc.ilerle(p)}
  function yok(){sah.classList.add('uc-yok')}
  function kur(){
    window.Faher3B(kap,{mobil:matchMedia('(max-width:820px),(pointer:coarse)').matches,fon:['#15406f','#020e22'],nefes:nefes,etiketler:H('.et3').map(function(e){return{el:e,p:e.dataset.p,m:e.dataset.m.split(',').map(Number)}})}).catch(function(){return null}).then(function(u){if(!u)return yok();return u.derle().catch(function(){}).then(function(){uc=window.faher3b=u;uc.sabit(.05+oran()*.95);uc.gorunur(!!gor);uc.basla();sah.classList.add('uc-var')})});
  }
  /* hazırlık yalnız sayfa dururken ilerler; bölüm çok yaklaştıysa beklemez */
  var kay=0;addEventListener('scroll',function(){kay=performance.now()},{passive:true});
  function nefes(){return new Promise(function(r){(function bak(){if(performance.now()-kay>160||sah.getBoundingClientRect().top<innerHeight*1.3)setTimeout(r,0);else setTimeout(bak,60)})()})}
  function iste(){if(istendi||az)return;istendi=true;var s=d.createElement('script');s.src='assets/asansor3b.min.js?'+(sah.dataset.s||'');s.onload=function(){('requestIdleCallback' in window)?requestIdleCallback(kur,{timeout:1500}):setTimeout(kur,60)};s.onerror=yok;d.head.appendChild(s)}
  if(az){yok();return}
  function kayma(){var r=sah.getBoundingClientRect(),vh=innerHeight,g=r.top<vh*1.05&&r.bottom>-20;if(r.top<vh*4)iste();if(g!==gor){gor=g;if(uc)uc.gorunur(g)}if(g){var q=clamp(-r.top/Math.max(1,r.height-pin.clientHeight));if(q!==sonP){sonP=q;sahne(q)}}}
  window.faherParca=kayma;addEventListener('scroll',kayma,{passive:true});kayma();sahne(0);
  addEventListener('load',function(){setTimeout(iste,900)});
  var z;addEventListener('resize',function(){clearTimeout(z);z=setTimeout(function(){if(uc)uc.olcu();sonP=-1;kayma()},130)});
  if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',function(e){if(uc&&gor)uc.fare(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1)},{passive:true});
  var sx=null;pin.addEventListener('pointerdown',function(e){sx=e.clientX;if(uc)uc.tut(1)});addEventListener('pointermove',function(e){if(sx!==null&&uc)uc.cek((sx-e.clientX)/innerWidth*(innerWidth<821?2.6:3.6))},{passive:true});
  ['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(){sx=null;if(uc)uc.tut(null)})});
})();
/* 20 örnek kabin: iki kavisli şerit zıt yönlerde akar, kaydırınca hızlanır, sürüklenir. Üstüne gelinen kabin öne çıkıp büyür, komşular açılır; dokununca tam ekran. */
(function(){
  'use strict';
  var kb=document.querySelector('.kb');if(!kb)return;var R=[].slice.call(kb.querySelectorAll('.kb-l')),az=matchMedia('(prefers-reduced-motion: reduce)').matches,hepsi=[].slice.call(kb.querySelectorAll('.kb-k'));
  var L=hepsi.map(function(b){var u=b.querySelector('img').getAttribute('src');return{thumb:u.replace('-900.','-480.'),mid:u,large:u.replace('-900.','-1440.'),width:480,height:600,midWidth:900,largeWidth:1440,largeHeight:1800,caption:b.querySelector('b').textContent}});
  var acik=false; function ac(i,b){acik=true;if(window.faherKutu)window.faherKutu(L,'Örnek kabin tasarımları',i,b,function(){acik=false})}
  if(az){hepsi.forEach(function(b,i){b.addEventListener('click',function(){ac(i,b)})});return}
  kb.classList.add('akar');
  var fare=matchMedia('(hover:hover) and (min-width:821px)').matches,W=1,gor=false,son=0,sy=scrollY,itme=0,giris=0;
  var S=R.map(function(l,r){
    var o=[].slice.call(l.children),n=o.length;
    o.forEach(function(b){var k=b.cloneNode(true);k.setAttribute('aria-hidden','true');k.tabIndex=-1;k.querySelector('img').alt='';l.appendChild(k)});
    var s={l:l,yon:+l.dataset.yon,x:0,hiz:1,ust:-1,tut:null,oy:0,ivme:0,n:n,k:[].slice.call(l.children).map(function(b,i){return{b:b,i:i,h:0,x:0}})};
    s.k.forEach(function(c){
      c.b.addEventListener('click',function(e){if(s.oy>7){e.preventDefault();return}ac(r*n+c.i%n,s.k[c.i%n].b)});
      if(fare){c.b.addEventListener('pointerenter',function(){if(s.tut===null)s.ust=c.i});c.b.addEventListener('pointerleave',function(){if(s.ust===c.i)s.ust=-1})}
      c.b.addEventListener('focus',function(){if(c.b.matches(':focus-visible')){l.scrollLeft=0;s.x-=c.x;s.ust=c.i}});c.b.addEventListener('blur',function(){if(s.ust===c.i)s.ust=-1});
    });
    l.addEventListener('pointerdown',function(e){s.tut=e.clientX;s.oy=0;s.ivme=0});
    addEventListener('pointermove',function(e){if(s.tut===null)return;var d=e.clientX-s.tut;s.tut=e.clientX;s.oy+=Math.abs(d);s.x+=d;s.ivme=d*60;if(s.oy>7)s.ust=-1},{passive:true});
    ['pointerup','pointercancel'].forEach(function(t){addEventListener(t,function(){s.tut=null})});l.addEventListener('dragstart',function(e){e.preventDefault()});
    return s});
  var en=1,bo=1,ara=1; function olc(){W=innerWidth;en=S[0].k[0].b.offsetWidth;ara=en+(W<821?10:16);S.forEach(function(s){s.tur=ara*s.n})}
  function yum(v){v=v<0?0:v>1?1:v;return 1-Math.pow(1-v,4)}
  function kare(t){
    if(!gor)return;requestAnimationFrame(kare);var dt=Math.min(.05,(t-son)/1000||.016);son=t;
    var y=scrollY,hz=(y-sy)/dt;sy=y;itme+=(Math.max(-2600,Math.min(2600,hz))-itme)*Math.min(1,dt*6);if(acik)return;giris=Math.min(3,giris+dt);
    S.forEach(function(s,r){
      s.hiz+=((s.ust>=0||s.tut!==null?0:1)-s.hiz)*Math.min(1,dt*5);s.ivme*=Math.exp(-dt*3);if(s.tut===null)s.x+=s.ivme*dt;s.x-=s.yon*(W<821?26:44)*s.hiz*dt+s.yon*itme*.16*s.hiz*dt;
      var T=s.tur*2,yr=W/2,ust=s.ust>=0?s.k[s.ust]:null;
      s.k.forEach(function(c){
        c.h+=((c.i===s.ust?1:0)-c.h)*Math.min(1,dt*(c.i===s.ust?9:7));
        var x=((c.i*ara+s.x)%T+T)%T;if(x>T/2)x-=T;c.x=x;
        var dis=Math.abs(x)>yr+en*1.4;if(dis!==c.dis){c.dis=dis;c.b.style.visibility=dis?'hidden':'visible'}if(dis)return;
        var it=0;if(ust&&c!==ust){var f=x-ust.x;it=(f<0?-1:1)*en*.62*ust.h*Math.max(0,1-Math.abs(f)/(ara*4))}
        var u=x/yr,g=yum((giris-.09*(u+1)*5-r*.25)/1.1),h=c.h,dal=Math.sin(t*.0011+c.i*.75+r*2)*7*(1-h),e=s.x&&ust&&c!==ust?1-.5*ust.h:1;
        c.b.style.transform='translate3d('+(x+it*(1-h)).toFixed(1)+'px,'+(dal+(1-g)*190).toFixed(1)+'px,'+(u*u*190*(1-h)+h*230-(1-g)*500).toFixed(1)+'px) rotateY('+(-u*44*(1-h)+(1-g)*70).toFixed(2)+'deg) rotateX('+(itme*.0035*(1-h)).toFixed(2)+'deg) scale('+(1+h*.62).toFixed(3)+')';
        c.b.style.opacity=(g*e).toFixed(3);var z=h>.04?50:10+Math.round(Math.abs(u)*8);if(z!==c.z){c.z=z;c.b.style.zIndex=z}
        c.b.classList.toggle('one',c.i===s.ust);
      })})}
  olc();addEventListener('resize',olc);
  new IntersectionObserver(function(l){var g=l[0].isIntersecting;if(g&&!gor){gor=true;son=performance.now();sy=scrollY;requestAnimationFrame(kare)}gor=g},{rootMargin:'60px 0px'}).observe(kb);
  window.faherKabin=function(){return S.map(function(s){return{x:Math.round(s.x),ust:s.ust,gorunen:s.k.filter(function(c){return!c.dis}).length}})};
})();
