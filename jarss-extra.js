
/* v59: hero cassia, gold buttons, nav merge, audience numbers off, FAQ links */
(function(){
var IMG='https://cdn.jsdelivr.net/gh/jarssGardens/jarss-cdn@main/data/hero-cassia.jpg';
if(!document.getElementById('jx-v59')){var st=document.createElement('style');st.id='jx-v59';st.textContent=
'.aigc-garses-hero img{object-fit:cover!important;object-position:center 38%!important}'+
'.aigc-garses-hero__overlay{opacity:1!important;background:linear-gradient(270deg,rgba(9,38,21,.88) 0%,rgba(9,38,21,.6) 42%,rgba(9,38,21,.12) 85%)!important}'+
'@media(max-width:767px){.aigc-garses-hero img{object-position:center 30%!important}.aigc-garses-hero__overlay{background:linear-gradient(0deg,rgba(9,38,21,.92) 0%,rgba(9,38,21,.55) 55%,rgba(9,38,21,.1) 100%)!important}}'+
'html body section.aigc-garses-hero a.aigc-garses-hero__btn.aigc-garses-hero__btn--primary{background:#DCF082!important;background-color:#DCF082!important;color:#0D3820!important;border-color:#DCF082!important}'+
'html body section.aigc-garses-hero a.aigc-garses-hero__btn.aigc-garses-hero__btn--primary:hover{background-color:#D3E77A!important}'+
'html body button.btn.btn-outlined{color:#DCF082!important;border-color:#DCF082!important}'+
'.jh-mi,.jh-mi svg,.jh-mi path,.jh-mi rect{color:#A8C23A!important}'+
'.jh-aud .jh-cn{display:none!important}'+
'.jx-faq-a{color:#135029;text-decoration:underline;word-break:break-all}';
document.head.appendChild(st);}
var heroOK=null;(function(){var t=new Image();t.onload=function(){heroOK=true;run()};t.onerror=function(){heroOK=false};t.src=IMG})();
function hero(){if(!heroOK)return;var i=document.querySelector('.aigc-garses-hero img');if(i&&i.getAttribute('src')!==IMG){if(i.parentElement&&i.parentElement.tagName==='PICTURE'){[].slice.call(i.parentElement.querySelectorAll('source')).forEach(function(x){x.remove()})}i.removeAttribute('srcset');i.removeAttribute('sizes');i.setAttribute('src',IMG);i.setAttribute('alt','أشجار كاسيا مزهرة في مشتل حدائق جارسس بالرياض');}}
function nav(){var lis=[].slice.call(document.querySelectorAll('ul.lg\\:flex > li')).filter(function(l){return /^المزيد/.test(l.innerText.trim())});
 if(lis.length<2)return;var keep=lis[0],drop=lis[1];var blog=drop.querySelector('a[href="/blogs"]');var list=keep.querySelector('a').parentElement;
 if(blog&&!keep.querySelector('a[href="/blogs"]')){var a=keep.querySelector('a[href*="/categories/"]');if(a){var c=a.cloneNode(true);c.setAttribute('href','/blogs');c.textContent='المدونة';a.parentNode.insertBefore(c,a);}}
 drop.remove();}
function faq(){if(!/\/faqs/.test(location.pathname))return;[].slice.call(document.querySelectorAll('el-disclosure div, .prose')).forEach(function(d){if(d.dataset.jxl||d.children.length)return;var t=d.textContent;if(!/https?:\/\//.test(t))return;d.dataset.jxl=1;var h=t.replace(/[&<>]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;'}[m]}).replace(/https?:\/\/[^\s<]+[^\s<.,،)]/g,function(u){var lab=/jarss\.sa/.test(u)?'اقرأ المقال':'المصدر';return '<a class="jx-faq-a" href="'+u+'" target="_blank" rel="noopener">'+lab+'</a>'});d.innerHTML=h;});}
function run(){try{hero();nav();faq();}catch(e){}}
run();if(document.readyState!=='complete')window.addEventListener('load',run);
var n=0,iv=setInterval(function(){run();if(++n>20)clearInterval(iv)},500);
})();

/* v59b: copy refresh */
(function(){
var M=[
['جمال الطبيعة يبدأ من هنا','من مشتلنا إلى حديقتك'],
['اكتشف عالم النباتات والأشجار ومستلزمات الزراعة، واستمتع بحلول متكاملة لتنسيق الحدائق وزراعتها بعناية تليق بمساحتك.','نباتات وأشجار مختارة، ومستلزمات زراعة، وتنسيق للحدائق وتنفيذها وصيانتها في الرياض، للمنازل والشركات والمشاريع.'],
['نباتات مختارة وأحواض وأدوات، تصلك جاهزة لتمنح بيتك الحياة.','نباتات داخلية وخارجية وأحواض ومستلزمات، توصيل داخل الرياض.'],
['لاندسكيب متكامل من الفكرة إلى آخر نبتة، بإشراف فريقنا.','زراعة وري وإنارة وصيانة للقصور والمشاريع الخاصة، بإشراف فريقنا.'],
['حدائق منازل وقصور ومقاهٍ نُفّذت قبل انطلاق المتجر، بعناية حتى آخر لمسة.','حدائق منازل وقصور ومقاهٍ نفّذها المؤسس قبل انطلاق المتجر.'],
['التصوّر','التخطيط'],
['نضع تصوراً للمساحة ونختار نباتات تناسب المكان والمناخ.','نختار النباتات المناسبة للمكان والمناخ ونحدد طريقة الري.']
];
function fix(){if(location.pathname!=='/'&&!/^\/(ar|ar-sa)\/?$/.test(location.pathname))return;var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n;while(n=w.nextNode()){var t=n.nodeValue.trim();if(!t)continue;for(var i=0;i<M.length;i++){if(t===M[i][0]){n.nodeValue=n.nodeValue.replace(M[i][0],M[i][1]);break;}}}}
function h2(){[].slice.call(document.querySelectorAll('h2.jh-h2')).forEach(function(h){if(h.textContent.trim()==='من الفكرة إلى الحديقة')h.innerHTML='من المعاينة <em>إلى العناية</em>';});}
var _f=fix;fix=function(){_f();h2();};
fix();var k=0,iv=setInterval(function(){fix();if(++k>20)clearInterval(iv)},500);
})();
/* v64: آراء العملاء بشكلها الأصلي + سطر تقييمات المتجر (الأسماء والنصوص من reviews.json) */
(function () {
  /* إخفاء بطاقة «أضف جارسس إلى شاشة جوالك» في كل الصفحات */
  if (!document.getElementById("jx-v64-app")) {
    var sa = document.createElement("style"); sa.id = "jx-v64-app";
    sa.textContent = "#jbg-app{display:none!important}";
    (document.head || document.documentElement).appendChild(sa);
  }
  var path = location.pathname;
  if (!/^\/([a-z]{2}(-[a-z]{2})?\/?)?$/i.test(path)) return;
  var EN = document.documentElement.lang === "en" || /^\/en(-[a-z]{2})?\//.test(path);
  if (!document.getElementById("jx-v64")) {
    var st = document.createElement("style"); st.id = "jx-v64";
    st.textContent = "#jbg-rv .jd64-st{margin:6px 0 0;font-size:13.5px;color:#D3E77A;text-align:center}";
    (document.head || document.documentElement).appendChild(st);
  }
  function tweak() {
    var rv = document.getElementById("jbg-rv"); if (!rv) return false;
    if (rv.getAttribute("data-v64")) return true;
    rv.setAttribute("data-v64", "1");
    var h = rv.querySelector("h2.t");
    if (h) {
      var p = document.createElement("p"); p.className = "jd64-st";
      p.textContent = EN ? "Also rated 5.0 in our store (4 reviews)" : "وتقييمنا في المتجر 5.0 من 4 تقييمات";
      h.insertAdjacentElement("afterend", p);
    }
    return true;
  }
  var k = 0;
  (function go() { if (tweak() || ++k > 40) return; setTimeout(go, 300); })();
})();
/* v65: المقالات في الرئيسية: كاروسيل في الجوال + ظهور تفاعلي لما يوصلها العميل (بنفس ثيم المتجر) */
(function () {
  if (document.getElementById("jx-v65")) return;
  var st = document.createElement("style"); st.id = "jx-v65";
  st.textContent =
    "@media(max-width:639px){" +
      "#jbg-hb .jbg-g{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;gap:12px!important;padding:4px 16px 16px!important;margin-inline:-16px!important;scrollbar-width:none}" +
      "#jbg-hb .jbg-g::-webkit-scrollbar{display:none}" +
      "#jbg-hb .jbg-c{flex:0 0 78%!important;flex-direction:column!important;scroll-snap-align:center;min-height:0!important}" +
      "#jbg-hb .jbg-c figure{flex:none!important;aspect-ratio:4/3!important;border-inline-start:0!important;overflow:hidden}" +
      "#jbg-hb .jbg-c img{object-fit:cover!important;width:100%!important;height:100%!important;padding:0!important}" +
      "#jbg-hb .jbg-c div{padding:14px 16px!important}" +
      "#jbg-hb .jbg-c h3{-webkit-line-clamp:2!important;min-height:3.1em}" +
      "#jbg-hb .jd65-dots{display:flex;justify-content:center;gap:6px;margin:2px 0 4px}" +
      "#jbg-hb .jd65-dots i{width:6px;height:6px;border-radius:99px;background:rgba(19,80,41,.2);transition:all .3s}" +
      "#jbg-hb .jd65-dots i.on{width:18px;background:#135029}" +
    "}" +
    "@media(min-width:640px){#jbg-hb .jd65-dots{display:none}}" +
    "#jbg-hb .jbg-hc p{display:none!important}" +
    "#jbg-hb.jbg-sec{padding-top:clamp(14px,2.4vw,26px)!important}" +
    "#jbg-hb .jbg-hc{margin-bottom:12px!important}#jbg-hb .jbg-hc h2{margin-bottom:0!important}" +
    "@media(max-width:639px){#jbg-hb .jbg-g{gap:10px!important;padding-top:2px!important;padding-bottom:10px!important}#jbg-hb .jbg-c{flex-basis:80%!important}}" +
    "@media(prefers-reduced-motion:no-preference){" +
      "#jbg-hb.jd65-js .jbg-c{opacity:0;transform:translateY(26px);transition:opacity .7s cubic-bezier(.2,.7,.2,1),transform .7s cubic-bezier(.2,.7,.2,1),box-shadow .3s}" +
      "#jbg-hb.jd65-in .jbg-c{opacity:1;transform:none}" +
      "#jbg-hb.jd65-in .jbg-c:nth-child(2){transition-delay:.12s}#jbg-hb.jd65-in .jbg-c:nth-child(3){transition-delay:.24s}#jbg-hb.jd65-in .jbg-c:nth-child(4){transition-delay:.36s}" +
      "#jbg-hb .jbg-c img{transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}" +
      "#jbg-hb.jd65-in .jbg-c img{animation:jd65z 1.6s cubic-bezier(.2,.7,.2,1) both}" +
      "@keyframes jd65z{from{transform:scale(1.08)}to{transform:scale(1)}}" +
      "@media(hover:hover){#jbg-hb .jbg-c:hover img{transform:scale(1.05)}#jbg-hb .jbg-c:hover{box-shadow:0 18px 40px -24px rgba(13,56,32,.35)}}" +
    "}";
  (document.head || document.documentElement).appendChild(st);
  function setup() {
    var sec = document.getElementById("jbg-hb"); if (!sec) return false;
    var g = sec.querySelector(".jbg-g"); if (!g || !g.children.length) return false;
    if (sec.getAttribute("data-v65")) return true;
    sec.setAttribute("data-v65", "1");
    var cards = g.children;
    if (cards.length > 1) {
      var d = document.createElement("div"); d.className = "jd65-dots"; d.setAttribute("aria-hidden", "true");
      for (var i = 0; i < cards.length; i++) d.appendChild(document.createElement("i"));
      d.firstChild.className = "on"; g.insertAdjacentElement("afterend", d);
      g.addEventListener("scroll", function () {
        var mid = g.getBoundingClientRect().left + g.clientWidth / 2, best = 0, bd = 1e9;
        for (var j = 0; j < cards.length; j++) { var r = cards[j].getBoundingClientRect(), x = Math.abs(r.left + r.width / 2 - mid); if (x < bd) { bd = x; best = j; } }
        for (var k = 0; k < d.children.length; k++) d.children[k].className = k === best ? "on" : "";
      }, { passive: true });
    }
    if ("IntersectionObserver" in window && !(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      sec.classList.add("jd65-js");
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { sec.classList.add("jd65-in"); io.disconnect(); } }); }, { threshold: 0.2 });
      io.observe(sec);
    }
    return true;
  }
  var n = 0;
  (function go() { if (setup() || ++n > 40) return; setTimeout(go, 300); })();
})();
/* v67: شريط زد العلوي (كود JARSS): الضغط عليه ينسخ الكود ويطلع «تم نسخ الكود» */
(function () {
  if (window.__jx67) return; window.__jx67 = 1;
  var EN = document.documentElement.lang === "en" || /^\/en(-[a-z]{2})?\//.test(location.pathname);
  var st = document.createElement("style"); st.id = "jx-v67";
  st.textContent = ".jd67-bar{cursor:pointer;-webkit-tap-highlight-color:transparent}" +
    ".jd67-t{position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translate(-50%,-8px);z-index:2147483000;background:#135029;color:#fff;font:inherit;font-size:13.5px;font-weight:700;padding:10px 18px;border-radius:999px;box-shadow:0 12px 30px -12px rgba(13,56,32,.6);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}" +
    ".jd67-t.on{opacity:1;transform:translate(-50%,0)}";
  (document.head || document.documentElement).appendChild(st);
  function toast(msg) {
    var t = document.querySelector(".jd67-t");
    if (!t) { t = document.createElement("div"); t.className = "jd67-t"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 1800);
  }
  function copy() {
    var ok = function () { toast(EN ? "Code JARSS copied" : "تم نسخ الكود JARSS"); };
    try { navigator.clipboard.writeText("JARSS").then(ok, fallback); } catch (e) { fallback(); }
    function fallback() { var a = document.createElement("textarea"); a.value = "JARSS"; a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (x) {} a.remove(); ok(); }
  }
  function find() {
    var vw = window.innerWidth, best = null;
    var els = document.body ? document.body.querySelectorAll("div,section,aside,a,p,span") : [];
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (e.closest("main,footer,#jbg-rv,#jbg-hb,#jh-top,#jh-bottom")) continue;
      if ((e.textContent || "").indexOf("JARSS") < 0 || e.textContent.length > 400) continue;
      var r = e.getBoundingClientRect(); if (r.top > 260 || r.height > 140 || r.width < vw * 0.55) continue;
      if (!/JARSS\)?/.test(e.textContent) || !/199/.test(e.textContent)) continue;
      best = e; /* آخر عنصر مطابق يكون الأعمق؛ نطلع لأوسع حاوية مطابقة */
    }
    if (!best) return null;
    var p = best;
    while (p.parentElement && p.parentElement !== document.body) {
      var r2 = p.parentElement.getBoundingClientRect();
      if (r2.height > 140 || r2.top > 260) break;
      p = p.parentElement;
    }
    return p;
  }
  var n = 0;
  (function go() {
    var bar = find();
    if (bar && !bar.classList.contains("jd67-bar")) {
      bar.classList.add("jd67-bar");
      bar.setAttribute("title", EN ? "Tap to copy the code" : "اضغط لنسخ الكود");
      bar.addEventListener("click", function (ev) { if (ev.target.closest("a[href]") && !/JARSS/.test(ev.target.textContent)) return; ev.preventDefault(); copy(); });
      return;
    }
    if (++n < 30) setTimeout(go, 400);
  })();
})();

