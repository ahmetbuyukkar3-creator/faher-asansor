/* Faher Asansör: ziyaretçi ölçümü (v21, 12 Ara 2026).
   Google Analytics YALNIZ ziyaretçi "Kabul et" derse yüklenir. Reddederse hiçbir şey yüklenmez, çerez yazılmaz.
   Ölçülen: hangi il / ilçeden gelindiği, hangi sayfaya bakıldığı, siteye nereden gelindiği, telefon ve WhatsApp düğmesine basılması.
   Kimlik, isim, telefon numarası toplanmaz; reklam özellikleri kapalı. Tercih tarayıcıda "faher-cerez" adıyla saklanır. */
(function () {
  'use strict';
  var GA = 'G-836XPF2WDJ';
  var ANAHTAR = 'faher-cerez';
  var W = window, D = document, yuklendi = false, kutu = null;

  function oku() { try { return localStorage.getItem(ANAHTAR); } catch (e) { return null; } }
  function kaydet(v) { try { localStorage.setItem(ANAHTAR, v); } catch (e) { /* gizli pencere: yalnız bu sayfa için */ } }

  function yukle() {
    if (yuklendi || !GA) return;
    yuklendi = true;
    W.dataLayer = W.dataLayer || [];
    W.gtag = function () { W.dataLayer.push(arguments); };
    W.gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    W.gtag('js', new Date());
    W.gtag('config', GA, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = D.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA);
    D.head.appendChild(s);
  }

  function cerezSil() {   // reddedince önceden yazılmış Analytics çerezleri silinir
    var alan = location.hostname.replace(/^www\./, '');
    D.cookie.split(';').forEach(function (c) {
      var ad = c.split('=')[0].trim();
      if (/^_ga/.test(ad)) {
        ['', '; domain=' + alan, '; domain=.' + alan].forEach(function (d) {
          D.cookie = ad + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
        });
      }
    });
  }

  function stil() {
    if (D.getElementById('cerez-stil')) return;
    var st = D.createElement('style'); st.id = 'cerez-stil';
    st.textContent =
      '.faher-cerez{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#fff;color:#0b0b0b;' +
      'border:1px solid #e3e5e9;border-radius:14px;box-shadow:0 10px 30px rgba(11,21,48,.18);padding:16px 18px;font-size:15px;line-height:1.5;font-family:inherit}' +
      '.faher-cerez p{margin:0 0 12px}.faher-cerez-dug{display:flex;gap:10px;flex-wrap:wrap}' +
      '.faher-cerez button{font:inherit;font-weight:600;border-radius:10px;padding:9px 18px;cursor:pointer;border:1px solid #0b1530}' +
      '.faher-cerez .evet{background:#0b1530;color:#fff}.faher-cerez .hayir{background:#fff;color:#0b1530}' +
      '.faher-cerez-ac{background:none;border:0;padding:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;opacity:.8}';
    D.head.appendChild(st);
  }

  function kapat() { if (kutu) { kutu.remove(); kutu = null; } }

  function sor() {
    if (kutu) return;
    stil();
    kutu = D.createElement('div');
    kutu.className = 'faher-cerez';
    kutu.setAttribute('role', 'dialog');
    kutu.setAttribute('aria-label', 'Çerez tercihi');
    kutu.innerHTML =
      '<p>Sitemizi kaç kişinin, hangi şehirden ziyaret ettiğini görmek için izninizle Google Analytics çerezi kullanıyoruz. ' +
      'Adınız, telefonunuz ya da kimliğiniz alınmaz; reklam için kullanılmaz.</p>' +
      '<div class="faher-cerez-dug"><button type="button" class="evet" data-cerez="evet">Kabul et</button>' +
      '<button type="button" class="hayir" data-cerez="hayir">Reddet</button></div>';
    D.body.appendChild(kutu);
  }

  function altBilgiyeEkle() {   // tercihi sonradan değiştirmek için alt bilgide küçük bir bağlantı
    var f = D.querySelector('footer');
    if (!f || f.querySelector('[data-cerez-ac]')) return;
    stil();
    var p = D.createElement('p'); p.style.cssText = 'margin:8px 0 0;font-size:13px;text-align:center';
    p.innerHTML = '<button type="button" class="faher-cerez-ac" data-cerez-ac>Çerez tercihi</button>';
    f.appendChild(p);
  }

  D.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var b = t.closest('[data-cerez]');
    if (b) {
      var v = b.getAttribute('data-cerez');
      kaydet(v); kapat();
      if (v === 'evet') yukle(); else { cerezSil(); if (yuklendi) W.location.reload(); }
      return;
    }
    if (t.closest('[data-cerez-ac]')) { sor(); return; }
    var a = t.closest('a[href]');
    if (a && yuklendi && W.gtag) {
      var h = a.getAttribute('href') || '';
      if (/^tel:/i.test(h)) W.gtag('event', 'telefon_tiklama', { sayfa: location.pathname });
      else if (/wa\.me|whatsapp/i.test(h)) W.gtag('event', 'whatsapp_tiklama', { sayfa: location.pathname });
    }
  }, true);

  function basla() {
    altBilgiyeEkle();
    var izin = oku();
    if (izin === 'evet') yukle(); else if (izin !== 'hayir') sor();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', basla); else basla();
})();
