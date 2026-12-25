/* v23 "gece kristali": kaydırmayla ilerleyen 4K film, kabin renkleri, çizilen asansör, menü. Tek döngü; ekranda olmayan hiçbir şey hesaplanmaz. */
(function(){
  var d=document, root=d.documentElement, $=function(s){return d.querySelector(s)}, H=function(s){return [].slice.call(d.querySelectorAll(s))};
  root.classList.add('js');
  try{
  var lift=$('#giris'), stage=$('.lift-stage'), cv=$('#film'), top=$('.hdr'), main=$('main'), mf=$('#mf');
  function clamp(v){return v<0?0:v>1?1:v}
  function ara(a,b,v){v=clamp((v-a)/(b-a));return v*v*(3-2*v)}
  /* aynı değeri ikinci kez yazma */
  function yaz(e,k,v){if(!e)return;var o=e._y||(e._y={});if(o[k]!==v){o[k]=v;e.style[k]=v}}

  /* ---- film: sıkışık kareler bellekte, açılmış kareler yalnız yakın çevrede; ekrana kopyasız aktarılır ---- */
  var br=null; try{br=window.createImageBitmap&&cv.getContext('bitmaprenderer')}catch(e){} var c2=br?null:cv.getContext('2d');
  var tur='', N=150, blob=[], acik=new Map(), aciliyor=new Set(), nesil=0, cizilen=-1, hedef=0, simdi=0, basladi=false, uzakta=false, YAKIN=7, hata=0;
  var bag=navigator.connection||{}, tutumlu=!!bag.saveData||/(^|-)(2g|3g)$/.test(bag.effectiveType||'');
  function yol(i){return 'assets/film/'+tur+'/'+('00'+i).slice(-3)+(tur==='y'?'.avif':'.webp')}
  function sira(){var l=[],g={};(tutumlu?[24,12,4]:[24,12,6,3,1]).forEach(function(a){for(var i=0;i<N;i+=a)if(!g[i]){g[i]=1;l.push(i)}});if(!g[N-1])l.splice(3,0,N-1);return l}
  function indir(){
    var n=nesil,l=sira(),k=0,tk={};
    function al(){if(n!==nesil||k>=l.length)return;var i=l[k++];
      fetch(yol(i),{priority:'low'}).then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){if(n===nesil){blob[i]=b;cevre()}}).catch(function(){if(!tk[i]){tk[i]=1;l.push(i)}}).then(al)}
    for(var j=0;j<(tutumlu?2:6);j++)al();
  }
  function coz(b){return window.createImageBitmap?createImageBitmap(b):Promise.reject()}
  function enYakin(o){var e=-1,f=1e9;acik.forEach(function(m,i){var q=Math.abs(i-o);if(q<f){f=q;e=i}});return e}
  function cevre(){
    if(uzakta||!basladi)return; var o=Math.round(simdi),n=nesil,yon=hedef>=simdi?1:-1,l=[],a;
    for(a=0;a<=YAKIN;a++){l.push(o+a*yon);if(a&&a<3)l.push(o-a*yon)}
    if(!blob[o])for(a=1;a<24;a++){if(blob[o-a]){l.unshift(o-a);break}if(blob[o+a]){l.unshift(o+a);break}}
    for(a=0;a<l.length&&aciliyor.size<3;a++)(function(i){
      if(i<0||i>=N||!blob[i]||i===cizilen||acik.has(i)||aciliyor.has(i))return; aciliyor.add(i);
      coz(blob[i]).then(function(m){aciliyor.delete(i);if(n!==nesil||uzakta){m.close&&m.close();return}acik.set(i,m);cevre()},function(){aciliyor.delete(i);blob[i]=null;hata++});
    })(l[a]);
    acik.forEach(function(m,i){if(Math.abs(i-o)>YAKIN+3){m.close&&m.close();acik.delete(i)}});
  }
  function ciz(){
    var o=Math.round(simdi), i=enYakin(o); if(i<0||(cizilen>=0&&Math.abs(cizilen-o)<=Math.abs(i-o)))return; var m=acik.get(i);
    if(br){acik.delete(i);if(cizilen<0){cv.width=m.width;cv.height=m.height}br.transferFromImageBitmap(m)}else{if(cv.width!==m.width){cv.width=m.width;cv.height=m.height}c2.drawImage(m,0,0)}
    cizilen=i;
  }
  function bosalt(){acik.forEach(function(m){m.close&&m.close()});acik.clear()}
  var son=null; function sonGorsel(){if(son)return;var t=$('#son-t');son=t.content.firstElementChild.cloneNode(true);var m=son.querySelector('img');stage.insertBefore(son,t);(m.decode?m.decode():Promise.resolve()).then(function(){son.hazir=1},function(){son.hazir=1})}

  /* ---- ölçüler ---- */
  var lenis=null; try{if(window.Lenis&&matchMedia('(hover:hover)').matches)lenis=new Lenis({duration:1.15,smoothWheel:true,autoResize:true})}catch(e){}
  window.faherScroll=lenis;
  function pos(){var a=lenis&&lenis.actualScroll;return typeof a==='number'?a:(scrollY||root.scrollTop||0)}
  var ol={}, sonY=NaN, plan=$('#plan'), odul=$('.odul'), pk=$('.plan-kabin'), kart=H('.hz-p');
  function yer(e){var r=e.getBoundingClientRect();return{t:r.top+pos(),h:r.height}}
  function olc(){
    var w=stage.clientWidth,h=stage.clientHeight,t=w/h<.85?'d':'y';
    if(t!==tur){tur=t;N=t==='y'?150:110;YAKIN=t==='y'?8:6;nesil++;blob=[];aciliyor.clear();bosalt();cizilen=-1;simdi=hedef=0;if(basladi)indir()}
    ol={vh:h,bas:lift.offsetTop,boy:Math.max(1,lift.offsetHeight-2*h),mf:yer(mf),plan:yer(plan),odul:yer(odul),et:yer(et)}; sonY=NaN; if(lenis)lenis.resize();
  }
  function sabitle(){var k=d.createElement('div');k.style.cssText='position:fixed;top:0;height:100lvh;width:0;visibility:hidden';d.body.appendChild(k);root.style.setProperty('--ivh',(k.offsetHeight||innerHeight)+'px');k.remove()}

  /* ---- giriş sahnesi ---- */
  var ih=$('.intro-hero'),rz=$('.rozet'),cue=$('.intro-cue'),ul=$('.ust-logo'),kat=$('.kat'),kn=$('#kat-n'),ky=$('.kat-yol u'),sz=H('.sz').map(function(e){return{e:e,h:[].slice.call(e.querySelectorAll('.sz-k u')),iz:e.querySelector('.sz-iz'),is:e.querySelector('.sz-isik'),c:e.querySelector('.sz-c'),a:e.querySelector('.sz-a'),v:null}}),gl=$('.golge'),sk=-1;
  function gor(e,v){yaz(e,'opacity',v.toFixed(3));yaz(e,'visibility',v<.004?'hidden':'visible')}
  function sahne(p){
    var a=1-ara(.02,.11,p); gor(ih,a);gor(rz,a);gor(cue,a);yaz(ih,'transform','translate3d(0,'+(-50*(1-a)).toFixed(1)+'px,0)');
    var u=1-ara(.05,.2,p);gor(ul,u);yaz(ul,'transform','translate3d(-50%,'+(-60*(1-u)).toFixed(1)+'px,0)'); gor(gl,Math.max(a,ara(.84,1,p)));
    var g=ara(.5,.56,p)*(1-ara(.93,.98,p)),y=ara(.52,.94,p),k=Math.round(y*24);gor(kat,g);if(k!==sk){sk=k;kn.textContent=k}yaz(ky,'transform','scaleX('+y.toFixed(3)+')');
    /* sözler: harfler asansör gibi alttan tek tek yükselir, ışık geçer, yukarı doğru çıkıp gider (q: sözün kendi 0..1 zamanı) */
    sz.forEach(function(s,i){
      var q=clamp((p-(.5+i*.145))/.155),v=q>0&&q<1; if(!v&&s.v===false)return; s.v=v; yaz(s.e,'visibility',v?'visible':'hidden'); if(!v)return;
      var n=s.h.length;
      s.h.forEach(function(h,k){var g=k/n,a=clamp((q-g*.2)/.2),b=clamp((q-.74-g*.12)/.14);a=1-Math.pow(1-a,4);b=b*b*b;yaz(h,'transform','translate3d(0,'+((1-a)*112-b*112).toFixed(1)+'%,0) rotate('+((1-a)*9-b*5).toFixed(2)+'deg)')});
      var ic=ara(.08,.34,q),dis=ara(.76,.94,q);
      yaz(s.iz,'opacity',(ic*(1-dis)).toFixed(3));yaz(s.iz,'transform','translate3d(-50%,'+(34-q*68).toFixed(1)+'%,0) scale('+(1.02+q*.16).toFixed(3)+')');
      yaz(s.is,'opacity',(ara(.2,.34,q)*(1-ara(.56,.72,q))).toFixed(3));yaz(s.is,'transform','translate3d('+(-60+ara(.2,.72,q)*220).toFixed(1)+'%,0,0)');
      yaz(s.c,'transform','scaleX('+(ic*(1-dis)).toFixed(3)+')');yaz(s.a,'opacity',(ara(.26,.42,q)*(1-dis)).toFixed(3));yaz(s.a,'transform','translate3d(0,'+((1-ara(.26,.42,q))*26-dis*20).toFixed(1)+'px,0)');
    });
  }
  /* ---- etiket: kart döner, zemin ışığı renge geçer, satır açılır ---- */
  var et=$('.et'),ek=H('.et-k'),ez=H('.et-zemin i'),es=H('.et .label'),en=-1,sade=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function etiket(q){
    var v=clamp(q)*(ek.length-.4),n=Math.min(ek.length-1,Math.round(v));
    ek.forEach(function(e,i){
      var gir=i?ara(i-.72,i-.28,v):1,cik=i<ek.length-1?ara(i+.28,i+.72,v):0,a=sade?0:gir<1?(1-gir)*180:-cik*180,go=gir>=.5&&cik<.5;
      yaz(e,'visibility',go?'visible':'hidden');if(go)yaz(e,'transform','translate3d(0,0,'+(-Math.sin(Math.abs(a)*Math.PI/180)*160).toFixed(0)+'px) rotateY('+a.toFixed(1)+'deg)');
      if(i)yaz(ez[i-1],'opacity',(gir*(1-cik)).toFixed(3));
    });
    if(n!==en){en=n;ek.forEach(function(e,i){e.classList.toggle('on',i===n)});es.forEach(function(e,i){e.classList.toggle('on',i===n-1);e.classList.toggle('gecti',i<n-1)})}
  }
  es.forEach(function(e,i){e.addEventListener('click',function(){git(ol.et.t+(ol.et.h-ol.vh)*(i+1)/(ek.length-.4),1)})});
  function git(y,s){if(lenis)lenis.scrollTo(y,{duration:s||1.4});else scrollTo({top:y,behavior:s===0?'instant':'smooth'})}

  /* ---- menü ---- */
  var burger=$('#burger'),menu=$('#mnav');
  function setOpen(o,odak){d.body.classList.toggle('open',o);burger.setAttribute('aria-expanded',String(o));burger.setAttribute('aria-label',o?'Menüyü kapat':'Menüyü aç');menu.setAttribute('aria-hidden',String(!o));menu.inert=!o;main.inert=o;lift.inert=o;if(lenis){o?lenis.stop():lenis.start()}if(o)menu.querySelector('a').focus();else if(odak)burger.focus()}
  burger.addEventListener('click',function(){setOpen(!d.body.classList.contains('open'),true)});
  d.addEventListener('keydown',function(e){if(!d.body.classList.contains('open'))return;if(e.key==='Escape'){setOpen(false,true);return}
    if(e.key==='Tab'){var f=[burger].concat(H('#mnav a')),i=f.indexOf(d.activeElement);e.preventDefault();f[(i+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
  H('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){
    var el=d.getElementById(a.getAttribute('href').slice(1));if(!el)return;e.preventDefault();setOpen(false,false);
    var r=el.closest('.hz-p')?kartYeri(el):pos()+el.getBoundingClientRect().top-(el.id==='top'||el.id==='tasarla'||el.id==='guvenlik'||el.id==='guven'?0:60),uz=Math.abs(r-pos())>innerHeight*4||a.classList.contains('skip');
    if(uz){if(lenis)lenis.scrollTo(r,{immediate:true});else scrollTo({top:r,behavior:'instant'})}else git(r);
    if(a.classList.contains('skip')||menu.contains(a)){el.tabIndex=-1;el.focus({preventScroll:true})}})});
  function kartYeri(el){var p=el.parentElement,y=pos()+p.getBoundingClientRect().top-100;for(var i=0;i<kart.length&&kart[i]!==el;i++)y+=kart[i].offsetHeight+parseFloat(getComputedStyle(p).rowGap||0);return y}

  /* ---- yanan yazı + görünme ---- */
  var fr=d.createDocumentFragment();mf.textContent.split(/(\s+)/).forEach(function(w){if(/^\s*$/.test(w)){fr.appendChild(d.createTextNode(w));return}var s=d.createElement('span');s.className='w';s.textContent=w;fr.appendChild(s)});mf.replaceChildren(fr);
  var kel=H('#mf .w'),yanan=0;
  var io=new IntersectionObserver(function(l){l.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
  H('main .fade,.odul-kupa,.labels,.team-names').forEach(function(e){io.observe(e)});

  /* ---- döngü ---- */
  var sonP=-1,say=0,gizli=false;
  function kare(t){
    requestAnimationFrame(kare);if(lenis)lenis.raf(t);var y=pos(),vh=ol.vh;
    if(y!==sonY){
      var dy=isNaN(sonY)?0:y-sonY;sonY=y;var p=clamp((y-ol.bas)/ol.boy);
      if(p!==sonP){sahne(p);sonP=p}hedef=clamp(p/.96)*(N-1);if(p>.45)sonGorsel();
      var uz=y>ol.bas+ol.boy+vh*2.2;if(uz!==uzakta){uzakta=uz;yaz(stage,'visibility',uz?'hidden':'visible');if(uz)bosalt();else{simdi=hedef;cevre()}}
      var ic=y>ol.bas+ol.boy*.12;top.classList.toggle('logolu',ic);if(!d.body.classList.contains('open')){if(dy>3&&y>ol.bas+ol.boy+vh)top.classList.add('hide');else if(dy<-3||y<ol.bas+ol.boy)top.classList.remove('hide')}
      d.body.classList.toggle('site-visible',y>ol.bas+ol.boy);
      if(y+vh>ol.et.t&&y<ol.et.t+ol.et.h)etiket((y-ol.et.t)/(ol.et.h-vh));
      if(y+vh>ol.plan.t&&y<ol.plan.t+ol.plan.h){var q=clamp((y+vh*.9-ol.plan.t)/(vh*.95));plan.style.setProperty('--c',q.toFixed(3));yaz(pk,'transform','translateY('+(620-430*ara(.25,1,clamp((y+vh-ol.plan.t)/(vh+ol.plan.h*.75)))).toFixed(1)+'px)')}
      if(y+vh>ol.mf.t&&y<ol.mf.t+ol.mf.h+vh||yanan){var li=Math.min(kel.length,Math.max(0,Math.floor(clamp((vh*.86-(ol.mf.t-y))/(ol.mf.h+vh*.25))*kel.length*1.1)));while(yanan<li)kel[yanan++].classList.add('on');while(yanan>li)kel[--yanan].classList.remove('on')}
    }
    if(!uzakta){
      var f=hedef-simdi;if(Math.abs(f)>.02){simdi=Math.abs(f)<.4?hedef:simdi+f*.24;cevre()}
      ciz();yaz(cv,'opacity',cizilen>=0&&simdi>.6?'1':'0');if(son)yaz(son,'opacity',son.hazir&&simdi>=N-1.4?'1':'0');
    }
  }
  sabitle();olc();simdi=hedef;requestAnimationFrame(kare);
  function basla(){if(basladi)return;basladi=true;indir()}
  var ilk=$('.bas img');function hazir(){if(d.readyState==='complete')setTimeout(basla,80);else addEventListener('load',function(){setTimeout(basla,80)})}
  if(ilk.complete&&ilk.naturalWidth)hazir();else{ilk.addEventListener('load',hazir);ilk.addEventListener('error',hazir)}addEventListener('scroll',function s(){removeEventListener('scroll',s);setTimeout(basla,300)},{passive:true});setTimeout(basla,5000);
  var gw=innerWidth,z;function boy(){clearTimeout(z);z=setTimeout(function(){if(innerWidth!==gw||innerWidth>820){gw=innerWidth;sabitle()}olc()},100)}
  addEventListener('resize',function(){boy();if(innerWidth>960&&d.body.classList.contains('open'))setOpen(false,false)});addEventListener('orientationchange',boy);addEventListener('pageshow',boy);addEventListener('load',boy);
  new ResizeObserver(boy).observe(main);if(d.fonts)d.fonts.ready.then(boy);
  window.faherFilm=function(){return{tur:tur,N:N,inen:blob.filter(Boolean).length,acik:acik.size,simdi:simdi,hedef:hedef,cizilen:cizilen,hata:hata,br:!!br}};
  }catch(h){root.classList.add('giris-yok');if(window.console)console.error('faher:',h)}
})();