/* v68: official address = 7629 Musa Al Razi St, Al Aqiq (matches Zid & Merchant Center) */
(function () {
  var R = [["طريق الأمير محمد بن سلمان", "شارع موسى الرازي"], ["Prince Mohammed bin Salman Rd", "Musa Al Razi St"]];
  function fix(root) {
    var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var t = n.nodeValue;
      if (t.indexOf("العقيق") < 0 && t.indexOf("Al Aqiq") < 0) continue;
      for (var i = 0; i < R.length; i++) if (t.indexOf(R[i][0]) > -1) t = t.split(R[i][0]).join(R[i][1]);
      if (t !== n.nodeValue) n.nodeValue = t;
    }
  }
  function run() { try { fix(); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  try { var tm; new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(run, 150); }).observe(document.documentElement, { childList: true, subtree: true, characterData: false }); } catch (e) {}
})();

/* v69: company profile page is public now (Abdullah 27/12): index, follow */
(function () {
  if (!/\/pages\/profile\/?$/.test(location.pathname)) return;
  function fix() {
    try {
      var m = document.querySelector('meta[name="robots"]');
      if (!m) { m = document.createElement("meta"); m.name = "robots"; document.head.appendChild(m); }
      if (m.content !== "index, follow") m.content = "index, follow";
    } catch (e) {}
  }
  fix(); [300, 1000, 2500, 5000].forEach(function (t) { setTimeout(fix, t); });
})();

