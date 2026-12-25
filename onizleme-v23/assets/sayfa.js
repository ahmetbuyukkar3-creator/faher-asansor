/* Faher hizmet sayfaları: yalnız mobil menü. */
(function(){
  var d=document,b=d.getElementById('burger'),m=d.getElementById('mnav'),ana=d.querySelector('main');
  if(!b||!m)return;
  function ayar(acik,odak){
    d.body.classList.toggle('open',acik);
    b.setAttribute('aria-expanded',String(acik));
    b.setAttribute('aria-label',acik?'Menüyü kapat':'Menüyü aç');
    m.setAttribute('aria-hidden',String(!acik));
    if(acik){m.removeAttribute('inert');if(ana)ana.setAttribute('inert','');var a=m.querySelector('a');if(a)a.focus();}
    else{m.setAttribute('inert','');if(ana)ana.removeAttribute('inert');if(odak)b.focus();}
  }
  b.addEventListener('click',function(){ayar(!d.body.classList.contains('open'),true)});
  m.addEventListener('click',function(e){if(e.target.closest('a'))ayar(false,false)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.body.classList.contains('open'))ayar(false,true)});
})();
