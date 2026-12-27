
/* v59: hero cassia, gold buttons, nav merge, audience numbers off, FAQ links */
(function(){
var IMG='https://cdn.jsdelivr.net/gh/jarssGardens/jarss-cdn@main/data/hero-cassia.jpg';
if(!document.getElementById('jx-v59')){var st=document.createElement('style');st.id='jx-v59';st.textContent=
'.aigc-garses-hero img{object-fit:cover!important;object-position:center 38%!important}'+
'.aigc-garses-hero__overlay{opacity:1!important;background:linear-gradient(270deg,rgba(9,38,21,.88) 0%,rgba(9,38,21,.6) 42%,rgba(9,38,21,.12) 85%)!important}'+
'@media(max-width:767px){.aigc-garses-hero img{object-position:center 30%!important}.aigc-garses-hero__overlay{background:linear-gradient(0deg,rgba(9,38,21,.92) 0%,rgba(9,38,21,.55) 55%,rgba(9,38,21,.1) 100%)!important}}'+
'html body section.aigc-garses-hero a.aigc-garses-hero__btn.aigc-garses-hero__btn--primary{background:#E2C98F!important;background-color:#E2C98F!important;color:#0D3820!important;border-color:#E2C98F!important}'+
'html body section.aigc-garses-hero a.aigc-garses-hero__btn.aigc-garses-hero__btn--primary:hover{background-color:#D8BE86!important}'+
'html body button.btn.btn-outlined{color:#E2C98F!important;border-color:#E2C98F!important}'+
'.jh-mi,.jh-mi svg,.jh-mi path,.jh-mi rect{color:#B08A45!important}'+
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
    st.textContent = "#jbg-rv .jd64-st{margin:6px 0 0;font-size:13.5px;color:#D8BE86;text-align:center}";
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