/* v70: TikTok pixel (Abdullah 27/12) - browser pixel, ID DCOF3ARC77U2RQ0NOMR0 */
(function () {
  if (window.__jarssTT) return; window.__jarssTT = 1;
  try {
    !function (w, d, t) {
      w.TiktokAnalyticsObject = t; var ttq = w[t] = w[t] || [];
      ttq.methods = ["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];
      ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; };
      for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
      ttq.instance = function (t) { for (var e = ttq._i[t] || [], n = 0; n < ttq.methods.length; n++) ttq.setAndDefer(e, ttq.methods[n]); return e; };
      ttq.load = function (e, n) { var r = "https://analytics.tiktok.com/i18n/pixel/events.js", o = n && n.partner; ttq._i = ttq._i || {}, ttq._i[e] = [], ttq._i[e]._u = r, ttq._t = ttq._t || {}, ttq._t[e] = +new Date, ttq._o = ttq._o || {}, ttq._o[e] = n || {}; n = d.createElement("script"); n.type = "text/javascript", n.async = !0, n.src = r + "?sdkid=" + e + "&lib=" + t; e = d.getElementsByTagName("script")[0]; e.parentNode.insertBefore(n, e); };
      ttq.load('DCOF3ARC77U2RQ0NOMR0');
      ttq.page();
    }(window, document, 'ttq');
    if (/\/products\//.test(location.pathname)) {
      setTimeout(function () { try { var m = function (k) { var e = document.querySelector('meta[property="' + k + '"]'); return e && e.content; }; var id = m('product:retailer_item_id'), pr = parseFloat(m('product:price:amount')) || undefined, h1 = document.querySelector('h1'); window.ttq.track('ViewContent', { content_id: id || undefined, content_name: h1 ? h1.textContent.trim() : undefined, contents: id ? [{ content_id: id, content_type: 'product', content_name: h1 ? h1.textContent.trim() : undefined, price: pr, quantity: 1 }] : undefined, content_type: 'product', value: pr, currency: 'SAR' }); } catch (e) {} }, 1500);
    }
  } catch (e) {}
})();

/* v71: honest wording (no "design" as a service) + alt for images missing it (Abdullah 27/12) */
(function () {
  if (window.__jarssV71) return; window.__jarssV71 = 1;
  var R = [
    ["تصميم وتنفيذ وصيانة باحتراف", "تنسيق وتنفيذ وصيانة باحتراف"],
    ["تصميم وتنفيذ وصيانة للمداخل", "تنسيق وتنفيذ وصيانة للمداخل"],
    ["نصمم المساحة الخضراء", "ننسّق المساحة الخضراء"],
    ["من التصميم حتى آخر لمسة", "من المعاينة حتى آخر لمسة"],
    ["من التصميم حتى الصيانة", "من التوريد حتى الصيانة"],
    ["تصميم وتنسيق الحدائق", "تنسيق الحدائق واللاندسكيب"],
    ["نصمّم المساحة الخارجية وننسّق نباتاتها", "ننسّق المساحة الخارجية ونختار نباتاتها"],
    ["Professional design, build and care", "Professional landscaping, installation and care"],
    ["Design, installation and maintenance for", "Landscaping, installation and maintenance for"],
    ["we design, plant and care for", "we landscape, plant and care for"],
    ["from design to the final touch", "from the site visit to the final touch"],
    ["from design to maintenance", "from supply to maintenance"],
    ["garden design and landscaping solutions", "garden landscaping solutions"],
    ["Landscape design", "Garden landscaping"],
    ["Landscape Design", "Garden Landscaping"]
  ];
  var EXACT = { "التصميم": "التخطيط", "Design": "Planning" };
  var en = /^\/en(\/|$)/.test(location.pathname) || document.documentElement.lang === "en";
  var ALT = en ? "JARSS Gardens - plants, trees and landscaping in Riyadh" : "حدائق جارسس - نباتات وأشجار وتنسيق حدائق في الرياض";
  function fixText(root) {
    try {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) {
        var v = n.nodeValue; if (!v || v.length < 4 && !EXACT[v.trim()]) continue;
        var p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(p.nodeName)) continue;
        var o = v;
        for (var i = 0; i < R.length; i++) if (v.indexOf(R[i][0]) > -1) v = v.split(R[i][0]).join(R[i][1]);
        var t = v.trim(); if (EXACT[t] && /^H[1-6]$|^B$|^STRONG$/.test(p.nodeName)) v = v.replace(t, EXACT[t]);
        if (v !== o) n.nodeValue = v;
      }
    } catch (e) {}
  }
  function fixAlt() {
    try {
      var im = document.querySelectorAll("main img:not([alt]),main img[alt='']:not([aria-hidden]),.product img[alt=''],img:not([alt])");
      for (var i = 0; i < im.length; i++) {
        var x = im[i]; if (x.closest("[aria-hidden=true]") || x.width && x.width < 24) continue; var box = x.closest("a,article,figure,li,section"), h = box && box.querySelector("h1,h2,h3,h4,figcaption,[class*=title],[class*=name]");
        var pt = /\/products\//.test(location.pathname) && document.querySelector("h1"); var t = (pt && !box) ? pt.textContent : h && (h.textContent || "").replace(/\s+/g, " ").trim();
        x.setAttribute("alt", t && (t = t.replace(/\s+/g, " ").trim()) && t.length < 90 ? t + (en ? " - JARSS Gardens" : " - حدائق جارسس") : ALT);
      }
    } catch (e) {}
  }
  function run() { if (document.body) { fixText(document.body); fixAlt(); } }
  var tm, mo = new MutationObserver(function () { clearTimeout(tm); tm = setTimeout(run, 120); });
  function start() { run(); try { mo.observe(document.body, { childList: true, subtree: true }); setTimeout(function () { mo.disconnect(); run(); }, 8000); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

/* v73: richer product image alt on product pages (Abdullah 28/12) */
(function () {
  if (!/\/products\//.test(location.pathname) || window.__jarssV73) return; window.__jarssV73 = 1;
  var en = /^\/en(\/|$)/.test(location.pathname);
  function run() {
    try {
      var h = document.querySelector("h1"); if (!h) return;
      var n = h.textContent.replace(/\s+/g, " ").trim(); if (!n || n.length > 80) return;
      var suf = en ? " in Riyadh - JARSS Gardens" : " في الرياض - حدائق جارسس";
      var im = document.querySelectorAll("img[alt]");
      for (var i = 0; i < im.length; i++) {
        var a = im[i].getAttribute("alt") || "";
        if (im[i].closest("[aria-hidden=true]") || a.indexOf(suf) > -1) continue;
        var m = a.match(/^(.*?)(\s*-\s*(صورة|Image)\s*(\d+))?$/);
        if (m && m[1].trim() === n) im[i].setAttribute("alt", n + suf + (m[4] ? (en ? " - image " : " - صورة ") + m[4] : ""));
      }
    } catch (e) {}
  }
  var c = 0, t = setInterval(function () { run(); if (++c > 8) clearInterval(t); }, 700);
})();

/* v74: TikTok funnel events via Zid storefront hooks (AddToCart, InitiateCheckout, CompletePayment) with content_id = Zid product id (= feed g:id) */
(function () {
  if (window.__jarssV74) return; window.__jarssV74 = 1;
  function num(v) { v = parseFloat(String(v == null ? "" : v).replace(/[^0-9.]/g, "")); return isFinite(v) ? v : undefined; }
  function items(o, d) {
    var out = []; d = d || 0; if (!o || d > 4) return out;
    if (Array.isArray(o)) { o.forEach(function (x) { out = out.concat(items(x, d + 1)); }); return out; }
    if (typeof o !== "object") return out;
    var id = o.product_id || o.productId || o.item_id || o.id;
    if (id && (o.price != null || o.quantity != null || o.item_name || o.name)) {
      out.push({ content_id: String(id), content_type: "product", content_name: o.name || o.item_name, price: num(o.price || o.sale_price), quantity: num(o.quantity) || 1 });
      return out;
    }
    for (var k in o) if (o[k] && typeof o[k] === "object") out = out.concat(items(o[k], d + 1));
    return out;
  }
  function total(o, its) {
    var t = o && (o.total || o.value || o.order_total || o.totals && o.totals.total || o.cart_total);
    if (t && typeof t === "object") t = t.value || t.amount;
    t = num(t); if (t != null) return t;
    var s = 0; its.forEach(function (x) { s += (x.price || 0) * (x.quantity || 1); }); return s || undefined;
  }
  function send(ev, data) {
    try {
      if (!window.ttq) return;
      var its = items(data), seen = {}, uniq = its.filter(function (x) { if (seen[x.content_id]) return false; seen[x.content_id] = 1; return true; });
      var p = { contents: uniq.length ? uniq : undefined, content_type: "product", value: total(data, uniq), currency: "SAR" };
      var oid = data && (data.order_id || data.transaction_id || data.order && data.order.id);
      if (ev === "CompletePayment") { var k = "jtt_cp_" + (oid || ""); if (oid && sessionStorage.getItem(k)) return; if (oid) sessionStorage.setItem(k, 1); }
      window.ttq.track(ev, p, oid ? { event_id: ev + "_" + oid } : undefined);
    } catch (e) {}
  }
  var MAP = { zidAddCartEventTracking: "AddToCart", zidInitiateCheckoutEventTracking: "InitiateCheckout", zidPurchaseEventTracking: "CompletePayment" };
  function wrap() {
    Object.keys(MAP).forEach(function (n) {
      var f = window[n]; if (typeof f !== "function" || f.__jtt) return;
      var w = function (win, a) { try { send(MAP[n], a); } catch (e) {} return f.apply(this, arguments); };
      w.__jtt = 1; window[n] = w;
    });
  }
  wrap(); var c = 0, t = setInterval(function () { wrap(); if (++c > 40) clearInterval(t); }, 500);
})();

/* v75: full-bleed bright hero under glass bar+header (home), footer grid */
(function () {
  var css =
    /* footer: 3 tidy columns, drop empty cell */
    "footer#footer .theme-container>.grid>div:empty{display:none!important}" +
    "@media(min-width:1024px){footer#footer .theme-container>.grid{grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) minmax(0,1fr)!important;gap:56px!important;align-items:start}}" +
    "@media(min-width:768px) and (max-width:1023px){footer#footer .theme-container>.grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:36px!important}}" +
    /* full hero */
    "html.jfh body>div.sticky.top-0.z-50{position:fixed!important;top:0;left:0;right:0;background:transparent!important;transition:background .3s}" +
    "html.jfh body>div.sticky.top-0.z-50 header{background:transparent!important;border:0!important}" +
    "html.jfh body>div.sticky.top-0.z-50:has(header dialog[open]){background:#F3F5EE!important}html.jfh header dialog[open]{top:var(--jfh-h,88px)!important}" +
    "html.jfh main#main{padding-top:0!important;margin-top:0!important}" +
    "html.jfh main#main>.aigc-section:first-child,html.jfh main#main>.aigc-section:first-child>section.aigc-garses-hero{margin:0!important;padding-top:0}" +
    "html.jfh section.aigc-garses-hero{margin:0!important;border-radius:0!important;width:100%!important;max-width:none!important;height:100vh!important;height:100svh!important;min-height:560px!important;box-shadow:none!important}" +
    "html.jfh section.aigc-garses-hero__media,html.jfh .aigc-garses-hero__media{inset:0!important;padding:0!important}html.jfh .aigc-garses-hero__media picture,html.jfh .aigc-garses-hero__media img{display:block;width:100%!important;height:100%!important}html.jfh section.aigc-garses-hero img{object-fit:cover!important;object-position:center 42%!important;filter:saturate(1.06) brightness(1.04)}" +
    "@keyframes jfhkb{0%{transform:scale(1.04) translate3d(0,0,0)}100%{transform:scale(1.16) translate3d(-2.5%,-2%,0)}}html.jfh section.aigc-garses-hero img{transform-origin:60% 40%;animation:jfhkb 20s ease-in-out infinite alternate;will-change:transform}html.jfh section.aigc-garses-hero:hover img{transform:none}@media(prefers-reduced-motion:reduce){html.jfh section.aigc-garses-hero img{animation:none}}" +
    "html.jfh section.aigc-garses-hero{display:flex!important;align-items:center}html.jfh .aigc-garses-hero__inner{width:100%}" +
    "html.jfh .aigc-garses-hero__overlay{background:linear-gradient(180deg,rgba(9,38,21,.28) 0%,rgba(9,38,21,0) 24%),linear-gradient(270deg,rgba(9,38,21,.62) 0%,rgba(9,38,21,.34) 34%,rgba(9,38,21,0) 66%)!important}" +
    "[dir=ltr] html.jfh .aigc-garses-hero__overlay,html.jfh[dir=ltr] .aigc-garses-hero__overlay{background:linear-gradient(180deg,rgba(9,38,21,.28) 0%,rgba(9,38,21,0) 24%),linear-gradient(90deg,rgba(9,38,21,.62) 0%,rgba(9,38,21,.34) 34%,rgba(9,38,21,0) 66%)!important}" +
    "html.jfh section.aigc-garses-hero h1,html.jfh section.aigc-garses-hero h2{text-shadow:0 2px 24px rgba(0,0,0,.28)}" +
    "html.jfh section.aigc-garses-hero p{text-shadow:0 1px 14px rgba(0,0,0,.3)}" +
    "html.jfh.jfh-s body>div.sticky.top-0.z-50{background:linear-gradient(180deg,rgba(247,250,244,.72),rgba(247,250,244,0))!important}" +
    "@media(max-width:767px){html.jfh section.aigc-garses-hero{height:100vh!important;height:100lvh!important}html.jfh body>div.sticky.top-0.z-50{padding-top:env(safe-area-inset-top)}}" +
    "@media(max-width:767px){html.jfh body>div.sticky.top-0.z-50 header>nav,html.jfh body>div.sticky.top-0.z-50 header .theme-container{background:rgba(255,255,255,.72)!important;-webkit-backdrop-filter:blur(16px) saturate(1.5);backdrop-filter:blur(16px) saturate(1.5);border-radius:22px;box-shadow:0 10px 30px -18px rgba(9,38,21,.45)}html.jfh section.aigc-garses-hero{min-height:600px!important;align-items:flex-end!important}html.jfh .aigc-garses-hero__inner{padding-bottom:calc(104px + env(safe-area-inset-bottom))}html.jfh section.aigc-garses-hero img{object-position:center 35%!important}" +
    "html.jfh .aigc-garses-hero__overlay,html.jfh[dir=ltr] .aigc-garses-hero__overlay{background:linear-gradient(180deg,rgba(9,38,21,.3) 0%,rgba(9,38,21,0) 22%),linear-gradient(0deg,rgba(9,38,21,.72) 0%,rgba(9,38,21,.38) 34%,rgba(9,38,21,0) 58%)!important}}";
  var st = document.createElement("style"); st.id = "jfh-css"; st.textContent = css; document.head.appendChild(st);
  function home() { var p = location.pathname.replace(/\/+$/, ""); return p === "" || /^\/(ar|en)(-sa)?$/.test(p); }
  function apply() {
    var h = document.querySelector("main#main section.aigc-garses-hero");
    var first = h && h.closest(".aigc-section");
    var ok = home() && h && first && first === document.querySelector("main#main>.aigc-section");
    document.documentElement.classList.toggle("jfh", !!ok);
    if (ok) {
      var vp = document.querySelector('meta[name="viewport"]');
      if (vp && vp.content.indexOf("viewport-fit") < 0) vp.setAttribute("content", vp.content + ", viewport-fit=cover");
    }
    if (ok) {
      var bar = document.querySelector("body>div.sticky.top-0.z-50");
      var pad = bar ? Math.round(bar.getBoundingClientRect().height) : 140;
      document.documentElement.style.setProperty("--jfh-h", pad + "px");
      var inner = h.querySelector(".aigc-garses-hero__inner");
      if (inner) inner.style.paddingTop = (pad + 12) + "px";
    }
  }
  function foot() {
    var g = document.querySelector("footer#footer .theme-container>.grid"); if (!g) return;
    [].slice.call(g.children).forEach(function (c) { if (!c.textContent.trim() && !c.querySelector("img,svg,a")) c.style.display = "none"; });
  }
  function onScroll() { document.documentElement.classList.toggle("jfh-s", window.scrollY > 40); }
  apply(); window.addEventListener("scroll", onScroll, { passive: true });
  var n = 0, t = setInterval(function () { apply(); foot(); if (++n > 20) clearInterval(t); }, 400);
  window.addEventListener("resize", apply);
})();

/* v76: luxury promo bar (static, deep green + gold code chip) + dark luxury footer
   BAR_ON=false since v77 (owner preferred the original light bar under the hero). Set true to restore. */
(function () {
  var BAR_ON = false, FOOTER_ON = false; /* v77: owner preferred the original footer too */
  var AR = (document.documentElement.lang || "ar").indexOf("en") !== 0;
  var G = "#0B1711", GR = "#0D3820", AU = "#DCF082", AU2 = "#A8C23A", CR = "#F3EAD3";
  var css =
    /* promo bar */
    ".jd67-bar{background:" + GR + "!important;border:1px solid rgba(220,240,130,.28)!important;box-shadow:0 10px 28px -18px rgba(11,23,17,.7)!important;min-height:40px!important;overflow:hidden}" +
    ".jd67-bar>*:not(.jpb){display:none!important}.jd67-bar::before,.jd67-bar::after{display:none!important;content:none!important}" +
    ".jpb{display:flex;align-items:center;justify-content:center;gap:12px;height:40px;padding:0 18px;color:" + CR + ";font-size:13.5px;font-weight:500;letter-spacing:.01em;white-space:nowrap}" +
    ".jpb .d{width:5px;height:5px;transform:rotate(45deg);background:" + AU + ";opacity:.9;flex:none}" +
    ".jpb b{font-family:Montserrat,'IBM Plex Sans Arabic',sans-serif;font-weight:600;font-size:12px;letter-spacing:.22em;color:" + AU + ";border:1px solid rgba(220,240,130,.6);border-radius:999px;padding:4px 10px 4px 12px;line-height:1;direction:ltr}" +
    ".jpb small{font-size:11.5px;color:rgba(243,234,211,.6);font-weight:400}" +
    ".jd67-bar .jpb span{color:" + CR + "!important}.jd67-bar .jpb b{color:" + AU + "!important}.jd67-bar .jpb small{color:rgba(243,234,211,.62)!important}.jd67-bar:hover .jpb b{color:" + GR + "!important}" +
    ".jd67-bar:hover .jpb b{background:" + AU + ";color:" + GR + "}" +
    "html.jfh .jd67-bar{background:rgba(13,56,32,.8)!important;-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4)}" +
    "@media(max-width:767px){.jpb{gap:8px;font-size:12.5px;padding:0 10px}.jpb small{display:none}.jpb b{font-size:11px;letter-spacing:.18em;padding:4px 8px 4px 10px}}" +
    /* footer */
    "footer#footer{background:" + G + "!important;padding:0!important;margin-top:48px!important;position:relative;color:rgba(243,234,211,.74)}" +
    "footer#footer::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(220,240,130,.7),transparent)}" +
    "footer#footer>.theme-container{background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:64px clamp(20px,5vw,72px) 28px!important;max-width:1280px}" +
    "footer#footer h1,footer#footer h2,footer#footer h3,footer#footer h4,footer#footer h5,footer#footer h6,footer#footer strong,footer#footer .font-bold,footer#footer .font-semibold{color:" + CR + "!important}" +
    "footer#footer p,footer#footer li,footer#footer span,footer#footer a{color:rgba(243,234,211,.72)!important}" +
    "footer#footer a:hover{color:" + AU + "!important}" +
    "footer#footer [class*=bg-primary],footer#footer [class*=bg-accent]{background:" + AU2 + "!important}" +
    "footer#footer .grid>div:first-child img{filter:brightness(0) invert(.93) sepia(.25)}" +
    "footer#footer h3::after{background:linear-gradient(90deg," + AU2 + " 0%," + AU + " 100%)!important;opacity:.9}" +
    "footer#footer>.theme-container::before,footer#footer>.theme-container::after{background:linear-gradient(90deg," + AU2 + "," + AU + ")!important;opacity:.85}" +
    "footer#footer ul li.flex{background:rgba(255,255,255,.035)!important;border:1px solid rgba(220,240,130,.28)!important;border-radius:999px!important}" +
    "footer#footer ul li.flex svg{color:" + AU + "!important}" +
    "footer#footer .grid a.text-foreground:has(svg){width:42px;height:42px;display:inline-flex;align-items:center;justify-content:center;border-radius:999px!important;background:transparent!important;border:1px solid rgba(220,240,130,.45)!important;color:" + AU + "!important}footer#footer .grid a.text-foreground:has(svg) *{color:inherit!important}footer#footer .grid a.text-foreground:has(svg):hover{background:" + AU + "!important;color:" + G + "!important}" +
    "footer#footer a.text-foreground[class*=rounded]{background:transparent!important;border:1px solid rgba(220,240,130,.45)!important;color:" + AU + "!important;transition:background .25s,color .25s}" +
    "footer#footer a.text-foreground[class*=rounded] *{color:inherit!important;fill:currentColor}" +
    "footer#footer a.text-foreground[class*=rounded]:hover{background:" + AU + "!important;color:" + G + "!important}" +
    "footer#footer .border-t{border-color:rgba(220,240,130,.18)!important;margin-top:44px!important}" +
    "footer#footer .border-t img{background:#fff!important;border-radius:6px!important}" +
    "@media(max-width:767px){footer#footer>.theme-container{padding:48px 22px calc(96px + env(safe-area-inset-bottom))!important}}";
  if (!BAR_ON) css = css.replace(/\.jd67-bar[^}]*}|\.jpb[^}]*}|html\.jfh \.jd67-bar[^}]*}|@media\(max-width:767px\)\{\.jpb[^}]*}[^}]*}[^}]*}[^}]*}/g, "");
  if (!FOOTER_ON) css = css.replace(/footer#footer[^{]*\{[^}]*\}/g, "").replace(/@media\(max-width:767px\)\{\}/g, "");
  var st = document.createElement("style"); st.id = "jv76"; st.textContent = css; document.head.appendChild(st);
  function bar() {
    var b = document.querySelector(".jd67-bar"); if (!b || b.querySelector(".jpb")) return;
    var d = document.createElement("div"); d.className = "jpb";
    d.innerHTML = AR
      ? '<i class="d"></i><span>شحن مجاني للطلبات من 199 ريال</span><b>JARSS</b><small>اضغط لنسخ الكود</small>'
      : '<i class="d"></i><span>Free shipping on orders from 199 SAR</span><b>JARSS</b><small>Tap to copy</small>';
    b.appendChild(d);
  }
  if (BAR_ON) { bar(); var n = 0, t = setInterval(function () { bar(); if (++n > 25) clearInterval(t); }, 300); }
})();

/* v77: original-style light promo strip placed under the home hero (Zid announcement bar turned off) */
(function () {
  var EN = (document.documentElement.lang || "").indexOf("en") === 0;
  var TXT = EN ? "Spend SAR 199+ and get your SAR 40 delivery fee off with code JARSS" : "اطلب بـ 199 ريال أو أكثر ونخصم لك رسوم التوصيل 40 ريال بكود JARSS";
  var css =
    "#jpb2{position:relative;margin:18px clamp(12px,2vw,24px) 0;border-radius:16px;overflow:hidden;cursor:pointer;-webkit-tap-highlight-color:transparent;" +
    "background:linear-gradient(90deg,rgba(255,255,255,.55),rgba(255,255,255,.92) 40%,rgba(255,255,255,.92) 60%,rgba(255,255,255,.55));border:1px solid rgba(19,80,41,.10);box-shadow:0 12px 30px -22px rgba(13,56,32,.45);display:flex;align-items:center;height:56px}" +
    "#jpb2 .tg{flex:none;width:46px;height:100%;display:flex;align-items:center;justify-content:center;background:#D7F10B;color:#135029}" +
    "#jpb2 .tg svg{width:20px;height:20px}" +
    "#jpb2 .vw{flex:1;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}" +
    "#jpb2 .tr{display:inline-flex;white-space:nowrap;animation:jpb2 36s linear infinite}" +
    "#jpb2 .tr span{padding:0 44px;font-size:14px;font-weight:700;color:#135029}" +
    "[dir=rtl] #jpb2 .tr{animation-name:jpb2r}" +
    "@keyframes jpb2{from{transform:translateX(0)}to{transform:translateX(-50%)}}@keyframes jpb2r{from{transform:translateX(0)}to{transform:translateX(50%)}}" +
    "#jpb2:hover .tr{animation-play-state:paused}" +
    "@media(prefers-reduced-motion:reduce){#jpb2 .tr{animation:none}}" +
    "@media(max-width:767px){#jpb2{height:48px;margin:12px 12px 0;border-radius:14px}#jpb2 .tg{width:40px}#jpb2 .tr span{font-size:13px;padding:0 30px}}";
  var st = document.createElement("style"); st.id = "jv77"; st.textContent = css; document.head.appendChild(st);
  function toast(m) {
    var t = document.querySelector(".jd67-t");
    if (!t) { t = document.createElement("div"); t.className = "jd67-t"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = m; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 1800);
  }
  function copy() {
    var ok = function () { toast(EN ? "Code JARSS copied" : "تم نسخ الكود JARSS"); };
    try { navigator.clipboard.writeText("JARSS").then(ok, fb); } catch (e) { fb(); }
    function fb() { var a = document.createElement("textarea"); a.value = "JARSS"; a.style.position = "fixed"; a.style.opacity = "0"; document.body.appendChild(a); a.select(); try { document.execCommand("copy"); } catch (x) {} a.remove(); ok(); }
  }
  function add() {
    if (document.getElementById("jpb2")) return true;
    var h = document.querySelector("main#main section.aigc-garses-hero"); if (!h) return false;
    var host = h.closest(".aigc-section") || h;
    var b = document.createElement("div"); b.id = "jpb2"; b.setAttribute("role", "button"); b.setAttribute("tabindex", "0");
    b.setAttribute("title", EN ? "Tap to copy the code" : "اضغط لنسخ الكود");
    var one = "<span>" + TXT + "</span>", row = one + one + one + one;
    b.innerHTML = '<div class="tg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5"/></svg></div><div class="vw"><div class="tr">' + row + row + "</div></div>";
    b.addEventListener("click", copy); b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); copy(); } });
    host.parentNode.insertBefore(b, host.nextSibling);
    return true;
  }
  if (!add()) { var n = 0, t = setInterval(function () { if (add() || ++n > 30) clearInterval(t); }, 300); }
})();

/* v79: footer about — Zid now holds the text in both languages; drop the injected duplicate */
(function(){
  function run(){
    var inj=document.querySelectorAll('footer [data-jh-about]'); if(!inj.length) return;
    var box=inj[0].parentNode, other=false;
    [].forEach.call(box.querySelectorAll('p'),function(p){ if(!p.hasAttribute('data-jh-about')&&p.textContent.trim().length>20) other=true; });
    if(other) [].forEach.call(inj,function(n){ n.remove(); });
  }
  run(); setTimeout(run,800); setTimeout(run,2500);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run);
})();

/* v80: مساعد جارسس — chat widget (off until ASSIST_URL is set) */
(function(){
  var ASSIST_URL = ""; /* رابط Cloudflare Worker بعد النشر */
  if (!ASSIST_URL || window.__jasst) return; window.__jasst = 1;
  var EN = /^\/en(-[a-z]{2})?(\/|$)/.test(location.pathname);
  var L = function(a,e){return EN?e:a};
  var K = 'jasst_v1', hist = [];
  try { hist = JSON.parse(sessionStorage.getItem(K) || '[]'); } catch(e) {}
  var css = '#jas-b{position:fixed;z-index:60;bottom:calc(150px + env(safe-area-inset-bottom));left:16px;height:52px;padding:0 18px 0 14px;border-radius:26px;border:1px solid rgba(168,194,58,.55);background:#0D3820;color:#F3F5EE;font:600 14px "IBM Plex Sans Arabic",system-ui;display:flex;align-items:center;gap:8px;box-shadow:0 10px 28px -12px rgba(13,56,32,.55);cursor:pointer}'
  + '#jas-b svg{width:20px;height:20px;stroke:#CFE36E;fill:none;stroke-width:1.7}'
  + '@media(min-width:768px){#jas-b{bottom:96px;left:24px}}'
  + '#jas-p{position:fixed;z-index:61;inset:auto 12px calc(12px + env(safe-area-inset-bottom)) 12px;height:min(640px,82svh);background:#F7F8F3;border-radius:22px;border:1px solid rgba(13,56,32,.12);box-shadow:0 24px 60px -24px rgba(13,56,32,.5);display:none;flex-direction:column;overflow:hidden;font-family:"IBM Plex Sans Arabic",system-ui;direction:' + (EN?'ltr':'rtl') + '}'
  + '@media(min-width:768px){#jas-p{inset:auto auto 24px 24px;width:400px}}'
  + '#jas-p.on{display:flex}#jas-h{background:#0D3820;color:#F3F5EE;padding:14px 16px;display:flex;align-items:center;gap:10px}'
  + '#jas-h b{font-size:15px;font-weight:600}#jas-h small{display:block;color:#CFE36E;font-size:12px;font-weight:400}#jas-x{margin-inline-start:auto;background:none;border:0;color:#F3F5EE;font-size:22px;cursor:pointer;width:36px;height:36px}'
  + '#jas-m{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px}'
  + '.jas-q,.jas-a{max-width:86%;padding:10px 13px;border-radius:16px;font-size:14px;line-height:1.7;white-space:pre-wrap;word-wrap:break-word}'
  + '.jas-q{align-self:flex-end;background:#0D3820;color:#fff;border-end-end-radius:4px}.jas-a{align-self:flex-start;background:#fff;color:#16261b;border:1px solid rgba(13,56,32,.08);border-end-start-radius:4px}'
  + '.jas-a a{color:#0D3820;font-weight:600}.jas-c{display:flex;gap:8px;overflow-x:auto;padding:2px 0}.jas-c a{flex:0 0 150px;background:#fff;border:1px solid rgba(168,194,58,.35);border-radius:14px;padding:10px;text-decoration:none;color:#16261b;font-size:13px}'
  + '.jas-c a span{display:block;color:#5E7A12;font-weight:600;margin-top:4px}.jas-w{align-self:flex-start;background:#1f8f4e;color:#fff;border-radius:22px;padding:10px 16px;text-decoration:none;font-size:14px;font-weight:600}'
  + '.jas-s{display:flex;flex-wrap:wrap;gap:6px}.jas-s button{background:#fff;border:1px solid rgba(13,56,32,.15);border-radius:18px;padding:7px 12px;font:13px "IBM Plex Sans Arabic";color:#0D3820;cursor:pointer}'
  + '#jas-f{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(13,56,32,.08);background:#fff}#jas-i{flex:1;border:1px solid rgba(13,56,32,.18);border-radius:22px;padding:10px 14px;font:15px "IBM Plex Sans Arabic";outline:none}'
  + '#jas-i:focus{border-color:#A8C23A}#jas-go{width:44px;height:44px;border-radius:50%;border:0;background:#0D3820;color:#CFE36E;font-size:18px;cursor:pointer}'
  + '.jas-dot{align-self:flex-start;color:#6b7a6f;font-size:13px}#jas-n{font-size:11px;color:#6b7a6f;text-align:center;padding:0 10px 8px;background:#fff}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var b = document.createElement('button'); b.id = 'jas-b'; b.type = 'button'; b.setAttribute('aria-label', L('اسأل مساعد جارسس','Ask JARSS assistant'));
  b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 21c0-5 0-9 7-13-1 7-3 11-7 13Z"/><path d="M12 21c0-4-1-7-6-9 0 5 2 8 6 9Z"/></svg>' + L('اسأل جارسس','Ask JARSS');
  var p = document.createElement('div'); p.id = 'jas-p'; p.setAttribute('role','dialog'); p.setAttribute('aria-label', L('مساعد جارسس','JARSS assistant'));
  p.innerHTML = '<div id="jas-h"><div><b>' + L('مساعد جارسس','JARSS Assistant') + '</b><small>' + L('خبير النباتات والحدائق','Plants & garden expert') + '</small></div><button id="jas-x" type="button" aria-label="' + L('إغلاق','Close') + '">×</button></div><div id="jas-m" aria-live="polite"></div><form id="jas-f"><input id="jas-i" autocomplete="off" maxlength="600" placeholder="' + L('اكتب سؤالك…','Type your question…') + '"><button id="jas-go" type="submit" aria-label="' + L('إرسال','Send') + '">' + (EN?'→':'←') + '</button></form><div id="jas-n">' + L('مساعد آلي، للتأكيد تواصل معنا واتساب 0555680472','Automated assistant. To confirm, WhatsApp 0555680472') + '</div>';
  document.body.appendChild(b); document.body.appendChild(p);
  var m = p.querySelector('#jas-m'), f = p.querySelector('#jas-f'), inp = p.querySelector('#jas-i'), busy = false;
  var esc = function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var link = function(s){return esc(s).replace(/(https:\/\/jarss\.sa\/[^\s)]*|\/(pages|products|categories)\/[\w\-\/%]+)/g,function(u){return '<a href="'+u+'">'+(u.length>40?L('افتح الرابط','Open link'):u)+'</a>'})};
  function add(role, text, cards, lead){
    var d = document.createElement('div'); d.className = role==='user'?'jas-q':'jas-a'; d.innerHTML = role==='user'?esc(text):link(text); m.appendChild(d);
    if (cards && cards.length){ var c = document.createElement('div'); c.className='jas-c'; c.innerHTML = cards.map(function(x){return '<a href="'+esc(x.url)+'">'+esc(x.name)+'<span>'+esc(x.price||'')+'</span></a>'}).join(''); m.appendChild(c); }
    if (lead){ var w = document.createElement('a'); w.className='jas-w'; w.href=lead; w.target='_blank'; w.rel='noopener'; w.textContent=L('أرسل الطلب على واتساب','Send request on WhatsApp'); m.appendChild(w); }
    m.scrollTop = m.scrollHeight;
  }
  function welcome(){
    add('assistant', L('هلا فيك، أنا مساعد جارسس. أقدر أساعدك تختار نبتة تناسب مكانك، أو أجاوبك عن العناية والري، أو أرتب لك طلب تنسيق ومعاينة.','Hi, I am the JARSS assistant. I can help you pick a plant, answer care questions, or arrange a landscaping visit.'));
    var s = document.createElement('div'); s.className='jas-s';
    [L('نبتة داخلية تتحمل الظل','Indoor plant for low light'),L('أبي أنسق حوش بيتي','Landscape my courtyard'),L('كيف أعتني بالزيتون في الرياض؟','Olive tree care in Riyadh'),L('كم الشحن؟','Shipping cost?')].forEach(function(t){var x=document.createElement('button');x.type='button';x.textContent=t;x.onclick=function(){s.remove();send(t)};s.appendChild(x)});
    m.appendChild(s);
  }
  function send(text){
    if (busy || !text.trim()) return; busy = true;
    hist.push({role:'user',content:text.trim()}); add('user', text.trim());
    var dot = document.createElement('div'); dot.className='jas-dot'; dot.textContent=L('يكتب…','Typing…'); m.appendChild(dot); m.scrollTop=m.scrollHeight;
    fetch(ASSIST_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:hist.slice(-16)})})
      .then(function(r){return r.json()}).then(function(o){dot.remove(); var t=o.reply||L('تواصل معنا واتساب 0555680472','WhatsApp 0555680472'); hist.push({role:'assistant',content:t}); add('assistant',t,o.cards,o.lead); try{sessionStorage.setItem(K,JSON.stringify(hist.slice(-16)))}catch(e){}})
      .catch(function(){dot.remove(); add('assistant',L('صار خلل في الاتصال. تواصل معنا واتساب 0555680472.','Connection issue. WhatsApp 0555680472.'))})
      .then(function(){busy=false});
  }
  b.onclick = function(){ p.classList.add('on'); b.style.display='none'; if(!m.childNodes.length){ if(hist.length) hist.forEach(function(h){add(h.role,h.content)}); else welcome(); } setTimeout(function(){inp.focus()},50); };
  p.querySelector('#jas-x').onclick = function(){ p.classList.remove('on'); b.style.display=''; };
  f.onsubmit = function(e){ e.preventDefault(); var t=inp.value; inp.value=''; send(t); };
})();

/* v81: footer text fixes (hamza + Arabic copyright) */
(function(){
  var EN = /^\/en(-[a-z]{2})?(\/|$)/i.test(location.pathname) || /^en/i.test(document.documentElement.lang||'');
  var MAP = {'الشروط والاحكام':'الشروط والأحكام','سياسة الاستبدال والارجاع':'سياسة الاستبدال والإرجاع'};
  function fix(){
    var ft = document.querySelector('footer'); if (!ft) return;
    var w = document.createTreeWalker(ft, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var t = n.nodeValue.trim();
      if (MAP[t]) n.nodeValue = n.nodeValue.replace(t, MAP[t]);
      else if (!EN && /All Rights Reserved/i.test(t)) n.nodeValue = '© ' + new Date().getFullYear() + ' حدائق جارسس. جميع الحقوق محفوظة.';
      else if (EN && /rights reserved/i.test(t)) n.nodeValue = '© ' + new Date().getFullYear() + ' JARSS Gardens. All rights reserved.';
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fix); else fix();
  setTimeout(fix, 1500);
})();

/* v82: faster reveals, blog button spacing, hero B2B button, footer phone, hide out-of-stock on home */
(function(){
  var EN = /^\/en(-[a-z]{2})?(\/|$)/i.test(location.pathname) || /^en/i.test(document.documentElement.lang||'');
  var HOME = /^\/((ar|en)(-[a-z]{2})?\/?)?$/i.test(location.pathname);
  if (!document.getElementById('jx-v82')) {
    var st = document.createElement('style'); st.id = 'jx-v82';
    st.textContent =
      '.jh-js .jh-rv{transform:translateY(12px)!important;transition-duration:.45s!important;transition-delay:0s!important}' +
      '#jbg-hb.jd65-js .jbg-c{transform:translateY(12px)!important;transition-duration:.45s!important}' +
      '@media (max-width:767px){#jbg-hb .jbg-ft{padding-bottom:34px}.aigc-garses-hero__actions{display:flex!important;gap:10px!important;flex-wrap:nowrap!important}.aigc-garses-hero__actions .aigc-garses-hero__btn{flex:1 1 0!important;min-width:0!important;justify-content:center!important;padding-left:10px!important;padding-right:10px!important;white-space:nowrap!important;font-size:15px!important}}';
    document.head.appendChild(st);
  }
  function run(){
    if (HOME) {
      var b = document.querySelector('.aigc-garses-hero__btn--secondary');
      if (b && !b.getAttribute('data-jx82')) {
        b.setAttribute('data-jx82', '1');
        var LP = (location.pathname.match(/^\/((ar|en)(-[a-z]{2})?)(\/|$)/i)||[])[1]; b.href = (LP ? '/' + LP : '') + '/pages/business-services';
        var tn = null, w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, null), n;
        while ((n = w.nextNode())) if (n.nodeValue.trim()) { tn = n; break; }
        if (tn) tn.nodeValue = EN ? 'Business & Projects' : 'خدمات الشركات';
      }
      [].forEach.call(document.querySelectorAll('.badge'), function (bd) {
        if (!/غير متوفر|Out of stock|Sold out/i.test(bd.textContent)) return;
        var a = bd.closest('a'), c = a && a.parentElement;
        if (c && c.parentElement && c.parentElement.children.length > 1) c.style.display = 'none';
      });
    }
    [].forEach.call(document.querySelectorAll('footer a[href^="tel:"]'), function (a) {
      if (/\+966555680472/.test(a.textContent)) a.textContent = '0555680472';
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  setTimeout(run, 1500); setTimeout(run, 4000);
})();
