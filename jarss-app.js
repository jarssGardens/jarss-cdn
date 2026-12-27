/* ==========================================================
   JARSS GARDENS — FINAL SCRIPT v2
   سكربت واحد يحل محل كل السكربتات القديمة
   1 زر خدمات الشركات والمشاريع
   2 زر واتساب العائم
   3 تعليم أزرار واتساب الأصلية
   4 تأثير التمرير
   5 موضع القائمة الجانبية
   6 شريط التنقل السفلي (جوال)
   7 أزرار صفحة خدمات الشركات
========================================================== */
(function () {
  "use strict";

  /* ---------- الإعدادات ---------- */
  const PHONE = "966555680472";
  const WIDGET_ID = "jarss-business-contact";
  const WA_ID = "jarss-whatsapp-button";
  const NAV_ID = "jarss-bottom-nav";
  const WHATSAPP_CLASS = "jarss-native-whatsapp-float";

  const WA_MESSAGE =
    "السلام عليكم ورحمة الله وبركاته، أرغب بالتواصل معكم للاستفسار عن منتجات وخدمات حدائق جارسس. شكرًا لكم.";


  /* ==========================================================
     1) تعليم أزرار واتساب الأصلية (العائمة فقط)
  ========================================================== */
  function markOriginalWhatsApp() {
    const links = document.querySelectorAll(
      'a[href*="wa.me"], a[href*="whatsapp.com"], a[href*="whatsapp"]'
    );

    links.forEach(function (link) {
      if (link.id === "jarss-business-open" || link.id === WA_ID) return;
      if (link.closest("#jarss-contact-sheet")) return;

      /* روابط واتساب داخل الصفحة نفسها (الفوتر، المنتجات...) لا تُعلَّم */
      if (link.closest("#footer, footer, header, main, section, form, article, [data-product-card]")) return;

      link.classList.add(WHATSAPP_CLASS);
    });
  }


  /* ==========================================================
     2) لوحة الجوال ولوحة المفاتيح
  ========================================================== */
  function initMobileViewport(panel) {
    const viewport = window.visualViewport;

    if (!viewport) return;
    if (panel.dataset.viewportInitialized === "true") return;

    panel.dataset.viewportInitialized = "true";

    function updateViewport() {
      if (window.innerWidth > 768) {
        panel.style.removeProperty("top");
        panel.style.removeProperty("bottom");
        return;
      }

      const top = Math.max(10, viewport.offsetTop + 10);
      const bottom = Math.max(
        10,
        window.innerHeight - viewport.height - viewport.offsetTop + 10
      );

      panel.style.top = top + "px";
      panel.style.bottom = bottom + "px";
    }

    viewport.addEventListener("resize", updateViewport);
    viewport.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);

    updateViewport();

    /* إبقاء الحقل الذي يكتب فيه العميل ظاهراً */
    panel.addEventListener("focusin", function (event) {
      const field = event.target;

      if (!field.matches("input, textarea, select")) return;

      setTimeout(function () {
        const fieldRect = field.getBoundingClientRect();
        const panelRect = panel.getBoundingClientRect();
        const margin = 18;

        if (fieldRect.bottom > panelRect.bottom - margin) {
          panel.scrollTop += fieldRect.bottom - panelRect.bottom + margin;
        } else if (fieldRect.top < panelRect.top + margin) {
          panel.scrollTop -= panelRect.top + margin - fieldRect.top;
        }
      }, 300);
    });
  }


  /* ==========================================================
     3) زر خدمات الشركات والمشاريع
  ========================================================== */
  function initBusinessContact() {
    document.getElementById(WIDGET_ID)?.remove();

    const widget = document.createElement("div");
    widget.id = WIDGET_ID;

    widget.innerHTML = `
      <button id="jarss-business-open" type="button"
        aria-expanded="false"
        aria-controls="jarss-business-panel">

        <svg viewBox="0 0 24 24" fill="none"
          stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round"
          aria-hidden="true">
          <rect x="3" y="7" width="18" height="14" rx="2"/>
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
          <path d="M3 12h18"/>
        </svg>

        <span>خدمات الشركات والمشاريع</span>
      </button>

      <div id="jarss-business-panel" hidden>

        <div class="jarss-business-header">
          <h3>بوابة المشاريع</h3>

          <button
            type="button"
            id="jarss-business-close"
            aria-label="إغلاق بوابة المشاريع">
            ✕
          </button>
        </div>

        <p>يسعدنا استقبال طلبات الشركات والمشاريع والتعاون.</p>

        <form id="jarss-business-form">

          <label>نوع العميل</label>
          <select id="jarss-customer-type" required>
            <option value="">اختر</option>
            <option>شركة</option>
            <option>مؤسسة</option>
            <option>مطور عقاري</option>
            <option>فرد</option>
            <option>أخرى</option>
          </select>

          <label>الاسم</label>
          <input id="jarss-customer-name" required>

          <label>اسم الشركة أو المؤسسة</label>
          <input id="jarss-company">

          <label>رقم الجوال</label>
          <input id="jarss-phone" type="tel"
            inputmode="tel"
            placeholder="05xxxxxxxx" required>

          <label>المدينة</label>
          <input id="jarss-city" required>

          <label>الخدمة المطلوبة</label>
          <select id="jarss-service" required>
            <option value="">اختر الخدمة</option>
            <option>تصميم وتنسيق الحدائق</option>
            <option>تنفيذ المشاريع الزراعية</option>
            <option>توريد النباتات والأشجار</option>
            <option>أنظمة الري</option>
            <option>صيانة الحدائق</option>
            <option>تعاون تجاري</option>
            <option>أخرى</option>
          </select>

          <label>تفاصيل الطلب</label>
          <textarea id="jarss-details"></textarea>

          <button id="jarss-business-submit" type="submit">
            إرسال الطلب عبر واتساب
          </button>

        </form>
      </div>
    `;

    document.body.appendChild(widget);

    const open = widget.querySelector("#jarss-business-open");
    const panel = widget.querySelector("#jarss-business-panel");
    const close = widget.querySelector("#jarss-business-close");
    const form = widget.querySelector("#jarss-business-form");

    /* تصميم ترويسة اللوحة وزر الإغلاق */
    const closeStyle = document.createElement("style");

    closeStyle.textContent = `
      #jarss-business-panel[hidden] {
        display: none !important;
      }

      #jarss-business-panel .jarss-business-header {
        position: sticky;
        top: 0;
        z-index: 20;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        background: #fff;
        padding: 8px 0 14px;
        border-bottom: 1px solid #E7E8DF;
        margin-bottom: 12px;
      }

      #jarss-business-panel .jarss-business-header h3 {
        margin: 0;
        color: #135029;
      }

      #jarss-business-close {
        flex: 0 0 36px;
        width: 36px;
        height: 36px;
        border: 1px solid #E7E8DF;
        border-radius: 50%;
        background: #F2F6EE;
        color: #135029;
        font-size: 21px;
        line-height: 1;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      #jarss-business-close:hover {
        background: #135029;
        color: #fff;
      }
    `;

    document.head.appendChild(closeStyle);

    /* تصغير الزر بعد 8 ثوانٍ */
    setTimeout(function () {
      if (open.isConnected) {
        open.classList.add("jarss-collapsed");
      }
    }, 8000);

    function closePanel() {
      panel.hidden = true;
      open.setAttribute("aria-expanded", "false");
    }

    function togglePanel() {
      if (panel.hidden) {
        panel.hidden = false;
        open.setAttribute("aria-expanded", "true");
        initMobileViewport(panel);
      } else {
        closePanel();
      }
    }

    open.addEventListener("click", togglePanel);
    close.addEventListener("click", closePanel);

    /* الإغلاق عند الضغط خارج اللوحة */
    document.addEventListener("pointerdown", function (event) {
      if (panel.hidden) return;

      if (!widget.contains(event.target)) {
        closePanel();
      }
    });

    /* الإغلاق بمفتاح Escape */
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !panel.hidden) {
        closePanel();
        open.focus();
      }
    });

    /* إرسال الطلب عبر واتساب */
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const get = function (id) {
        return widget.querySelector("#" + id).value.trim();
      };

      const phone = get("jarss-phone");

      if (!/^(05\d{8}|5\d{8}|\+?9665\d{8})$/.test(phone)) {
        alert("يرجى إدخال رقم جوال سعودي صحيح.");
        return;
      }

      const message = [
        "طلب جديد من بوابة المشاريع - حدائق جارسس",
        "نوع العميل: " + get("jarss-customer-type"),
        "الاسم: " + get("jarss-customer-name"),
        "الشركة: " + (get("jarss-company") || "غير محدد"),
        "الجوال: " + phone,
        "المدينة: " + get("jarss-city"),
        "الخدمة: " + get("jarss-service"),
        "التفاصيل: " + (get("jarss-details") || "لا توجد")
      ].join("\n");

      window.open(
        "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message),
        "_blank"
      );
    });
  }


  /* ==========================================================
     4) زر واتساب العائم
     (الموضع يتحكم فيه ملف CSS، والقيم هنا احتياطية فقط)
  ========================================================== */
  function initWhatsAppButton() {
    if (document.getElementById(WA_ID)) return;

    const link = document.createElement("a");

    link.id = WA_ID;
    link.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(WA_MESSAGE);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "تواصل معنا عبر واتساب");

    link.innerHTML = `
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path fill="currentColor" d="M16 3C8.82 3 3 8.75 3 15.85c0 2.52.74 4.98 2.14 7.09L3 29l6.25-2.06a13.1 13.1 0 0 0 6.75 1.86h.01C23.18 28.8 29 23.05 29 15.95 29 8.85 23.18 3 16 3zm0 23.55c-2.04 0-4.04-.55-5.77-1.59l-.42-.25-3.71 1.22 1.21-3.6-.27-.44a10.66 10.66 0 0 1-1.64-5.74C5.4 10.3 10.15 5.6 16 5.6s10.6 4.7 10.6 10.35c0 5.75-4.75 10.6-10.6 10.6zm5.82-7.96c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.74.16-.21.32-.84 1.04-1.03 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.11-.22.05-.4-.03-.56-.08-.16-.74-1.75-1.02-2.4-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.56.08-.86.4-.3.32-1.12 1.1-1.12 2.69s1.15 3.12 1.31 3.34c.16.21 2.26 3.43 5.47 4.8.76.32 1.35.52 1.81.67.76.24 1.45.2 1.99.12.61-.09 1.9-.77 2.17-1.52.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37z"/>
      </svg>
    `;

    const style = document.createElement("style");

    style.textContent = `
      #${WA_ID} {
        position: fixed;
        left: 24px;
        bottom: 28px;
        width: 56px;
        height: 56px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #25D366;
        color: #fff;
        border-radius: 50%;
        box-shadow: 0 5px 18px rgba(0,0,0,.18);
        z-index: 99998;
        text-decoration: none;
      }

      #${WA_ID} svg {
        width: 33px;
        height: 33px;
      }

      #${WA_ID}:hover {
        transform: scale(1.07);
        box-shadow: 0 7px 22px rgba(0,0,0,.22);
      }

      @media (max-width: 767px) {
        #${WA_ID} {
          left: 14px;
          width: 50px;
          height: 50px;
        }

        #${WA_ID} svg {
          width: 30px;
          height: 30px;
        }
      }
    `;

    document.head.appendChild(style);
    document.body.appendChild(link);
  }


  /* ==========================================================
     5) تأثير التمرير (تخفيف الأزرار العائمة)
  ========================================================== */
  function initScrollEffect() {
    let scrollTimer;

    window.addEventListener("scroll", function () {
      document.body.classList.add("jarss-scrolling");

      clearTimeout(scrollTimer);

      scrollTimer = setTimeout(function () {
        document.body.classList.remove("jarss-scrolling");
      }, 500);
    }, { passive: true });
  }


  /* ==========================================================
     6) موضع القائمة الجانبية (أسفل الهيدر مباشرة)
  ========================================================== */
  function initDrawerTop() {
    function setDrawerTop() {
      const header = document.querySelector("header.bg-secondary");
      if (!header) return;

      const bottom = Math.max(0, Math.round(header.getBoundingClientRect().bottom));
      document.documentElement.style.setProperty("--jarss-drawer-top", bottom + "px");
    }

    document.addEventListener("click", function (event) {
      if (event.target.closest("#mobile-drawer-dialog > button")) {
        setTimeout(setDrawerTop, 0);
      }
    }, true);

    window.addEventListener("scroll", setDrawerTop, { passive: true });
    window.addEventListener("resize", setDrawerTop);

    setDrawerTop();
  }


  /* ==========================================================
     7) شريط التنقل السفلي (جوال فقط)
  ========================================================== */
  function initBottomNav() {
    if (document.getElementById(NAV_ID)) return;

    function hrefOf(selector, fallback) {
      const a = document.querySelector(selector);
      return (a && a.getAttribute("href")) || fallback;
    }

    const HOME = "/";
    const CATS = hrefOf('a[href$="/categories/"]', "/categories/");
    const CART = hrefOf('header a[href*="/cart"]', "/cart");

    const path = location.pathname.replace(/\/+$/, "") || "/";
    const onHome = path === "/";
    const onCats = path.indexOf("/categories") === 0;
    const onCart = path.indexOf("/cart") === 0;

    const ICON = {
      home:
        '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>',
      cats:
        '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/></svg>',
      cart:
        '<svg viewBox="0 0 24 24"><path d="M3 3h2l2.2 12.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.5L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="19" cy="20" r="1"/></svg>',
      chat:
        '<svg viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/></svg>',
      user:
        '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/></svg>'
    };

    function item(tag, cls, attrs, icon, label) {
      return (
        "<" + tag + ' class="jn-item ' + cls + '" ' + attrs + ">" +
        '<span class="jn-ico">' + icon + "</span>" +
        '<span class="jn-label">' + label + "</span>" +
        "</" + tag + ">"
      );
    }

    const nav = document.createElement("nav");
    nav.id = NAV_ID;
    nav.setAttribute("aria-label", "التنقل السريع");

    nav.innerHTML =
      item("a", onHome ? "active" : "", 'href="' + HOME + '"', ICON.home, "الرئيسية") +
      item("a", onCats ? "active" : "", 'href="' + CATS + '"', ICON.cats, "الأقسام") +
      item("a", "jn-cart" + (onCart ? " active" : ""), 'href="' + CART + '" aria-label="السلة"', ICON.cart + '<b class="jn-badge" hidden></b>', "السلة") +
      item("button", "", 'type="button" data-jn="contact" aria-haspopup="true" aria-expanded="false"', ICON.chat, "تواصل") +
      item("button", "", 'type="button" data-jn="account"', ICON.user, "حسابي");

    const style = document.createElement("style");

    style.textContent =
      "#" + NAV_ID + "{display:none}" +
      "@media (max-width:767px){" +
      "body{padding-bottom:calc(66px + env(safe-area-inset-bottom)) !important}" +
      "#" + NAV_ID + "{position:fixed;left:0;right:0;bottom:0;box-sizing:border-box;" +
      "z-index:40;height:calc(60px + env(safe-area-inset-bottom));display:flex;align-items:stretch;justify-content:space-around;direction:rtl;padding:0 8px env(safe-area-inset-bottom);" +
      "background:rgba(255,255,255,.66);" +
      "-webkit-backdrop-filter:blur(22px) saturate(1.7);backdrop-filter:blur(22px) saturate(1.7);" +
      "border:0;border-top:1px solid rgba(255,255,255,.85);border-radius:22px 22px 0 0;" +
      "box-shadow:0 -8px 24px rgba(13,56,32,.12),inset 0 1px 0 rgba(255,255,255,.9);" +
      "transition:transform .3s ease,opacity .3s ease}" +
      "#" + NAV_ID + ".is-hidden{transform:translateY(140%);opacity:0;pointer-events:none}" +
      "#" + NAV_ID + " .jn-item{position:relative;flex:1;height:60px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;" +
      "margin:0;padding:0;background:none;border:0;color:#737B72;font:inherit;font-size:10px;font-weight:600;line-height:1.2;" +
      "text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
      "#" + NAV_ID + " .jn-ico{position:relative;display:flex;align-items:center;justify-content:center;width:42px;height:25px;border-radius:13px;" +
      "transition:background .25s ease,color .25s ease,transform .2s ease}" +
      "#" + NAV_ID + " svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}" +
      "#" + NAV_ID + " .jn-item.active{color:#0D3820}" +
      "#" + NAV_ID + " .jn-item.active .jn-ico{background:#D7F171}" +
      "#" + NAV_ID + " .jn-item:active .jn-ico{transform:scale(.9)}" +
      "#" + NAV_ID + " .jn-cart{flex:0 0 70px}" +
      "#" + NAV_ID + " .jn-cart .jn-ico{width:50px;height:50px;margin-top:-26px;border-radius:50%;" +
      "background:#0D3820;color:#D7F171;border:4px solid #F2F6EE;box-shadow:0 6px 14px rgba(13,56,32,.32)}" +
      "#" + NAV_ID + " .jn-cart .jn-ico svg{width:22px;height:22px}" +
      "#" + NAV_ID + " .jn-cart.active .jn-ico{background:#135029}" +
      "#" + NAV_ID + " .jn-cart .jn-label{color:#0D3820}" +
      "#" + NAV_ID + " .jn-badge{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;" +
      "display:flex;align-items:center;justify-content:center;border-radius:10px;background:#B8324C;color:#fff;" +
      "font-size:10px;font-weight:700;line-height:1;border:2px solid #F2F6EE}" +
      "#" + NAV_ID + " .jn-badge[hidden]{display:none}" +
      "#" + NAV_ID + " .jn-item.open{color:#0D3820}" +
      "#" + NAV_ID + " .jn-item.open .jn-ico{background:#D7F171}" +
      /* نافذة التواصل (واتساب + خدمات الشركات) */
      "#jarss-contact-sheet{position:fixed;left:14px;bottom:calc(72px + env(safe-area-inset-bottom));z-index:45;" +
      "width:min(318px,calc(100% - 28px));padding:10px;display:flex;flex-direction:column;gap:8px;direction:rtl;" +
      "background:rgba(255,255,255,.80);-webkit-backdrop-filter:blur(20px) saturate(1.6);backdrop-filter:blur(20px) saturate(1.6);" +
      "border:1px solid rgba(255,255,255,.9);border-radius:24px;box-shadow:0 18px 40px rgba(13,56,32,.20);" +
      "transform-origin:bottom left;animation:jn-pop .22s ease}" +
      "#jarss-contact-sheet[hidden]{display:none}" +
      "#jarss-contact-sheet .js-row{box-sizing:border-box;display:flex;align-items:center;gap:12px;width:100%;margin:0;padding:10px 12px;border:0;border-radius:16px;" +
      "background:rgba(255,255,255,.72);color:#252B26;text-align:right;text-decoration:none;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
      "#jarss-contact-sheet .js-row:active{background:#fff}" +
      "#jarss-contact-sheet .js-ico{flex:0 0 42px;width:42px;height:42px;display:flex;align-items:center;justify-content:center;border-radius:50%;color:#fff}" +
      "#jarss-contact-sheet .js-ico svg{width:24px;height:24px}" +
      "#jarss-contact-sheet .js-wa .js-ico{background:#25D366}" +
      "#jarss-contact-sheet .js-biz .js-ico{background:#244b37}" +
      "#jarss-contact-sheet .js-biz .js-ico svg{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}" +
      "#jarss-contact-sheet .js-txt{display:flex;flex-direction:column;line-height:1.5}" +
      "#jarss-contact-sheet .js-txt b{font-size:14px;font-weight:700;color:#0D3820}" +
      "#jarss-contact-sheet .js-txt small{font-size:12px;color:#737B72}" +
      "@keyframes jn-pop{from{opacity:0;transform:translateY(8px) scale(.97)}}" +
      "}";

    document.head.appendChild(style);
    document.body.appendChild(nav);

    /* البحث والحساب: نستخدم أزرار الهيدر الأصلية */
    function visible(el) {
      return !!el && el.getClientRects().length > 0;
    }

    /* التواصل: واتساب + خدمات الشركات في نافذة تنبثق من الشريط */
    const sheet = document.createElement("div");
    sheet.id = "jarss-contact-sheet";
    sheet.hidden = true;
    sheet.innerHTML =
      '<a class="js-row js-wa" href="https://wa.me/' + PHONE + "?text=" + encodeURIComponent(WA_MESSAGE) +
      '" target="_blank" rel="noopener noreferrer">' +
      '<span class="js-ico"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.82 3 3 8.75 3 15.85c0 2.52.74 4.98 2.14 7.09L3 29l6.25-2.06a13.1 13.1 0 0 0 6.75 1.86h.01C23.18 28.8 29 23.05 29 15.95 29 8.85 23.18 3 16 3zm0 23.55c-2.04 0-4.04-.55-5.77-1.59l-.42-.25-3.71 1.22 1.21-3.6-.27-.44a10.66 10.66 0 0 1-1.64-5.74C5.4 10.3 10.15 5.6 16 5.6s10.6 4.7 10.6 10.35c0 5.75-4.75 10.6-10.6 10.6zm5.82-7.96c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.74.16-.21.32-.84 1.04-1.03 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.11-.22.05-.4-.03-.56-.08-.16-.74-1.75-1.02-2.4-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.56.08-.86.4-.3.32-1.12 1.1-1.12 2.69s1.15 3.12 1.31 3.34c.16.21 2.26 3.43 5.47 4.8.76.32 1.35.52 1.81.67.76.24 1.45.2 1.99.12.61-.09 1.9-.77 2.17-1.52.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37z"/></svg></span>' +
      '<span class="js-txt"><b>واتساب</b><small>تواصل معنا مباشرة</small></span></a>' +
      '<button class="js-row js-biz" type="button">' +
      '<span class="js-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12h18"/></svg></span>' +
      '<span class="js-txt"><b>خدمات الشركات والمشاريع</b><small>اطلب عرض سعر لمشروعك</small></span></button>';

    document.body.appendChild(sheet);
    document.documentElement.classList.add("jarss-contact-in-nav");

    const contactBtn = nav.querySelector('[data-jn="contact"]');

    function setSheet(open) {
      sheet.hidden = !open;
      contactBtn.classList.toggle("open", open);
      contactBtn.setAttribute("aria-expanded", open ? "true" : "false");
    }

    contactBtn.addEventListener("click", function () {
      setSheet(sheet.hidden);
    });

    sheet.querySelector(".js-wa").addEventListener("click", function () {
      setSheet(false);
    });

    sheet.querySelector(".js-biz").addEventListener("click", function () {
      setSheet(false);

      /* يفتح صفحة خدمات الشركات والمشاريع */
      if (/\/pages\/business-services\/?$/.test(location.pathname)) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      window.location.href = "/pages/business-services";
    });

    document.addEventListener("pointerdown", function (e) {
      if (sheet.hidden) return;
      if (sheet.contains(e.target) || contactBtn.contains(e.target)) return;
      setSheet(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !sheet.hidden) setSheet(false);
    });

    nav.querySelector('[data-jn="account"]').addEventListener("click", function () {
      const p = document.getElementById("header-profile-btn");
      const l = document.getElementById("header-login-btn");
      const t = visible(p) ? p : visible(l) ? l : p || l;
      if (t) t.click();
    });

    /* عدد السلة */
    const badge = nav.querySelector(".jn-badge");

    function syncBadge() {
      const src =
        document.querySelector("header [data-cart-badge]") ||
        document.querySelector("[data-cart-badge]");
      const t = src ? (src.textContent || "").trim() : "";
      const n = parseInt(t, 10);

      badge.textContent = t;
      badge.hidden = !t || n === 0;
    }

    syncBadge();
    setInterval(syncBadge, 1500);

    /* إخفاء الشريط أثناء الكتابة */
    const FIELD = /^(INPUT|TEXTAREA|SELECT)$/;

    document.addEventListener("focusin", function (e) {
      if (FIELD.test(e.target.tagName)) { nav.classList.add("is-hidden"); setSheet(false); }
    });

    document.addEventListener("focusout", function () {
      setTimeout(function () {
        const a = document.activeElement;
        if (!a || !FIELD.test(a.tagName)) nav.classList.remove("is-hidden");
      }, 120);
    });
  }


  /* ==========================================================
     8) صفحة خدمات الشركات: أزرار "اطلب عرض سعر" تفتح النموذج
  ========================================================== */
  function initBusinessPage() {
    /* زر خدمات الشركات العائم: يفتح صفحة الشركات والمشاريع */
    document.addEventListener("click", function (event) {
      const fab = event.target.closest("#jarss-business-open");
      if (!fab) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      if (/\/pages\/business-services\/?$/.test(location.pathname)) {
        const q = document.getElementById("jz-quote");
        if (q) q.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      window.location.href = "/pages/business-services";
    }, true);

    document.addEventListener("click", function (event) {
      const trigger = event.target.closest('[data-jb="quote"], a[href="#jb-quote"]');
      if (!trigger) return;

      const openBtn = document.getElementById("jarss-business-open");
      const panel = document.getElementById("jarss-business-panel");

      /* بدون النموذج يعمل الرابط كتمرير عادي لقسم التواصل */
      if (!openBtn || !panel) return;

      event.preventDefault();
      if (panel.hidden) openBtn.click();
    });
  }


  /* ==========================================================
     9) إخفاء الأزرار العائمة (جوال) عند نهاية الفوتر
  ========================================================== */
  function initFooterWatch() {
    const target = document.querySelector("#footer .border-t") || document.getElementById("footer");

    if (!target || !("IntersectionObserver" in window)) return;

    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        document.documentElement.classList.toggle("jarss-footer-end", entry.isIntersecting);
      });
    }).observe(target);
  }


  /* ==========================================================
     التشغيل
  ========================================================== */
  /* ===== صفحة جميع الأقسام: أيقونة وهوية لكل قسم + تنظيف الشريط العلوي ===== */
  const CAT_ART = {
    outdoor: `<path class="l" d="M48 87V58"/><path class="l" d="M48 62Q44 48 34 30"/><g transform="translate(45.6 54.8) rotate(21.9)"><path class="a" d="M0 0C4.2 -3.3 4.2 -7.9 0 -11.0C-4.2 -7.9 -4.2 -3.3 0 0Z"/><path class="l" d="M0 0C4.2 -3.3 4.2 -7.9 0 -11.0C-4.2 -7.9 -4.2 -3.3 0 0Z"/><path class="v" d="M0 0V-9.0"/></g><g transform="translate(43.5 49.5) rotate(-64.6)"><path class="a" d="M0 0C3.9 -3.1 3.9 -7.4 0 -10.3C-3.9 -7.4 -3.9 -3.1 0 0Z"/><path class="l" d="M0 0C3.9 -3.1 3.9 -7.4 0 -10.3C-3.9 -7.4 -3.9 -3.1 0 0Z"/><path class="v" d="M0 0V-8.5"/></g><g transform="translate(41.1 43.9) rotate(17.2)"><path class="a" d="M0 0C3.7 -2.9 3.7 -7.0 0 -9.7C-3.7 -7.0 -3.7 -2.9 0 0Z"/><path class="l" d="M0 0C3.7 -2.9 3.7 -7.0 0 -9.7C-3.7 -7.0 -3.7 -2.9 0 0Z"/><path class="v" d="M0 0V-7.9"/></g><g transform="translate(38.3 38.2) rotate(-68.8)"><path class="a" d="M0 0C3.4 -2.7 3.4 -6.5 0 -9.0C-3.4 -6.5 -3.4 -2.7 0 0Z"/><path class="l" d="M0 0C3.4 -2.7 3.4 -6.5 0 -9.0C-3.4 -6.5 -3.4 -2.7 0 0Z"/><path class="v" d="M0 0V-7.4"/></g><g transform="translate(35.2 32.1) rotate(13.5)"><path class="a" d="M0 0C3.2 -2.5 3.2 -6.0 0 -8.3C-3.2 -6.0 -3.2 -2.5 0 0Z"/><path class="l" d="M0 0C3.2 -2.5 3.2 -6.0 0 -8.3C-3.2 -6.0 -3.2 -2.5 0 0Z"/><path class="v" d="M0 0V-6.8"/></g><g transform="translate(34.0 30.0) rotate(-29.1)"><path class="a" d="M0 0C3.4 -2.6 3.4 -6.3 0 -8.8C-3.4 -6.3 -3.4 -2.6 0 0Z"/><path class="l" d="M0 0C3.4 -2.6 3.4 -6.3 0 -8.8C-3.4 -6.3 -3.4 -2.6 0 0Z"/><path class="v" d="M0 0V-7.2"/></g><path class="l" d="M48 62Q52 48 62 30"/><g transform="translate(50.4 54.8) rotate(62.1)"><path class="a" d="M0 0C4.2 -3.3 4.2 -7.9 0 -11.0C-4.2 -7.9 -4.2 -3.3 0 0Z"/><path class="l" d="M0 0C4.2 -3.3 4.2 -7.9 0 -11.0C-4.2 -7.9 -4.2 -3.3 0 0Z"/><path class="v" d="M0 0V-9.0"/></g><g transform="translate(52.5 49.5) rotate(-19.4)"><path class="a" d="M0 0C3.9 -3.1 3.9 -7.4 0 -10.3C-3.9 -7.4 -3.9 -3.1 0 0Z"/><path class="l" d="M0 0C3.9 -3.1 3.9 -7.4 0 -10.3C-3.9 -7.4 -3.9 -3.1 0 0Z"/><path class="v" d="M0 0V-8.5"/></g><g transform="translate(54.9 43.9) rotate(66.8)"><path class="a" d="M0 0C3.7 -2.9 3.7 -7.0 0 -9.7C-3.7 -7.0 -3.7 -2.9 0 0Z"/><path class="l" d="M0 0C3.7 -2.9 3.7 -7.0 0 -9.7C-3.7 -7.0 -3.7 -2.9 0 0Z"/><path class="v" d="M0 0V-7.9"/></g><g transform="translate(57.7 38.2) rotate(-15.2)"><path class="a" d="M0 0C3.4 -2.7 3.4 -6.5 0 -9.0C-3.4 -6.5 -3.4 -2.7 0 0Z"/><path class="l" d="M0 0C3.4 -2.7 3.4 -6.5 0 -9.0C-3.4 -6.5 -3.4 -2.7 0 0Z"/><path class="v" d="M0 0V-7.4"/></g><g transform="translate(60.8 32.1) rotate(70.5)"><path class="a" d="M0 0C3.2 -2.5 3.2 -6.0 0 -8.3C-3.2 -6.0 -3.2 -2.5 0 0Z"/><path class="l" d="M0 0C3.2 -2.5 3.2 -6.0 0 -8.3C-3.2 -6.0 -3.2 -2.5 0 0Z"/><path class="v" d="M0 0V-6.8"/></g><g transform="translate(62.0 30.0) rotate(29.1)"><path class="a" d="M0 0C3.4 -2.6 3.4 -6.3 0 -8.8C-3.4 -6.3 -3.4 -2.6 0 0Z"/><path class="l" d="M0 0C3.4 -2.6 3.4 -6.3 0 -8.8C-3.4 -6.3 -3.4 -2.6 0 0Z"/><path class="v" d="M0 0V-7.2"/></g><path class="l" d="M48 60Q48 44 48 20"/><g transform="translate(48.0 49.7) rotate(40.0)"><path class="a" d="M0 0C4.2 -3.3 4.2 -7.9 0 -11.0C-4.2 -7.9 -4.2 -3.3 0 0Z"/><path class="l" d="M0 0C4.2 -3.3 4.2 -7.9 0 -11.0C-4.2 -7.9 -4.2 -3.3 0 0Z"/><path class="v" d="M0 0V-9.0"/></g><g transform="translate(48.0 43.5) rotate(-40.0)"><path class="a" d="M0 0C4.0 -3.1 4.0 -7.5 0 -10.4C-4.0 -7.5 -4.0 -3.1 0 0Z"/><path class="l" d="M0 0C4.0 -3.1 4.0 -7.5 0 -10.4C-4.0 -7.5 -4.0 -3.1 0 0Z"/><path class="v" d="M0 0V-8.5"/></g><g transform="translate(48.0 37.0) rotate(40.0)"><path class="a" d="M0 0C3.7 -2.9 3.7 -7.0 0 -9.8C-3.7 -7.0 -3.7 -2.9 0 0Z"/><path class="l" d="M0 0C3.7 -2.9 3.7 -7.0 0 -9.8C-3.7 -7.0 -3.7 -2.9 0 0Z"/><path class="v" d="M0 0V-8.0"/></g><g transform="translate(48.0 30.0) rotate(-40.0)"><path class="a" d="M0 0C3.5 -2.7 3.5 -6.6 0 -9.1C-3.5 -6.6 -3.5 -2.7 0 0Z"/><path class="l" d="M0 0C3.5 -2.7 3.5 -6.6 0 -9.1C-3.5 -6.6 -3.5 -2.7 0 0Z"/><path class="v" d="M0 0V-7.5"/></g><g transform="translate(48.0 22.7) rotate(40.0)"><path class="a" d="M0 0C3.3 -2.6 3.3 -6.1 0 -8.5C-3.3 -6.1 -3.3 -2.6 0 0Z"/><path class="l" d="M0 0C3.3 -2.6 3.3 -6.1 0 -8.5C-3.3 -6.1 -3.3 -2.6 0 0Z"/><path class="v" d="M0 0V-7.0"/></g><g transform="translate(48.0 20.0) rotate(0.0)"><path class="a" d="M0 0C3.4 -2.6 3.4 -6.3 0 -8.8C-3.4 -6.3 -3.4 -2.6 0 0Z"/><path class="l" d="M0 0C3.4 -2.6 3.4 -6.3 0 -8.8C-3.4 -6.3 -3.4 -2.6 0 0Z"/><path class="v" d="M0 0V-7.2"/></g><path class="l" d="M48 72Q38 68 24 56"/><g transform="translate(42.8 69.5) rotate(-19.4)"><path class="a" d="M0 0C3.8 -3.0 3.8 -7.2 0 -10.0C-3.8 -7.2 -3.8 -3.0 0 0Z"/><path class="l" d="M0 0C3.8 -3.0 3.8 -7.2 0 -10.0C-3.8 -7.2 -3.8 -3.0 0 0Z"/><path class="v" d="M0 0V-8.2"/></g><g transform="translate(37.5 66.3) rotate(-98.7)"><path class="a" d="M0 0C3.5 -2.8 3.5 -6.6 0 -9.2C-3.5 -6.6 -3.5 -2.8 0 0Z"/><path class="l" d="M0 0C3.5 -2.8 3.5 -6.6 0 -9.2C-3.5 -6.6 -3.5 -2.8 0 0Z"/><path class="v" d="M0 0V-7.5"/></g><g transform="translate(31.8 62.3) rotate(-11.0)"><path class="a" d="M0 0C3.2 -2.5 3.2 -6.0 0 -8.4C-3.2 -6.0 -3.2 -2.5 0 0Z"/><path class="l" d="M0 0C3.2 -2.5 3.2 -6.0 0 -8.4C-3.2 -6.0 -3.2 -2.5 0 0Z"/><path class="v" d="M0 0V-6.9"/></g><g transform="translate(25.7 57.4) rotate(-92.1)"><path class="a" d="M0 0C2.9 -2.3 2.9 -5.5 0 -7.6C-2.9 -5.5 -2.9 -2.3 0 0Z"/><path class="l" d="M0 0C2.9 -2.3 2.9 -5.5 0 -7.6C-2.9 -5.5 -2.9 -2.3 0 0Z"/><path class="v" d="M0 0V-6.2"/></g><g transform="translate(24.0 56.0) rotate(-49.4)"><path class="a" d="M0 0C3.0 -2.4 3.0 -5.8 0 -8.0C-3.0 -5.8 -3.0 -2.4 0 0Z"/><path class="l" d="M0 0C3.0 -2.4 3.0 -5.8 0 -8.0C-3.0 -5.8 -3.0 -2.4 0 0Z"/><path class="v" d="M0 0V-6.6"/></g><path class="l" d="M48 72Q58 68 72 56"/><g transform="translate(53.2 69.5) rotate(103.4)"><path class="a" d="M0 0C3.8 -3.0 3.8 -7.2 0 -10.0C-3.8 -7.2 -3.8 -3.0 0 0Z"/><path class="l" d="M0 0C3.8 -3.0 3.8 -7.2 0 -10.0C-3.8 -7.2 -3.8 -3.0 0 0Z"/><path class="v" d="M0 0V-8.2"/></g><g transform="translate(58.5 66.3) rotate(14.7)"><path class="a" d="M0 0C3.5 -2.8 3.5 -6.6 0 -9.2C-3.5 -6.6 -3.5 -2.8 0 0Z"/><path class="l" d="M0 0C3.5 -2.8 3.5 -6.6 0 -9.2C-3.5 -6.6 -3.5 -2.8 0 0Z"/><path class="v" d="M0 0V-7.5"/></g><g transform="translate(64.2 62.3) rotate(95.0)"><path class="a" d="M0 0C3.2 -2.5 3.2 -6.0 0 -8.4C-3.2 -6.0 -3.2 -2.5 0 0Z"/><path class="l" d="M0 0C3.2 -2.5 3.2 -6.0 0 -8.4C-3.2 -6.0 -3.2 -2.5 0 0Z"/><path class="v" d="M0 0V-6.9"/></g><g transform="translate(70.3 57.4) rotate(8.1)"><path class="a" d="M0 0C2.9 -2.3 2.9 -5.5 0 -7.6C-2.9 -5.5 -2.9 -2.3 0 0Z"/><path class="l" d="M0 0C2.9 -2.3 2.9 -5.5 0 -7.6C-2.9 -5.5 -2.9 -2.3 0 0Z"/><path class="v" d="M0 0V-6.2"/></g><g transform="translate(72.0 56.0) rotate(49.4)"><path class="a" d="M0 0C3.0 -2.4 3.0 -5.8 0 -8.0C-3.0 -5.8 -3.0 -2.4 0 0Z"/><path class="l" d="M0 0C3.0 -2.4 3.0 -5.8 0 -8.0C-3.0 -5.8 -3.0 -2.4 0 0Z"/><path class="v" d="M0 0V-6.6"/></g><path class="g" d="M24 87H72"/><circle class="gd" cx="38" cy="40" r="2"/><circle class="gd" cx="58" cy="40" r="2"/><circle class="gd" cx="48" cy="34" r="2"/><circle class="gd" cx="32" cy="60" r="2"/><circle class="gd" cx="64" cy="60" r="2"/>`,
    indoor: `<path class="l" d="M48 68C47 56 48 40 48 20"/><g transform="translate(48.0 60.0) rotate(-52.0)"><path class="a" d="M0 0C11.0 -7.2 11.0 -17.3 0 -24.0C-11.0 -17.3 -11.0 -7.2 0 0Z"/><path class="l" d="M0 0C11.0 -7.2 11.0 -17.3 0 -24.0C-11.0 -17.3 -11.0 -7.2 0 0Z"/><path class="v" d="M0 0V-19.7"/></g><g transform="translate(48.0 52.0) rotate(50.0)"><path class="a" d="M0 0C11.0 -7.2 11.0 -17.3 0 -24.0C-11.0 -17.3 -11.0 -7.2 0 0Z"/><path class="l" d="M0 0C11.0 -7.2 11.0 -17.3 0 -24.0C-11.0 -17.3 -11.0 -7.2 0 0Z"/><path class="v" d="M0 0V-19.7"/></g><g transform="translate(48.0 42.0) rotate(-46.0)"><path class="a" d="M0 0C10.0 -6.6 10.0 -15.8 0 -22.0C-10.0 -15.8 -10.0 -6.6 0 0Z"/><path class="l" d="M0 0C10.0 -6.6 10.0 -15.8 0 -22.0C-10.0 -15.8 -10.0 -6.6 0 0Z"/><path class="v" d="M0 0V-18.0"/></g><g transform="translate(48.0 34.0) rotate(44.0)"><path class="a" d="M0 0C10.0 -6.3 10.0 -15.1 0 -21.0C-10.0 -15.1 -10.0 -6.3 0 0Z"/><path class="l" d="M0 0C10.0 -6.3 10.0 -15.1 0 -21.0C-10.0 -15.1 -10.0 -6.3 0 0Z"/><path class="v" d="M0 0V-17.2"/></g><g transform="translate(48.0 26.0) rotate(-30.0)"><path class="a" d="M0 0C8.0 -5.1 8.0 -12.2 0 -17.0C-8.0 -12.2 -8.0 -5.1 0 0Z"/><path class="l" d="M0 0C8.0 -5.1 8.0 -12.2 0 -17.0C-8.0 -12.2 -8.0 -5.1 0 0Z"/><path class="v" d="M0 0V-13.9"/></g><g transform="translate(48.0 22.0) rotate(6.0)"><path class="a" d="M0 0C7.0 -4.5 7.0 -10.8 0 -15.0C-7.0 -10.8 -7.0 -4.5 0 0Z"/><path class="l" d="M0 0C7.0 -4.5 7.0 -10.8 0 -15.0C-7.0 -10.8 -7.0 -4.5 0 0Z"/><path class="v" d="M0 0V-12.3"/></g><path class="a" d="M35 68H61L57.5 86H38.5Z"/><path class="l" d="M35 68H61L57.5 86H38.5ZM32 68H64"/><path class="g" d="M37 76H59"/>`,
    pots: `<path class="a" d="M16 64H48L44 86H20Z"/><path class="l" d="M16 64H48L44 86H20ZM13 64H51"/><path class="g" d="M19 73H45"/><g transform="translate(32.0 64.0) rotate(-58.0)"><path class="a" d="M0 0C6.0 -5.1 6.0 -12.2 0 -17.0C-6.0 -12.2 -6.0 -5.1 0 0Z"/><path class="l" d="M0 0C6.0 -5.1 6.0 -12.2 0 -17.0C-6.0 -12.2 -6.0 -5.1 0 0Z"/><path class="v" d="M0 0V-13.9"/></g><g transform="translate(32.0 64.0) rotate(-34.0)"><path class="a" d="M0 0C6.0 -6.6 6.0 -15.8 0 -22.0C-6.0 -15.8 -6.0 -6.6 0 0Z"/><path class="l" d="M0 0C6.0 -6.6 6.0 -15.8 0 -22.0C-6.0 -15.8 -6.0 -6.6 0 0Z"/><path class="v" d="M0 0V-18.0"/></g><g transform="translate(32.0 64.0) rotate(-12.0)"><path class="a" d="M0 0C6.0 -6.6 6.0 -15.8 0 -22.0C-6.0 -15.8 -6.0 -6.6 0 0Z"/><path class="l" d="M0 0C6.0 -6.6 6.0 -15.8 0 -22.0C-6.0 -15.8 -6.0 -6.6 0 0Z"/><path class="v" d="M0 0V-18.0"/></g><g transform="translate(32.0 64.0) rotate(12.0)"><path class="a" d="M0 0C6.0 -6.6 6.0 -15.8 0 -22.0C-6.0 -15.8 -6.0 -6.6 0 0Z"/><path class="l" d="M0 0C6.0 -6.6 6.0 -15.8 0 -22.0C-6.0 -15.8 -6.0 -6.6 0 0Z"/><path class="v" d="M0 0V-18.0"/></g><g transform="translate(32.0 64.0) rotate(34.0)"><path class="a" d="M0 0C6.0 -6.6 6.0 -15.8 0 -22.0C-6.0 -15.8 -6.0 -6.6 0 0Z"/><path class="l" d="M0 0C6.0 -6.6 6.0 -15.8 0 -22.0C-6.0 -15.8 -6.0 -6.6 0 0Z"/><path class="v" d="M0 0V-18.0"/></g><g transform="translate(32.0 64.0) rotate(58.0)"><path class="a" d="M0 0C6.0 -5.1 6.0 -12.2 0 -17.0C-6.0 -12.2 -6.0 -5.1 0 0Z"/><path class="l" d="M0 0C6.0 -5.1 6.0 -12.2 0 -17.0C-6.0 -12.2 -6.0 -5.1 0 0Z"/><path class="v" d="M0 0V-13.9"/></g><path class="a" d="M54 74H78L75 86H57Z"/><path class="l" d="M54 74H78L75 86H57ZM51 74H81"/><path class="l" d="M66 74V56"/><path class="l" d="M66 74Q66 64 66 50"/><g transform="translate(66.0 69.8) rotate(38.0)"><path class="a" d="M0 0C3.0 -2.4 3.0 -5.8 0 -8.0C-3.0 -5.8 -3.0 -2.4 0 0Z"/><path class="l" d="M0 0C3.0 -2.4 3.0 -5.8 0 -8.0C-3.0 -5.8 -3.0 -2.4 0 0Z"/><path class="v" d="M0 0V-6.6"/></g><g transform="translate(66.0 65.7) rotate(-38.0)"><path class="a" d="M0 0C2.8 -2.2 2.8 -5.4 0 -7.5C-2.8 -5.4 -2.8 -2.2 0 0Z"/><path class="l" d="M0 0C2.8 -2.2 2.8 -5.4 0 -7.5C-2.8 -5.4 -2.8 -2.2 0 0Z"/><path class="v" d="M0 0V-6.1"/></g><g transform="translate(66.0 61.3) rotate(38.0)"><path class="a" d="M0 0C2.6 -2.1 2.6 -5.0 0 -7.0C-2.6 -5.0 -2.6 -2.1 0 0Z"/><path class="l" d="M0 0C2.6 -2.1 2.6 -5.0 0 -7.0C-2.6 -5.0 -2.6 -2.1 0 0Z"/><path class="v" d="M0 0V-5.7"/></g><g transform="translate(66.0 56.7) rotate(-38.0)"><path class="a" d="M0 0C2.4 -1.9 2.4 -4.6 0 -6.5C-2.4 -4.6 -2.4 -1.9 0 0Z"/><path class="l" d="M0 0C2.4 -1.9 2.4 -4.6 0 -6.5C-2.4 -4.6 -2.4 -1.9 0 0Z"/><path class="v" d="M0 0V-5.3"/></g><g transform="translate(66.0 51.8) rotate(38.0)"><path class="a" d="M0 0C2.2 -1.8 2.2 -4.3 0 -5.9C-2.2 -4.3 -2.2 -1.8 0 0Z"/><path class="l" d="M0 0C2.2 -1.8 2.2 -4.3 0 -5.9C-2.2 -4.3 -2.2 -1.8 0 0Z"/><path class="v" d="M0 0V-4.9"/></g><g transform="translate(66.0 50.0) rotate(0.0)"><path class="a" d="M0 0C2.4 -1.9 2.4 -4.6 0 -6.4C-2.4 -4.6 -2.4 -1.9 0 0Z"/><path class="l" d="M0 0C2.4 -1.9 2.4 -4.6 0 -6.4C-2.4 -4.6 -2.4 -1.9 0 0Z"/><path class="v" d="M0 0V-5.2"/></g><circle class="gd" cx="66" cy="47" r="1.8"/>`,
    seating: `<path class="a" d="M10 34C14 16 82 16 86 34C80 40 75 40 70 34C64 40 56 40 48 34C40 40 32 40 26 34C21 40 15 40 10 34Z"/><path class="l" d="M10 34C14 16 82 16 86 34C80 40 75 40 70 34C64 40 56 40 48 34C40 40 32 40 26 34C21 40 15 40 10 34ZM48 20V56"/><path class="g" d="M48 17V20"/><path class="a" d="M20 64H76V69H20Z"/><path class="l" d="M20 64H76V69H20ZM24 69V84M72 69V84M24 56H72M24 56V64M72 56V64M36 56V64M48 56V64M60 56V64M20 76H28M68 76H76"/>`,
    tools: `<path class="a" d="M22 42H52V76A4 4 0 0 1 48 80H26A4 4 0 0 1 22 76Z"/><path class="l" d="M22 42H52V76A4 4 0 0 1 48 80H26A4 4 0 0 1 22 76ZM22 42A15 4 0 0 1 52 42M22 50H52"/><path class="l" d="M52 70L76 40M52 62L72 36"/><path class="a" d="M70 30L82 38L76 44L66 36Z"/><path class="l" d="M70 30L82 38L76 44L66 36Z"/><path class="l" d="M22 52C8 52 8 72 22 72"/><path class="l" d="M27 42C27 28 47 28 47 42"/><path class="g" d="M84 50v5M89 45v5M86 57v5"/>`,
    solar: `<path class="a" d="M36 20H60L56 12H40Z"/><path class="l" d="M36 20H60L56 12H40ZM42 16H54"/><circle class="a" cx="48" cy="38" r="15"/><circle class="l" cx="48" cy="38" r="15"/><path class="v" d="M40 28C37 34 37 42 40 48M56 28C59 34 59 42 56 48"/><circle class="gd" cx="48" cy="38" r="4"/><path class="l" d="M48 53V84M48 84L43 91M48 84L53 91"/><path class="g" d="M24 30l-8-4M22 40H12M24 50l-8 4M72 30l8-4M74 40H84M72 50l8 4"/>`,
    soil: `<path class="a" d="M30 32H66L72 42V80A4 4 0 0 1 68 84H28A4 4 0 0 1 24 80V42Z"/><path class="l" d="M30 32H66L72 42V80A4 4 0 0 1 68 84H28A4 4 0 0 1 24 80V42ZM30 32L27 22H69L66 32M24 42H72"/><path class="g" d="M32 27H64"/><path class="l" d="M48 76V58"/><g transform="translate(48.0 66.0) rotate(-48.0)"><path class="a" d="M0 0C6.0 -4.2 6.0 -10.1 0 -14.0C-6.0 -10.1 -6.0 -4.2 0 0Z"/><path class="l" d="M0 0C6.0 -4.2 6.0 -10.1 0 -14.0C-6.0 -10.1 -6.0 -4.2 0 0Z"/><path class="v" d="M0 0V-11.5"/></g><g transform="translate(48.0 62.0) rotate(48.0)"><path class="a" d="M0 0C6.0 -4.2 6.0 -10.1 0 -14.0C-6.0 -10.1 -6.0 -4.2 0 0Z"/><path class="l" d="M0 0C6.0 -4.2 6.0 -10.1 0 -14.0C-6.0 -10.1 -6.0 -4.2 0 0Z"/><path class="v" d="M0 0V-11.5"/></g><g transform="translate(48.0 58.0) rotate(0.0)"><path class="a" d="M0 0C5.0 -3.3 5.0 -7.9 0 -11.0C-5.0 -7.9 -5.0 -3.3 0 0Z"/><path class="l" d="M0 0C5.0 -3.3 5.0 -7.9 0 -11.0C-5.0 -7.9 -5.0 -3.3 0 0Z"/><path class="v" d="M0 0V-9.0"/></g>`,
    design: `<path class="a" d="M30 8L51 47L44 52Z"/><path class="a" d="M66 8L45 47L52 52Z"/><path class="l" d="M30 8L51 47L44 52ZM66 8L45 47L52 52Z"/><path class="l" d="M45 51C38 54 30 58 28 66C26 76 32 84 40 82C47 80 48 70 48 62"/><path class="l" d="M51 51C58 54 66 58 68 66C70 76 64 84 56 82C49 80 48 70 48 62"/><circle class="gd" cx="48" cy="49" r="2.6"/><path class="g" d="M16 90H80"/>`,
    pesticide: `<path class="a" d="M32 52A6 6 0 0 1 38 46H58A6 6 0 0 1 64 52V80A5 5 0 0 1 59 85H37A5 5 0 0 1 32 80Z"/><path class="l" d="M32 52A6 6 0 0 1 38 46H58A6 6 0 0 1 64 52V80A5 5 0 0 1 59 85H37A5 5 0 0 1 32 80ZM42 46V37H54V46"/><path class="l" d="M42 37V28H64L70 34V38H54M60 38V47"/><g transform="translate(48.0 78.0) rotate(-12.0)"><path class="a" d="M0 0C8.0 -6.6 8.0 -15.8 0 -22.0C-8.0 -15.8 -8.0 -6.6 0 0Z"/><path class="l" d="M0 0C8.0 -6.6 8.0 -15.8 0 -22.0C-8.0 -15.8 -8.0 -6.6 0 0Z"/><path class="v" d="M0 0V-18.0"/></g><path class="g" d="M76 28C79 31 79 35 76 38M82 24C87 29 87 37 82 42"/><circle class="gd" cx="78" cy="50" r="1.8"/><circle class="gd" cx="84" cy="56" r="1.8"/>`,
    gift: `<path class="a" d="M18 44H78V82A3 3 0 0 1 75 85H21A3 3 0 0 1 18 82Z"/><path class="a" d="M14 33H82V44H14Z"/><path class="l" d="M18 44H78V82A3 3 0 0 1 75 85H21A3 3 0 0 1 18 82ZM14 33H82V44H14Z"/><path class="g" d="M44 33V85M52 33V85"/><path class="l" d="M48 33C40 14 22 22 34 33M48 33C56 14 74 22 62 33"/><g transform="translate(48.0 33.0) rotate(-28.0)"><path class="a" d="M0 0C5.0 -4.8 5.0 -11.5 0 -16.0C-5.0 -11.5 -5.0 -4.8 0 0Z"/><path class="l" d="M0 0C5.0 -4.8 5.0 -11.5 0 -16.0C-5.0 -11.5 -5.0 -4.8 0 0Z"/><path class="v" d="M0 0V-13.1"/></g><g transform="translate(48.0 33.0) rotate(28.0)"><path class="a" d="M0 0C5.0 -4.8 5.0 -11.5 0 -16.0C-5.0 -11.5 -5.0 -4.8 0 0Z"/><path class="l" d="M0 0C5.0 -4.8 5.0 -11.5 0 -16.0C-5.0 -11.5 -5.0 -4.8 0 0Z"/><path class="v" d="M0 0V-13.1"/></g><circle class="gd" cx="48" cy="32" r="2.6"/>`,
    leaf: `<g transform="translate(20.0 82.0) rotate(40.0)"><path class="a" d="M0 0C24.0 -18.0 24.0 -43.2 0 -60.0C-24.0 -43.2 -24.0 -18.0 0 0Z"/><path class="l" d="M0 0C24.0 -18.0 24.0 -43.2 0 -60.0C-24.0 -43.2 -24.0 -18.0 0 0Z"/><path class="v" d="M0 0V-49.2"/></g><circle class="gd" cx="62" cy="30" r="2.4"/>`
  };
  try { window.__JARSS_ART = CAT_ART; } catch (e) {}

  const CAT_ID_KEY = { "1691311": "outdoor", "1691312": "indoor", "1691316": "pots", "1720718": "seating", "1691313": "tools", "1720703": "solar", "1758715": "soil", "1693499": "design", "1691315": "pesticide" };
  function catKey(text) {
    const t = String(text || "")
      .replace(/[ً-ْـ]/g, "")
      .replace(/[أإآ]/g, "ا")
      .replace(/ة/g, "ه");
    if (/مبيد|حشر/.test(t)) return "pesticide";
    if (/هدا/.test(t)) return "gift";
    if (/انار|اضاء|شمس/.test(t)) return "solar";
    if (/جلسات|جلسه/.test(t)) return "seating";
    if (/سماد|اسمد|ترب|تسميد/.test(t)) return "soil";
    if (/اكسسوار|ادوات|معدات/.test(t)) return "tools";
    if (/صيان|تصميم/.test(t)) return "design";
    if (/احواض|حوض|اصص/.test(t)) return "pots";
    if (/داخلي/.test(t)) return "indoor";
    if (/خارجي/.test(t)) return "outdoor";
    return "leaf";
  }

  function decorateCategories() {
    document.querySelectorAll(".grid > a[href*='/categories/']").forEach(function (a) {
      if (a.hasAttribute("data-jz-cat")) return;
      const h = a.querySelector("h3");
      const tile = a.querySelector(":scope > div");
      if (!h || !tile) return;
      const idm = (a.getAttribute("href") || "").match(/\/categories\/(\d+)/);
      const key = (idm && CAT_ID_KEY[idm[1]]) || catKey(h.textContent);
      a.setAttribute("data-jz-cat", key);
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 96 96");
      svg.setAttribute("class", "jz-art");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = CAT_ART[key] || CAT_ART.leaf;
      tile.appendChild(svg);
    });
  }

  function hasBg(el) {
    const test = function (cs) {
      const c = cs.backgroundColor;
      return cs.backgroundImage !== "none" || (c && c !== "rgba(0, 0, 0, 0)" && c !== "transparent");
    };
    if (test(getComputedStyle(el))) return true;
    return ["::before", "::after"].some(function (ps) {
      const cs = getComputedStyle(el, ps);
      return cs.content !== "none" && cs.content !== "normal" && test(cs);
    });
  }

  function markCategoriesBanner() {
    const root = document.documentElement;
    if (!root.classList.contains("jz-cats") || root.hasAttribute("data-jz-banner")) return;
    let title = null;
    document.querySelectorAll("h1, h2").forEach(function (h) {
      if (!title && /اكتشف تصنيفاتنا/.test(h.textContent)) title = h;
    });
    if (!title) title = document.querySelector("main h1");
    if (title) {
      title.classList.add("jz-cat-title");
      if (title.parentElement) title.parentElement.classList.add("jz-cat-bhead");
      /* أعلى حاوية تحتوي العنوان ولا تحتوي شبكة الأقسام = شريط الصفحة */
      let banner = title.parentElement || title;
      let n = banner;
      while (n && n.parentElement && n.parentElement !== document.body &&
             !n.parentElement.querySelector(".grid > a[href*='/categories/']")) {
        n = n.parentElement;
        banner = n;
      }
      banner.classList.add("jz-cat-banner");
      [banner].concat(Array.from(banner.querySelectorAll("*"))).forEach(function (el) {
        if (el !== title && !title.contains(el) && !el.contains(title) ? hasBg(el) : (el.contains(title) && hasBg(el))) {
          el.classList.add("jz-cat-bg");
        }
      });
    }
    document.querySelectorAll("a").forEach(function (a) {
      if (a.textContent.trim() !== "الرئيسية" || a.closest("header, footer, #mobile-drawer, #jarss-bottom-nav")) return;
      const host = a.closest("nav") ||
        (a.parentElement && a.parentElement.tagName === "LI" ? a.parentElement.parentElement : a.parentElement);
      if (host) host.classList.add("jz-cat-crumb");
    });
    root.setAttribute("data-jz-banner", "1");
  }

  function initFooterLinks() {
    const foot = document.querySelector("#footer, footer");
    if (!foot) return;
    const links = Array.prototype.slice.call(foot.querySelectorAll("a[href]"));
    const isEn = /^en/i.test(document.documentElement.lang || "");
    if (!foot.querySelector('a[href*="/pages/privacy-policy"]')) {
      const terms = links.filter(function (a) {
        return /\/pages\/terms-and-conditions\/?$/.test(a.getAttribute("href")) && a.textContent.trim().charAt(0) !== "/";
      })[0];
      if (terms && terms.parentNode) {
        const host = terms.closest("li") || terms;
        const clone = host.cloneNode(true);
        const a = clone.tagName === "A" ? clone : clone.querySelector("a");
        if (a) {
          const label = isEn ? "Privacy Policy" : "سياسة الخصوصية";
          const old = terms.textContent.trim();
          let node = a;
          while (node.children.length === 1 && node.firstElementChild.textContent.trim() === old) node = node.firstElementChild;
          if (node.children.length) {
            const inner = Array.prototype.slice.call(node.querySelectorAll("*")).filter(function (e) {
              return !e.children.length && e.textContent.trim() === old;
            })[0];
            if (inner) node = inner;
          }
          node.textContent = label;
          a.setAttribute("href", "/pages/privacy-policy");
          a.setAttribute("data-jz-added", "1");
          host.parentNode.insertBefore(clone, host.nextSibling);
        }
      }
    }
    links.forEach(function (a) {
      if (/^\/pages\//.test(a.textContent.trim())) (a.closest("li") || a).style.display = "none";
    });
  }

  function initCategoriesPage() {
    const path = location.pathname.replace(/\/+$/, "");
    if (/^(\/[a-z]{2}(-[a-z]{2})?)?\/categories$/.test(path)) {
      document.documentElement.classList.add("jz-cats");
      decorateCategories();
      markCategoriesBanner();
    }
  }

  function safe(fn) {
    try {
      fn();
    } catch (error) {
      console.error("[JARSS]", fn.name, error);
    }
  }

  function init() {
    safe(initCategoriesPage);
    safe(initBusinessContact);
    safe(initWhatsAppButton);
    safe(markOriginalWhatsApp);
    safe(initScrollEffect);
    safe(initDrawerTop);
    safe(initBottomNav);
    safe(initBusinessPage);
    safe(initFooterWatch);
    safe(initFooterLinks);

    /* مراقبة الصفحة لتعليم أزرار واتساب الجديدة (بدون إثقال) */
    let queued = false;

    const observer = new MutationObserver(function () {
      if (queued) return;
      queued = true;

      requestAnimationFrame(function () {
        queued = false;
        markOriginalWhatsApp();
        safe(initFooterLinks);
        if (document.documentElement.classList.contains("jz-cats")) {
          decorateCategories();
          markCategoriesBanner();
        }
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
/* ===== الجزء 2 من 3: محتوى صفحة الشركات ===== */
window.__JZ=window.__JZ||{};
window.__JZ.HTML="<svg width=\"0\" height=\"0\" style=\"position:absolute\" aria-hidden=\"true\" focusable=\"false\"><defs><symbol id=\"jzi-leaf\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z\"/><path d=\"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12\"/></symbol><symbol id=\"jzi-pencil\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z\"/></symbol><symbol id=\"jzi-wrench\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/></symbol><symbol id=\"jzi-truck\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 17h4V5H2v12h3\"/><path d=\"M14 8h4l4 4v5h-3\"/><circle cx=\"7.5\" cy=\"17.5\" r=\"2.5\"/><circle cx=\"17.5\" cy=\"17.5\" r=\"2.5\"/></symbol><symbol id=\"jzi-droplets\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z\"/><path d=\"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97\"/></symbol><symbol id=\"jzi-sprout\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 20h10\"/><path d=\"M10 20c5.5-2.5.8-6.4 3-10\"/><path d=\"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z\"/><path d=\"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z\"/></symbol><symbol id=\"jzi-package\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z\"/><path d=\"M3.3 7 12 12l8.7-5\"/><path d=\"M12 22V12\"/></symbol><symbol id=\"jzi-building\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\"/><path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\"/><path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\"/><path d=\"M10 6h4M10 10h4M10 14h4M10 18h4\"/></symbol><symbol id=\"jzi-hardhat\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1z\"/><path d=\"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5\"/><path d=\"M4 15v-3a6 6 0 0 1 6-6\"/><path d=\"M14 6a6 6 0 0 1 6 6v3\"/></symbol><symbol id=\"jzi-briefcase\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\"/><rect x=\"2\" y=\"6\" width=\"20\" height=\"14\" rx=\"2\"/></symbol><symbol id=\"jzi-home\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/></symbol><symbol id=\"jzi-bed\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2 4v16\"/><path d=\"M2 8h18a2 2 0 0 1 2 2v10\"/><path d=\"M2 17h20\"/><path d=\"M6 8v9\"/></symbol><symbol id=\"jzi-coffee\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 2v2\"/><path d=\"M14 2v2\"/><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"/><path d=\"M6 2v2\"/></symbol><symbol id=\"jzi-landmark\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M10 18v-7\"/><path d=\"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z\"/><path d=\"M14 18v-7\"/><path d=\"M18 18v-7\"/><path d=\"M3 22h18\"/><path d=\"M6 18v-7\"/></symbol><symbol id=\"jzi-trees\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z\"/><path d=\"M12 19v3\"/></symbol><symbol id=\"jzi-check\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 6 9 17l-5-5\"/></symbol><symbol id=\"jzi-shield\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/></symbol><symbol id=\"jzi-x\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M18 6 6 18M6 6l12 12\"/></symbol><symbol id=\"jzi-plus\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12h14M12 5v14\"/></symbol><symbol id=\"jzi-chev\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 9 6 6 6-6\"/></symbol><symbol id=\"jzi-arrow\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/></symbol><symbol id=\"jzi-phone\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z\"/></symbol><symbol id=\"jzi-chat\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/></symbol><symbol id=\"jzi-pin\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/></symbol><symbol id=\"jzi-mail\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/></symbol><symbol id=\"jzi-clip\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M12 11h4M12 16h4M8 11h.01M8 16h.01\"/></symbol><symbol id=\"jzi-target\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/></symbol><symbol id=\"jzi-eye\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></symbol><symbol id=\"jzi-gem\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 3h12l4 6-10 13L2 9Z\"/><path d=\"M11 3 8 9l4 13 4-13-3-6\"/><path d=\"M2 9h20\"/></symbol><symbol id=\"jzi-layers\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/></symbol><symbol id=\"jzi-image\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21\"/></symbol><symbol id=\"jzi-clip2\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48\"/></symbol><symbol id=\"jzi-send\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M14.54 21.69a.5.5 0 0 0 .94-.02l6.5-19a.5.5 0 0 0-.64-.64l-19 6.5a.5.5 0 0 0-.02.94l7.93 3.18a2 2 0 0 1 1.11 1.11z\"/><path d=\"M21.85 2.15 10.99 13.01\"/></symbol><symbol id=\"jzi-clock\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/></symbol><symbol id=\"jzi-drag\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m18 8 4 4-4 4\"/><path d=\"M2 12h20\"/><path d=\"m6 8-4 4 4 4\"/></symbol><symbol id=\"jzi-globe\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"/><path d=\"M2 12h20\"/></symbol><symbol id=\"jzi-quote\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\"/><path d=\"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z\"/></symbol></defs></svg><div id=\"jarss-biz\"><header class=\"jz-hero\" id=\"jz-hero\"><div class=\"jz-hc jz-rv\"><div class=\"jz-eb\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-leaf\"/></svg> للشركات والمشاريع</div><h1 class=\"jz-t1\">نصنع مساحات خضراء <em>تصنع الفرق</em></h1><p class=\"jz-lead\">في حدائق جارسس نقدم حلولًا متكاملة لتنسيق وتنفيذ وصيانة الحدائق والمساحات الخضراء، بدءًا من اختيار النباتات والأشجار المناسبة، وصولًا إلى تنفيذ الأعمال والعناية بها.</p><div class=\"jz-rowb\"><a class=\"jz-btn jz-b1\" href=\"#jz-quote\" data-jz=\"scroll\">اطلب عرض سعر <svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-arrow\"/></svg></a><a class=\"jz-btn jz-b2\" data-wa href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-chat\"/></svg> تواصل عبر واتساب</a></div><p class=\"jz-note\">نعمل مع الشركات والمطورين العقاريين والمؤسسات، ونقدم خدماتنا كذلك لأصحاب الفلل والاستراحات والمشاريع الخاصة، برؤية تجمع بين جمال التنسيق وجودة التنفيذ.</p></div><div class=\"jz-side jz-rv\" style=\"--d:.12s\"><div class=\"jz-sc\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-layers\"/></svg></span><div><b>من الفكرة إلى التنفيذ</b><small>تنسيق، توريد، تنفيذ، وصيانة</small></div></div><div class=\"jz-arch\"><img data-img=\"land\" alt=\"مشاريع حدائق جارسس\" loading=\"eager\" decoding=\"async\"></div></div></header><section class=\"jz-sec\" aria-labelledby=\"jz-sv-h\"><div class=\"jz-head jz-rv\"><span class=\"jz-k\">خدماتنا</span><h2 class=\"jz-h2\" id=\"jz-sv-h\">حلول متكاملة لمساحاتك الخضراء</h2></div><div class=\"jz-sv\"><article class=\"jz-card jz-glass open jz-rv\" style=\"--d:0s\"><div class=\"jz-tog\" aria-expanded=\"true\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-pencil\"/></svg></span><h3>تنسيق الحدائق</h3></div><div class=\"jz-pn\"><div><p>تنسيق المساحات الخارجية وترتيب النباتات والعناصر الطبيعية بما يتناسب مع طبيعة الموقع واحتياجات المشروع.</p></div></div></article><article class=\"jz-card jz-glass open jz-rv\" style=\"--d:.05s\"><div class=\"jz-tog\" aria-expanded=\"true\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-hardhat\"/></svg></span><h3>تنفيذ المساحات الخضراء</h3></div><div class=\"jz-pn\"><div><p>تنفيذ أعمال الزراعة والتنسيق للمواقع والمشاريع وفق متطلباتها ومخططاتها.</p></div></div></article><article class=\"jz-card jz-glass open jz-rv\" style=\"--d:.1s\"><div class=\"jz-tog\" aria-expanded=\"true\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-truck\"/></svg></span><h3>توريد النباتات والأشجار</h3></div><div class=\"jz-pn\"><div><p>توريد النباتات والأشجار والشتلات والمنتجات الزراعية للمشاريع والمواقع المختلفة.</p></div></div></article><article class=\"jz-card jz-glass open jz-rv\" style=\"--d:0s\"><div class=\"jz-tog\" aria-expanded=\"true\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-droplets\"/></svg></span><h3>أنظمة الري</h3></div><div class=\"jz-pn\"><div><p>توفير وتنفيذ حلول الري المناسبة للحدائق والمساحات الزراعية، مع مراعاة كفاءة توزيع المياه.</p></div></div></article><article class=\"jz-card jz-glass open jz-rv\" style=\"--d:.05s\"><div class=\"jz-tog\" aria-expanded=\"true\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-wrench\"/></svg></span><h3>صيانة الحدائق</h3></div><div class=\"jz-pn\"><div><p>العناية بالمساحات الخضراء والنباتات والأشجار للمحافظة على مظهرها وجودتها.</p></div></div></article><article class=\"jz-card jz-glass open jz-rv\" style=\"--d:.1s\"><div class=\"jz-tog\" aria-expanded=\"true\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-package\"/></svg></span><h3>المستلزمات الزراعية</h3></div><div class=\"jz-pn\"><div><p>توفير التربة والأسمدة والأدوات والمنتجات الزراعية اللازمة لأعمال الحدائق والمشاريع.</p></div></div></article></div><div class=\"jz-ban jz-glass jz-rv\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-trees\"/></svg></span><div><h3>أشجار كبيرة ومثمرة</h3><p>لطلبات الأشجار الكبيرة والمثمرة، تواصل معنا عبر الواتساب للحصول على عرض السعر.</p></div><a class=\"jz-btn jz-b3\" data-wa=\"trees\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-chat\"/></svg> اطلب عرض سعر</a></div></section><section class=\"jz-sec\" aria-labelledby=\"jz-why-h\"><div class=\"jz-head jz-rv\"><span class=\"jz-k\">لماذا حدائق جارسس؟</span><h2 class=\"jz-h2\" id=\"jz-why-h\">شريك واحد لمشروعك الأخضر</h2></div><div class=\"jz-pts jz-rv\"><div class=\"jz-pt\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-layers\"/></svg></span><div><h3>حلول متكاملة</h3><p>خدمات متنوعة تغطي احتياجات تنسيق الحدائق والمساحات الخضراء.</p></div></div><div class=\"jz-pt\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-clip\"/></svg></span><div><h3>فهم احتياجات المشاريع</h3><p>الاهتمام بمتطلبات كل موقع وطبيعة الأعمال المطلوبة.</p></div></div><div class=\"jz-pt\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-gem\"/></svg></span><div><h3>العناية بالتفاصيل</h3><p>الحرص على تناسق عناصر المساحات الخضراء وجودة تنفيذها.</p></div></div><div class=\"jz-pt\"><span class=\"jz-ico\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-package\"/></svg></span><div><h3>تنوع الخدمات</h3><p>خدمات التنسيق والتنفيذ مع أكثر من 120 منتجاً زراعياً في متجرنا لاحتياجات مشروعك.</p></div></div></div></section><div class=\"jz-st jz-dark jz-rv\" id=\"jz-stats\" hidden></div><section class=\"jz-sec\" id=\"jz-gsec\" aria-labelledby=\"jz-g-h\" hidden><div class=\"jz-head jz-rv\"><span class=\"jz-k\">إلهام</span><h2 class=\"jz-h2\" id=\"jz-g-h\">أفكار لمساحات استثنائية</h2><p class=\"jz-sub\" id=\"jz-gnote\"></p></div><div class=\"jz-fls\" id=\"jz-filters\" role=\"group\" aria-label=\"تصنيف المشاريع\"></div><div class=\"jz-gal\" id=\"jz-gal\"></div></section><section class=\"jz-sec\" aria-labelledby=\"jz-sec-h\"><div class=\"jz-head jz-rv\"><span class=\"jz-k\">عملاؤنا</span><h2 class=\"jz-h2\" id=\"jz-sec-h\">القطاعات التي نخدمها</h2></div><div class=\"jz-pills jz-rv\"><span class=\"jz-pill jz-glass\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-building\"/></svg>المطورون العقاريون</span><span class=\"jz-pill jz-glass\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-hardhat\"/></svg>شركات المقاولات والإنشاءات</span><span class=\"jz-pill jz-glass\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-briefcase\"/></svg>الشركات والمؤسسات</span><span class=\"jz-pill jz-glass\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-wrench\"/></svg>شركات إدارة المرافق</span><span class=\"jz-pill jz-glass\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-layers\"/></svg>المجمعات السكنية والتجارية</span><span class=\"jz-pill jz-glass\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-bed\"/></svg>الفنادق ومرافق الضيافة</span><span class=\"jz-pill jz-glass\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-home\"/></svg>أصحاب الفلل والاستراحات</span><span class=\"jz-pill jz-glass\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-trees\"/></svg>المشاريع الخاصة</span></div></section><section class=\"jz-sec\" aria-labelledby=\"jz-pr-h\"><div class=\"jz-head jz-rv\"><span class=\"jz-k\">طريقة العمل</span><h2 class=\"jz-h2\" id=\"jz-pr-h\">رحلة مشروعك مع جارسس</h2></div><div class=\"jz-pr\"><div class=\"jz-ps jz-glass jz-rv\"><div><h3>اختيار النباتات</h3><p>نحدد النباتات والأشجار الأنسب لطبيعة الموقع ومتطلبات المشروع.</p></div></div><div class=\"jz-ps jz-glass jz-rv\"><div><h3>التنسيق والترتيب</h3><p>ننسّق المساحة ونرتّب عناصرها بما يحقق الجمال والتناسق.</p></div></div><div class=\"jz-ps jz-glass jz-rv\"><div><h3>التنفيذ</h3><p>ننفذ أعمال الزراعة والتنسيق وفق المتطلبات والمخططات.</p></div></div><div class=\"jz-ps jz-glass jz-rv\"><div><h3>العناية والصيانة</h3><p>نعتني بالمساحة لتحافظ على مظهرها وجودتها.</p></div></div></div></section><section class=\"jz-sec\" id=\"jz-bsec\" aria-labelledby=\"jz-b-h\" hidden><div class=\"jz-head jz-rv\"><span class=\"jz-k\">قبل وبعد</span><h2 class=\"jz-h2\" id=\"jz-b-h\">التحول بالصورة</h2></div><div id=\"jz-ba-wrap\" style=\"display:grid;gap:16px\"></div></section><section class=\"jz-sec\" id=\"jz-tsec\" aria-labelledby=\"jz-t-h\" hidden><div class=\"jz-head jz-rv\"><span class=\"jz-k\">ثقة نعتز بها</span><h2 class=\"jz-h2\" id=\"jz-t-h\">نفخر بهم</h2></div><div class=\"jz-lg\" id=\"jz-logos\"></div><div class=\"jz-tm\" id=\"jz-tm\"></div></section><section class=\"jz-sec\" id=\"jz-csec\" aria-labelledby=\"jz-c-h\" hidden><div class=\"jz-head jz-rv\"><span class=\"jz-k\">الموثوقية</span><h2 class=\"jz-h2\" id=\"jz-c-h\">التراخيص والتوثيق</h2></div><div class=\"jz-cts\" id=\"jz-cts\"></div></section><section class=\"jz-sec\" aria-labelledby=\"jz-fq-h\"><div class=\"jz-head jz-rv\"><span class=\"jz-k\">الأسئلة الشائعة</span><h2 class=\"jz-h2\" id=\"jz-fq-h\">أسئلة قبل أن تبدأ</h2></div><div class=\"jz-fq\"><details class=\"jz-glass jz-rv\"><summary><span>كيف أطلب عرض سعر؟</span><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-plus\"/></svg></summary><p>عبّئ نموذج الطلب أسفل الصفحة، أو تواصل معنا مباشرة عبر الواتساب وأرسل تفاصيل مشروعك.</p></details><details class=\"jz-glass jz-rv\"><summary><span>هل تتعاملون مع الأفراد أيضًا؟</span><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-plus\"/></svg></summary><p>نعم، نخدم الشركات والمؤسسات، وكذلك أصحاب الفلل والاستراحات والمشاريع الخاصة.</p></details><details class=\"jz-glass jz-rv\"><summary><span>ماذا أرسل لكم مع الطلب؟</span><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-plus\"/></svg></summary><p>كلما كانت التفاصيل أوضح كان العرض أدق: نوع المشروع، الموقع، المساحة التقريبية، والخدمات المطلوبة. وإن توفرت صور أو مخططات فأرسلها لنا عبر الواتساب.</p></details><details class=\"jz-glass jz-rv\"><summary><span>هل تقدمون خدمة الصيانة بعد التنفيذ؟</span><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-plus\"/></svg></summary><p>نعم، نقدم خدمات العناية بالمساحات الخضراء والنباتات والأشجار. تواصل معنا لمناقشة احتياج مشروعك.</p></details></div></section><section class=\"jz-fm jz-glass jz-rv\" id=\"jz-quote\" aria-labelledby=\"jz-q-h\"><div class=\"jz-fi\"><span class=\"jz-k\">طلب عرض سعر</span><h2 class=\"jz-h2\" id=\"jz-q-h\">أخبرنا عن مشروعك</h2><p>كلما كانت التفاصيل أوضح، كان عرض السعر أدق. نراجع كل طلب بأنفسنا، ونتواصل معك خلال 3 أيام عمل.</p><div class=\"jz-ct\"><a data-wa href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-chat\"/></svg> واتساب</a><a data-mail href=\"#\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-mail\"/></svg> <span data-mailtxt></span></a></div></div><form id=\"jz-form\" novalidate><div class=\"jz-fs\"><span>1</span> بيانات التواصل</div><div class=\"jz-row\"><div class=\"jz-f\"><label for=\"jz-n\">الاسم</label><input id=\"jz-n\" name=\"name\" autocomplete=\"name\" required><div class=\"jz-er\">الاسم مطلوب</div></div><div class=\"jz-f\"><label for=\"jz-c\">الشركة أو الجهة (اختياري)</label><input id=\"jz-c\" name=\"company\" autocomplete=\"organization\"></div></div><div class=\"jz-row\"><div class=\"jz-f\"><label for=\"jz-p\">رقم الجوال</label><input id=\"jz-p\" name=\"phone\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\" placeholder=\"05xxxxxxxx\" required><div class=\"jz-er\">أدخل رقم جوال سعودي صحيح</div></div><div class=\"jz-f\"><label for=\"jz-e\">البريد الإلكتروني</label><input id=\"jz-e\" name=\"email\" type=\"email\" autocomplete=\"email\" placeholder=\"name@company.com\" required><div class=\"jz-er\">أدخل بريداً إلكترونياً صحيحاً</div></div></div><div class=\"jz-row\"><div class=\"jz-f\"><label for=\"jz-cm\">وسيلة التواصل المفضلة</label><select id=\"jz-cm\" name=\"contact_method\"><option>واتساب</option><option>اتصال هاتفي</option><option>بريد إلكتروني</option></select></div><div class=\"jz-f\"><label for=\"jz-ct\">أفضل وقت للتواصل</label><select id=\"jz-ct\" name=\"contact_time\"><option>أي وقت</option><option>صباحاً</option><option>بعد الظهر</option><option>مساءً</option></select></div></div><div class=\"jz-fs\"><span>2</span> المشروع والموقع</div><div class=\"jz-row\"><div class=\"jz-f\"><label for=\"jz-t\">نوع المشروع</label><select id=\"jz-t\" name=\"type\" required><option value=\"\">اختر</option><option>فيلا أو منزل</option><option>قصر</option><option>استراحة أو مزرعة</option><option>مقهى أو مطعم</option><option>مجمع سكني أو تجاري</option><option>فندق أو منتجع</option><option>مؤسسة أو جهة حكومية</option><option>مشروع تطوير عقاري</option><option>مقاول (توريد أو تنفيذ من الباطن)</option><option>أخرى</option></select><div class=\"jz-er\">اختر نوع المشروع</div></div><div class=\"jz-f\"><label for=\"jz-ss\">حالة الموقع</label><select id=\"jz-ss\" name=\"site_status\"><option value=\"\">اختر</option><option>أرض فضاء</option><option>مبنى قيد الإنشاء</option><option>مبنى قائم، حديقة جديدة</option><option>حديقة قائمة تحتاج تطويراً</option></select></div></div><div class=\"jz-row\"><div class=\"jz-f\"><label for=\"jz-ci\">المدينة</label><input id=\"jz-ci\" name=\"city\" value=\"الرياض\" autocomplete=\"address-level2\" required><div class=\"jz-er\">المدينة مطلوبة</div></div><div class=\"jz-f\"><label for=\"jz-di\">الحي أو الموقع (اختياري)</label><input id=\"jz-di\" name=\"district\"></div></div><div class=\"jz-f\"><label for=\"jz-ar\">المساحة التقريبية</label><select id=\"jz-ar\" name=\"area\"><option value=\"\">لا أعرف</option><option>أقل من 100 م²</option><option>100 إلى 300 م²</option><option>300 إلى 1000 م²</option><option>1000 إلى 5000 م²</option><option>أكثر من 5000 م²</option></select></div><div class=\"jz-fs\"><span>3</span> نطاق العمل والتوقيت</div><fieldset class=\"jz-f\"><legend>الخدمات المطلوبة</legend><div class=\"jz-tags\"><label><input type=\"checkbox\" name=\"svc\" value=\"تنسيق\"><span>تنسيق</span></label><label><input type=\"checkbox\" name=\"svc\" value=\"تنفيذ\"><span>تنفيذ</span></label><label><input type=\"checkbox\" name=\"svc\" value=\"توريد نباتات وأشجار\"><span>توريد</span></label><label><input type=\"checkbox\" name=\"svc\" value=\"أنظمة ري\"><span>أنظمة ري</span></label><label><input type=\"checkbox\" name=\"svc\" value=\"صيانة\"><span>صيانة</span></label><label><input type=\"checkbox\" name=\"svc\" value=\"مستلزمات زراعية\"><span>مستلزمات</span></label></div></fieldset><div class=\"jz-row\"><div class=\"jz-f\"><label for=\"jz-st\">موعد البدء المتوقع</label><select id=\"jz-st\" name=\"start\"><option value=\"\">غير محدد</option><option>في أقرب وقت</option><option>خلال شهر</option><option>خلال 3 أشهر</option><option>مرحلة تخطيط فقط</option></select></div><div class=\"jz-f\"><label for=\"jz-bd\">الميزانية التقريبية (اختياري)</label><select id=\"jz-bd\" name=\"budget\"><option value=\"\">غير محدد بعد</option><option>أقل من 10,000 ر.س</option><option>من 10,000 إلى 30,000 ر.س</option><option>من 30,000 إلى 100,000 ر.س</option><option>من 100,000 إلى 500,000 ر.س</option><option>أكثر من 500,000 ر.س</option></select></div></div><fieldset class=\"jz-f\"><legend>هل تحتاج معاينة للموقع؟</legend><div class=\"jz-tags jz-tags2\"><label><input type=\"radio\" name=\"visit\" value=\"نعم، أحتاج معاينة (300 ريال تُخصم من قيمة العقد)\"><span>نعم، أحتاج معاينة</span></label><label><input type=\"radio\" name=\"visit\" value=\"لاحقاً\"><span>لاحقاً</span></label><label><input type=\"radio\" name=\"visit\" value=\"لا أحتاج معاينة\" checked><span>لا أحتاج معاينة</span></label></div><p class=\"jz-nt\" style=\"margin-top:10px\">رسوم المعاينة 300 ريال، وتُخصم من قيمة العقد إذا تم التعاقد معنا. نوضح طريقة السداد بعد التواصل معك.</p></fieldset><div class=\"jz-fs\"><span>4</span> تفاصيل إضافية</div><div class=\"jz-f\"><label for=\"jz-m\">وصف المشروع</label><textarea id=\"jz-m\" name=\"message\" placeholder=\"ما الذي تتخيله للمكان؟ الأسلوب المفضل، عناصر خاصة، أي ملاحظات...\"></textarea></div><div class=\"jz-f\"><label for=\"jz-lk\">رابط صور أو مخطط (اختياري)</label><input id=\"jz-lk\" name=\"link\" type=\"url\" inputmode=\"url\" dir=\"ltr\" placeholder=\"https://\"><div class=\"jz-er\">أدخل رابطاً صحيحاً</div></div><div class=\"jz-f\"><label for=\"jz-sr\">كيف عرفتنا؟ (اختياري)</label><select id=\"jz-sr\" name=\"source\"><option value=\"\">اختر</option><option>بحث في Google</option><option>إنستغرام أو تيك توك</option><option>ترشيح من صديق أو عميل</option><option>زرت المتجر أو مشروعاً لنا</option><option>أخرى</option></select></div><div class=\"jz-hp\" aria-hidden=\"true\"><label>لا تملأ هذا الحقل<input name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label></div><div class=\"jz-f jz-cons\"><label for=\"jz-cs\"><input id=\"jz-cs\" name=\"consent\" type=\"checkbox\" required><span>أوافق على استخدام بياناتي للتواصل معي بخصوص هذا الطلب، وفق <a id=\"jz-pv\" target=\"_blank\" rel=\"noopener noreferrer\">سياسة الخصوصية</a>.</span></label><div class=\"jz-er\">الموافقة مطلوبة لإرسال الطلب</div></div><button class=\"jz-btn jz-b3\" type=\"submit\" id=\"jz-send\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-send\"/></svg> <span id=\"jz-sendtxt\">أرسل الطلب</span></button><div class=\"jz-ok\" id=\"jz-ok\" role=\"status\" aria-live=\"polite\"></div><p class=\"jz-nt\" id=\"jz-nt\"></p></form></section><div id=\"jz-modal\" hidden role=\"dialog\" aria-modal=\"true\" aria-label=\"معرض الصور\"><figure><button class=\"jz-mx\" aria-label=\"إغلاق\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-x\"/></svg></button><button class=\"jz-mp\" aria-label=\"السابق\" style=\"transform:scaleX(-1)\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-arrow\"/></svg></button><button class=\"jz-mn\" aria-label=\"التالي\"><svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-arrow\"/></svg></button><img alt=\"\"><figcaption></figcaption></figure></div>";
window.__JZ.LOGOS=[{"name": "أبانا ABANA", "w": 265, "h": 128, "k": 42, "src": "data:image/webp;base64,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"}, {"name": "التعمير المتقدمة", "w": 240, "h": 128, "k": 44, "src": "data:image/webp;base64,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"}, {"name": "ASSC Advanced Support Solution", "w": 144, "h": 128, "k": 57, "src": "data:image/webp;base64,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"}, {"name": "حوسبة Hawsabah", "w": 303, "h": 128, "k": 39, "src": "data:image/webp;base64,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"}, {"name": "Travelage عصر السفر", "w": 452, "h": 128, "k": 226, "src": "data:image/webp;base64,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"}, {"name": "WHB دبليو إتش بي", "w": 226, "h": 128, "k": 45, "src": "data:image/webp;base64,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"}];
/* ===== الجزء 3 من 3: تنسيق وتشغيل صفحة الشركات ===== */
(function(){
"use strict";
var Z=window.__JZ||{};
var CSS="#jarss-biz{--g:#135029;--deep:#0D3820;--lime:#C9DB8C;--gold:#B49A70;--sage:#F2F6EE;--ink:#15281d;--mut:#5b6c60;--line:rgba(19,80,41,.14);--glass:rgba(255,255,255,.62);--glass2:rgba(255,255,255,.42);--r:26px;position:relative;box-sizing:border-box;width:100%;max-width:1360px;margin:0 auto;padding:12px 16px 56px;color:var(--ink);line-height:1.8;font-size:16px;direction:rtl;text-align:right;overflow-x:clip;isolation:isolate}#jarss-biz *,#jarss-biz *::before,#jarss-biz *::after{box-sizing:border-box}#jarss-biz::before{content:\"\";position:absolute;inset:0 -9999px;z-index:-1;pointer-events:none;background:radial-gradient(520px 380px at 88% 4%,rgba(201,219,140,.30),transparent 70%),radial-gradient(640px 460px at 6% 38%,rgba(19,80,41,.10),transparent 70%),radial-gradient(560px 420px at 92% 72%,rgba(180,154,112,.16),transparent 70%),radial-gradient(520px 380px at 8% 96%,rgba(201,219,140,.20),transparent 70%)}#jarss-biz h1,#jarss-biz h2,#jarss-biz h3,#jarss-biz p,#jarss-biz ul{margin:0;padding:0}#jarss-biz ul{list-style:none}#jarss-biz img{display:block;max-width:100%}#jarss-biz a{text-decoration:none;color:inherit}#jarss-biz [hidden]{display:none !important}#jarss-biz .jz-i{width:1.25em;height:1.25em;flex:none;display:inline-block;vertical-align:middle}#jarss-biz .jz-sec{padding:44px 0 0}#jarss-biz .jz-head{max-width:640px;margin:0 0 26px}#jarss-biz .jz-k{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;color:var(--g);background:#E6EDDD;border:1px solid rgba(19,80,41,.12);padding:4px 14px;border-radius:999px;margin-bottom:12px}#jarss-biz .jz-h2{font-size:clamp(24px,4.4vw,38px);line-height:1.35;font-weight:800;color:var(--deep);letter-spacing:-.01em}#jarss-biz .jz-sub{margin-top:10px;color:var(--mut);font-size:15.5px}#jarss-biz .jz-glass{background:var(--glass);-webkit-backdrop-filter:blur(18px) saturate(1.35);backdrop-filter:blur(18px) saturate(1.35);border:1px solid rgba(255,255,255,.75);border-radius:var(--r);box-shadow:0 14px 38px rgba(13,56,32,.08),inset 0 1px 0 rgba(255,255,255,.8)}#jarss-biz .jz-dark{background:linear-gradient(150deg,rgba(13,56,32,.96),rgba(19,80,41,.92));color:#F7F5EF;border:1px solid rgba(255,255,255,.12);border-radius:var(--r);box-shadow:0 20px 50px rgba(13,56,32,.22)}#jarss-biz .jz-ico{width:48px;height:48px;border-radius:15px;display:grid;place-items:center;background:linear-gradient(145deg,var(--deep),var(--g));color:var(--lime);font-size:22px;flex:none;box-shadow:0 8px 18px rgba(13,56,32,.22)}#jarss-biz .jz-ico .jz-i{width:24px;height:24px}#jarss-biz .jz-btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:50px;padding:0 26px;border-radius:999px;border:0;font:inherit;font-weight:800;font-size:15px;cursor:pointer;transition:transform .25s ease,box-shadow .25s ease,background .25s ease;white-space:nowrap}#jarss-biz .jz-btn:hover{transform:translateY(-2px)}#jarss-biz .jz-btn:focus-visible,#jarss-biz summary:focus-visible,#jarss-biz .jz-tog:focus-visible,#jarss-biz .jz-fl:focus-visible,#jarss-biz input:focus-visible,#jarss-biz select:focus-visible,#jarss-biz textarea:focus-visible{outline:3px solid var(--gold);outline-offset:2px}#jarss-biz .jz-b1{background:#F6F3E7;color:var(--deep);box-shadow:0 10px 24px rgba(0,0,0,.18)}#jarss-biz .jz-b2{background:rgba(255,255,255,.14);color:#fff;border:1.5px solid rgba(255,255,255,.65);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}#jarss-biz .jz-b3{background:var(--deep);color:var(--lime)}#jarss-biz .jz-rowb{display:flex;flex-wrap:wrap;gap:12px}html.jz-js #jarss-biz .jz-rv{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}html.jz-js #jarss-biz .jz-rv.in{opacity:1;transform:none}@media (prefers-reduced-motion:reduce){html.jz-js #jarss-biz .jz-rv{opacity:1;transform:none;transition:none}#jarss-biz *{animation:none !important;transition:none !important}}#jarss-biz .jz-hero{position:relative;border-radius:30px;overflow:hidden;min-height:0;display:grid;gap:18px;padding:14px;background:var(--deep) center/cover no-repeat;box-shadow:0 26px 60px rgba(13,56,32,.2)}#jarss-biz .jz-hero::before{content:\"\";position:absolute;inset:0;background:linear-gradient(200deg,rgba(13,56,32,.42),rgba(13,56,32,.8));z-index:0}#jarss-biz .jz-hero>*{position:relative;z-index:1}#jarss-biz .jz-hc{padding:26px 22px;background:rgba(255,255,255,.12);-webkit-backdrop-filter:blur(18px) saturate(1.3);backdrop-filter:blur(18px) saturate(1.3);border:1px solid rgba(255,255,255,.28);border-radius:26px;color:#fff;align-self:center}#jarss-biz .jz-eb{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;letter-spacing:.06em;color:var(--lime);margin-bottom:14px}#jarss-biz .jz-t1{font-size:clamp(30px,7.2vw,58px);line-height:1.25;font-weight:800;color:#fff}#jarss-biz .jz-t1 em{font-style:normal;color:var(--lime)}#jarss-biz .jz-lead{margin:16px 0 22px;color:rgba(255,255,255,.92);font-size:15.5px}#jarss-biz .jz-note{margin-top:18px;font-size:13.5px;color:rgba(255,255,255,.78);border-top:1px solid rgba(255,255,255,.2);padding-top:14px}#jarss-biz .jz-side{display:none}#jarss-biz .jz-sc{display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:22px;background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.28);color:#fff}#jarss-biz .jz-sc b{display:block;font-size:15px}#jarss-biz .jz-sc small{opacity:.8;font-size:12.5px}#jarss-biz .jz-sc .jz-ico{background:rgba(201,219,140,.2);box-shadow:none;border:1px solid rgba(201,219,140,.4)}#jarss-biz .jz-arch{border-radius:200px 200px 22px 22px;overflow:hidden;border:1px solid rgba(255,255,255,.4);aspect-ratio:4/4.4;box-shadow:0 18px 40px rgba(0,0,0,.25)}#jarss-biz .jz-arch img{width:100%;height:100%;object-fit:cover}#jarss-biz .jz-caps{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:16px}#jarss-biz .jz-cap{display:flex;align-items:center;gap:10px;padding:12px 14px;font-weight:700;font-size:13.5px;color:var(--deep);border-radius:18px}#jarss-biz .jz-cap .jz-i{color:var(--g);width:22px;height:22px}#jarss-biz .jz-ab{display:grid;gap:16px}#jarss-biz .jz-abm{padding:26px 22px}#jarss-biz .jz-abm p{color:var(--mut);margin-top:12px}#jarss-biz .jz-vm{padding:22px 20px}#jarss-biz .jz-vm h3{display:flex;align-items:center;gap:10px;font-size:17px;color:var(--deep);margin-bottom:8px}#jarss-biz .jz-vm h3 .jz-i{color:var(--g);width:24px;height:24px}#jarss-biz .jz-vm p{font-size:14.5px;color:var(--mut)}#jarss-biz .jz-ab2{display:grid;gap:20px;padding:26px 20px}#jarss-biz .jz-ab2>div>p{color:var(--mut);margin-top:12px}#jarss-biz .jz-pts{display:grid;gap:12px}#jarss-biz .jz-pt{display:flex;gap:14px;align-items:flex-start;padding:14px;border-radius:18px;background:rgba(255,255,255,.55);border:1px solid var(--line)}#jarss-biz .jz-pt .jz-ico{width:42px;height:42px;border-radius:13px}#jarss-biz .jz-pt h3{font-size:16px;color:var(--deep)}#jarss-biz .jz-pt p{font-size:14px;color:var(--mut);margin-top:2px}#jarss-biz .jz-st{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;padding:26px 18px;margin-top:44px}#jarss-biz .jz-sn{text-align:center}#jarss-biz .jz-sn b{display:block;font-size:clamp(28px,6vw,44px);color:var(--lime);line-height:1.2;font-weight:800}#jarss-biz .jz-sn span{font-size:13.5px;opacity:.85}#jarss-biz .jz-demo{display:inline-block;margin-top:4px;font-size:11px;background:rgba(201,219,140,.2);color:var(--lime);padding:1px 8px;border-radius:999px}#jarss-biz .jz-sv{display:grid;gap:14px;align-items:start}#jarss-biz .jz-card{padding:0;overflow:hidden;transition:transform .3s ease,box-shadow .3s ease}#jarss-biz .jz-card:hover{transform:translateY(-3px);box-shadow:0 20px 44px rgba(13,56,32,.13)}#jarss-biz .jz-tog{display:flex;align-items:center;gap:14px;width:100%;padding:18px;background:none;border:0;font:inherit;color:inherit;text-align:right;cursor:pointer}#jarss-biz .jz-tog h3{flex:1;font-size:17px;color:var(--deep);line-height:1.5}#jarss-biz .jz-tog .jz-ch{color:var(--g);transition:transform .3s ease}#jarss-biz .jz-card.open .jz-ch{transform:rotate(180deg)}#jarss-biz .jz-pn{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s ease}#jarss-biz .jz-card.open .jz-pn{grid-template-rows:1fr}#jarss-biz .jz-pn>div{overflow:hidden}#jarss-biz .jz-pn p{padding:0 18px 20px;color:var(--mut);font-size:15px}#jarss-biz .jz-tr{display:grid;overflow:hidden;margin-top:44px}#jarss-biz .jz-tr .jz-tp{min-height:240px;background:var(--deep) center/cover no-repeat;position:relative}#jarss-biz .jz-tr .jz-tp::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(13,56,32,.55))}#jarss-biz .jz-tr .jz-tt{padding:28px 22px}#jarss-biz .jz-tr .jz-tt p{margin:12px 0 20px;color:rgba(255,255,255,.88)}#jarss-biz .jz-wy{display:grid;gap:14px}#jarss-biz .jz-wc{padding:22px 20px}#jarss-biz .jz-wc h3{margin:14px 0 6px;font-size:17px;color:var(--deep)}#jarss-biz .jz-wc p{color:var(--mut);font-size:14.5px}#jarss-biz .jz-sc2{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}#jarss-biz .jz-sk{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:18px 16px;font-weight:700;color:var(--deep);font-size:14.5px;line-height:1.5;transition:transform .3s,background .3s}#jarss-biz .jz-sk:hover{transform:translateY(-3px);background:rgba(255,255,255,.85)}#jarss-biz .jz-sk .jz-ico{width:42px;height:42px;border-radius:13px}#jarss-biz .jz-pr{display:grid;gap:14px;counter-reset:s;position:relative}#jarss-biz .jz-ps{display:flex;gap:16px;padding:18px;position:relative}#jarss-biz .jz-ps::before{counter-increment:s;content:counter(s);width:42px;height:42px;border-radius:50%;flex:none;display:grid;place-items:center;background:linear-gradient(145deg,var(--deep),var(--g));color:#F6F3E7;font-weight:800;font-size:18px;box-shadow:0 0 0 6px rgba(19,80,41,.08)}#jarss-biz .jz-ps h3{font-size:16.5px;color:var(--deep)}#jarss-biz .jz-ps p{color:var(--mut);font-size:14.5px;margin-top:4px}#jarss-biz .jz-fls{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 12px;margin-bottom:6px;scrollbar-width:none}#jarss-biz .jz-fls::-webkit-scrollbar{display:none}#jarss-biz .jz-fl{flex:none;border:1px solid var(--line);background:rgba(255,255,255,.7);color:var(--deep);font:inherit;font-weight:700;font-size:13.5px;padding:8px 18px;border-radius:999px;cursor:pointer}#jarss-biz .jz-fl[aria-pressed=true]{background:var(--deep);color:var(--lime);border-color:var(--deep)}#jarss-biz .jz-gal{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}#jarss-biz .jz-pj{position:relative;border:0;padding:0;border-radius:22px;overflow:hidden;aspect-ratio:1/1;cursor:pointer;background:var(--deep);font:inherit;color:#fff;text-align:right}#jarss-biz .jz-pj img{width:100%;height:100%;object-fit:cover;transition:transform .6s ease}#jarss-biz .jz-pj:hover img{transform:scale(1.06)}#jarss-biz .jz-pj span{position:absolute;inset:auto 0 0 0;padding:26px 12px 10px;background:linear-gradient(0deg,rgba(13,56,32,.85),transparent);font-size:13px;font-weight:700}#jarss-biz .jz-tag{position:absolute;top:10px;right:10px;font-size:11px;background:rgba(255,255,255,.85);color:var(--deep);padding:2px 10px;border-radius:999px;font-weight:700}#jarss-biz .jz-ba{position:relative;border-radius:24px;overflow:hidden;aspect-ratio:16/10;max-height:460px;width:100%;background:var(--deep);--cut:50%;touch-action:pan-y}#jarss-biz .jz-ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}#jarss-biz .jz-ba .b{clip-path:inset(0 calc(100% - var(--cut)) 0 0)}#jarss-biz .jz-ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;direction:ltr;margin:0}#jarss-biz .jz-ba i{position:absolute;top:0;bottom:0;left:var(--cut);width:2px;background:#fff;pointer-events:none}#jarss-biz .jz-ba i::after{content:\"\";position:absolute;top:50%;left:50%;width:44px;height:44px;margin:-22px;border-radius:50%;background:var(--lime);box-shadow:0 6px 16px rgba(0,0,0,.3)}#jarss-biz .jz-ba em{position:absolute;bottom:12px;font-style:normal;font-size:12px;font-weight:700;background:rgba(255,255,255,.88);color:var(--deep);padding:2px 12px;border-radius:999px}#jarss-biz .jz-ba em.l1{left:12px}#jarss-biz .jz-ba em.l2{right:12px}#jarss-biz .jz-ar{display:grid;gap:16px;padding:24px 20px}#jarss-biz .jz-rd{position:relative;aspect-ratio:1/1;max-width:260px;width:100%;margin:0 auto;border-radius:50%;background:radial-gradient(circle,rgba(201,219,140,.35),rgba(19,80,41,.1) 70%);border:1px solid var(--line);display:grid;place-items:center}#jarss-biz .jz-rd::before,#jarss-biz .jz-rd::after{content:\"\";position:absolute;border-radius:50%;border:1px dashed rgba(19,80,41,.3)}#jarss-biz .jz-rd::before{inset:16%}#jarss-biz .jz-rd::after{inset:32%}#jarss-biz .jz-rd b{position:relative;z-index:1;display:grid;place-items:center;gap:2px;font-size:14px;color:var(--deep)}#jarss-biz .jz-rd .jz-i{width:30px;height:30px;color:var(--g)}#jarss-biz .jz-lg{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:16px}#jarss-biz .jz-lg div{display:grid;place-items:center;padding:18px;min-height:80px}#jarss-biz .jz-lg img{max-height:44px;width:auto;object-fit:contain}#jarss-biz .jz-tm{display:grid;gap:14px}#jarss-biz .jz-tm figure{margin:0;padding:22px 20px}#jarss-biz .jz-tm blockquote{margin:10px 0 14px;color:var(--ink)}#jarss-biz .jz-tm figcaption{font-size:13.5px;color:var(--mut);font-weight:700}#jarss-biz .jz-fq{display:grid;gap:10px;max-width:860px}#jarss-biz .jz-fq details{padding:0;overflow:hidden}#jarss-biz .jz-fq summary{list-style:none;cursor:pointer;padding:16px 18px;display:flex;align-items:center;gap:12px;font-weight:700;color:var(--deep)}#jarss-biz .jz-fq summary::-webkit-details-marker{display:none}#jarss-biz .jz-fq summary span{flex:1}#jarss-biz .jz-fq summary .jz-i{color:var(--g);transition:transform .3s}#jarss-biz .jz-fq details[open] summary .jz-i{transform:rotate(45deg)}#jarss-biz .jz-fq details p{padding:0 18px 18px;color:var(--mut);font-size:15px}#jarss-biz .jz-fm{display:grid;gap:18px;padding:22px 16px;margin-top:44px}#jarss-biz .jz-fi h2{color:#fff}#jarss-biz .jz-fi p{color:rgba(255,255,255,.85);margin:10px 0 18px}#jarss-biz .jz-ck{display:grid;gap:10px;margin-bottom:18px}#jarss-biz .jz-ck li{display:flex;gap:10px;align-items:center;font-size:14.5px}#jarss-biz .jz-ck .jz-i{color:var(--lime)}#jarss-biz .jz-ct{display:grid;gap:10px}#jarss-biz .jz-ct a{display:flex;align-items:center;gap:10px;font-weight:700;font-size:14.5px;color:#fff;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18)}#jarss-biz .jz-ct .jz-i{color:var(--lime)}#jarss-biz form{background:rgba(255,255,255,.94);border-radius:22px;padding:20px 16px;color:var(--ink);display:grid;gap:14px}#jarss-biz .jz-row{display:grid;gap:14px}#jarss-biz .jz-f label,#jarss-biz .jz-f legend{display:block;font-weight:700;font-size:13.5px;color:var(--deep);margin-bottom:6px;padding:0}#jarss-biz .jz-f{border:0;margin:0;padding:0;min-width:0}#jarss-biz .jz-f input,#jarss-biz .jz-f select,#jarss-biz .jz-f textarea{width:100%;font:inherit;font-size:16px;padding:12px 14px;border:1.5px solid #d8e2d6;border-radius:14px;background:#fff;color:var(--ink);transition:border-color .2s,box-shadow .2s}#jarss-biz .jz-f textarea{min-height:110px;resize:vertical}#jarss-biz .jz-f input:focus,#jarss-biz .jz-f select:focus,#jarss-biz .jz-f textarea:focus{border-color:var(--g);box-shadow:0 0 0 4px rgba(19,80,41,.1)}#jarss-biz .jz-f.bad input,#jarss-biz .jz-f.bad select,#jarss-biz .jz-f.bad textarea{border-color:#b3412f}#jarss-biz .jz-er{display:none;color:#b3412f;font-size:12.5px;margin-top:4px}#jarss-biz .jz-f.bad .jz-er{display:block}#jarss-biz .jz-tags{display:flex;flex-wrap:wrap;gap:8px}#jarss-biz .jz-tags label{margin:0;cursor:pointer}#jarss-biz .jz-tags input{position:absolute;opacity:0;width:1px;height:1px}#jarss-biz .jz-tags span{display:inline-block;padding:7px 14px;border-radius:999px;border:1.5px solid #d8e2d6;font-size:13.5px;font-weight:700;color:var(--deep);background:#fff;transition:all .2s}#jarss-biz .jz-tags input:checked+span{background:var(--deep);color:var(--lime);border-color:var(--deep)}#jarss-biz .jz-tags input:focus-visible+span{outline:3px solid var(--gold);outline-offset:2px}#jarss-biz .jz-hp{position:absolute !important;left:-9999px !important;width:1px;height:1px;overflow:hidden}#jarss-biz .jz-ok{display:none;padding:14px 16px;border-radius:14px;background:rgba(201,219,140,.4);color:var(--deep);font-weight:700;font-size:14.5px}#jarss-biz .jz-ok.show{display:block}#jarss-biz .jz-nt{font-size:12.5px;color:var(--mut)}#jarss-biz .jz-cta{position:relative;overflow:hidden;text-align:center;padding:44px 20px;margin-top:44px;background:var(--deep) center/cover no-repeat}#jarss-biz .jz-cta::before{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,56,32,.78),rgba(13,56,32,.92))}#jarss-biz .jz-cta>*{position:relative}#jarss-biz .jz-cta h2{font-size:clamp(26px,5vw,40px);color:#fff;font-weight:800}#jarss-biz .jz-cta p{max-width:560px;margin:12px auto 22px;color:rgba(255,255,255,.88)}#jarss-biz .jz-cta .jz-rowb{justify-content:center}#jz-modal{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(8,28,17,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);direction:rtl}#jz-modal[hidden]{display:none !important}#jz-modal figure{margin:0;max-width:min(960px,100%);width:100%;position:relative}#jz-modal img{width:100%;max-height:78vh;object-fit:contain;border-radius:18px;background:#0D3820}#jz-modal figcaption{color:#fff;text-align:center;margin-top:10px;font:700 14px/1.6 inherit}#jz-modal button{position:absolute;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.16);color:#fff;cursor:pointer}#jz-modal button svg{width:22px;height:22px}#jz-modal .jz-mx{top:-54px;left:0}#jz-modal .jz-mp{top:calc(50% - 22px);right:6px}#jz-modal .jz-mn{top:calc(50% - 22px);left:6px}@media (min-width:640px){#jarss-biz{padding:16px 24px 72px}#jarss-biz .jz-caps{grid-template-columns:repeat(4,1fr)}#jarss-biz .jz-sc2{grid-template-columns:repeat(3,1fr)}#jarss-biz .jz-sv,#jarss-biz .jz-wy,#jarss-biz .jz-tm{grid-template-columns:repeat(2,1fr)}#jarss-biz .jz-st{grid-template-columns:repeat(4,1fr)}#jarss-biz .jz-gal{grid-template-columns:repeat(3,1fr)}#jarss-biz .jz-lg{grid-template-columns:repeat(3,1fr)}#jarss-biz .jz-row{grid-template-columns:1fr 1fr}#jarss-biz .jz-hc{padding:36px 34px}#jarss-biz .jz-ps{padding:22px}#jarss-biz .jz-pts{grid-template-columns:1fr 1fr}}@media (min-width:768px) and (max-width:1023px){#jarss-biz .jz-ab{grid-template-columns:1fr 1fr}#jarss-biz .jz-abm{grid-column:1/-1}#jarss-biz .jz-pr{grid-template-columns:1fr 1fr}#jarss-biz .jz-tr{grid-template-columns:1fr 1fr}#jarss-biz .jz-tr .jz-tp{min-height:100%}#jarss-biz .jz-ar{grid-template-columns:260px 1fr;align-items:center}}@media (min-width:1024px){#jarss-biz{padding:20px 32px 90px}#jarss-biz .jz-sec{padding-top:72px}#jarss-biz .jz-hero{grid-template-columns:1.35fr 1fr;min-height:620px;padding:34px;gap:28px}#jarss-biz .jz-hc{padding:46px 44px}#jarss-biz .jz-side{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-content:center}#jarss-biz .jz-side .jz-sc{grid-column:1/-1}#jarss-biz .jz-side .jz-arch:nth-of-type(2){margin-top:34px}#jarss-biz .jz-ab2{grid-template-columns:1fr 1.35fr;gap:40px;padding:40px;align-items:center}#jarss-biz .jz-ab{grid-template-columns:repeat(3,1fr);align-items:stretch}#jarss-biz .jz-abm{grid-column:1/-1;padding:38px 40px}#jarss-biz .jz-abm p{max-width:760px;font-size:16.5px}#jarss-biz .jz-vm{padding:26px 26px}#jarss-biz .jz-sv,#jarss-biz .jz-wy{grid-template-columns:repeat(3,1fr)}#jarss-biz .jz-wy{grid-template-columns:repeat(4,1fr)}#jarss-biz .jz-sc2{grid-template-columns:repeat(4,1fr)}#jarss-biz .jz-pr{grid-template-columns:repeat(5,1fr);gap:16px}#jarss-biz .jz-ps{flex-direction:column;padding:22px 18px}#jarss-biz .jz-tr{grid-template-columns:1fr 1fr}#jarss-biz .jz-tr .jz-tp{min-height:380px}#jarss-biz .jz-tr .jz-tt{padding:48px 44px;align-self:center}#jarss-biz .jz-gal{grid-template-columns:repeat(4,1fr)}#jarss-biz .jz-ar{grid-template-columns:260px 1fr;align-items:center;padding:34px 40px;gap:40px}#jarss-biz .jz-lg{grid-template-columns:repeat(6,1fr)}#jz-ba-wrap{grid-template-columns:1fr 1fr}#jarss-biz .jz-tm{grid-template-columns:repeat(3,1fr)}#jarss-biz .jz-fm{grid-template-columns:1fr 1.3fr;padding:44px;gap:44px;align-items:start}#jarss-biz form{padding:28px}#jarss-biz .jz-cta{padding:72px 40px}}@media (min-width:1600px){#jarss-biz{max-width:1480px}}#jarss-biz{--r:24px}#jarss-biz .jz-sec{padding-top:34px}#jarss-biz .jz-head{margin-bottom:18px}#jarss-biz .jz-dark{background:#1C3226}#jarss-biz .jz-hero::before{background:linear-gradient(200deg,rgba(16,30,22,.30),rgba(16,30,22,.74))}#jarss-biz .jz-hc{background:rgba(255,255,255,.10)}#jarss-biz .jz-eb,#jarss-biz .jz-t1 em{color:#D9E6B0}#jarss-biz .jz-ico{background:#E6EDDD;color:var(--g);box-shadow:none;border:1px solid rgba(19,80,41,.10)}#jarss-biz .jz-sc .jz-ico{background:rgba(255,255,255,.14);color:#F6F3E7;border:1px solid rgba(255,255,255,.3)}#jarss-biz .jz-note{display:none}#jarss-biz .jz-tog{cursor:default;pointer-events:none;padding:16px 16px 8px}#jarss-biz .jz-pn{grid-template-rows:1fr}#jarss-biz .jz-pn p{padding:0 16px 16px;font-size:14.5px}#jarss-biz .jz-tog h3{font-size:16.5px}#jarss-biz .jz-sv{gap:12px}#jarss-biz .jz-ban{display:flex;flex-direction:column;gap:14px;padding:18px;margin-top:14px}#jarss-biz .jz-ban h3{font-size:17px;color:var(--deep)}#jarss-biz .jz-ban p{font-size:14.5px;color:var(--mut)}#jarss-biz .jz-ban .jz-btn{align-self:flex-start;min-height:46px}#jarss-biz .jz-pts{display:grid;grid-template-columns:1fr;gap:10px}#jarss-biz .jz-pt{background:var(--glass);border:1px solid rgba(255,255,255,.75);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}#jarss-biz .jz-pills{display:flex;flex-wrap:wrap;gap:10px}#jarss-biz .jz-pill{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;font-weight:700;font-size:14px;color:var(--deep)}#jarss-biz .jz-pill .jz-i{color:var(--g);width:18px;height:18px}#jarss-biz .jz-ps{padding:16px}#jarss-biz .jz-ps::before{width:38px;height:38px;font-size:16px}#jarss-biz .jz-fm{margin-top:34px;padding:18px 14px}#jarss-biz .jz-fi h2{color:var(--deep)}#jarss-biz .jz-fi p{color:var(--mut)}#jarss-biz .jz-ct a{color:var(--deep);background:rgba(255,255,255,.7);border:1px solid var(--line)}#jarss-biz .jz-ct .jz-i{color:var(--g)}#jarss-biz form{background:rgba(255,255,255,.85);border:1px solid var(--line)}@media (min-width:640px){#jarss-biz .jz-pts{grid-template-columns:1fr 1fr}#jarss-biz .jz-ban{flex-direction:row;align-items:center}#jarss-biz .jz-ban>div{flex:1}#jarss-biz .jz-ban .jz-btn{align-self:center}#jarss-biz .jz-note{display:block}}@media (min-width:1024px){#jarss-biz .jz-sec{padding-top:52px}#jarss-biz .jz-pts{grid-template-columns:repeat(4,1fr)}#jarss-biz .jz-pr{grid-template-columns:repeat(4,1fr)}#jarss-biz .jz-fm{padding:36px}#jarss-biz .jz-ps{flex-direction:column}}html.jz-biz body::after{display:none!important}html.jz-biz::before{display:none!important}html.jz-biz body::before{opacity:.55!important}#jarss-biz .jz-ico{width:56px;height:56px;border-radius:18px;background:linear-gradient(145deg,#EEF4E1,#D3E4B9);color:var(--deep);border:1px solid rgba(19,80,41,.14);box-shadow:0 6px 16px rgba(19,80,41,.10),inset 0 1px 0 rgba(255,255,255,.8)}#jarss-biz .jz-ico .jz-i{width:28px;height:28px;stroke-width:1.8}#jarss-biz .jz-pt .jz-ico{width:56px;height:56px;border-radius:18px}#jarss-biz .jz-ban .jz-ico{width:60px;height:60px}#jarss-biz .jz-sc .jz-ico{background:rgba(255,255,255,.14);color:#F6F3E7;border:1px solid rgba(255,255,255,.3);box-shadow:none;width:48px;height:48px}#jarss-biz .jz-tog{gap:14px}#jarss-biz .jz-pt{gap:16px;padding:18px;align-items:center}#jarss-biz .jz-pt h3{font-size:17px}#jarss-biz .jz-pills{display:grid;grid-template-columns:1fr 1fr;gap:12px}#jarss-biz .jz-pill{flex-direction:column;justify-content:flex-start;text-align:center;gap:14px;padding:22px 10px 18px;border-radius:24px;font-size:14.5px;line-height:1.5;min-height:132px}#jarss-biz .jz-pill .jz-i{width:56px;height:56px;padding:14px;box-sizing:border-box;border-radius:18px;background:linear-gradient(145deg,#EEF4E1,#D3E4B9);color:var(--deep);border:1px solid rgba(19,80,41,.14);box-shadow:0 6px 16px rgba(19,80,41,.10),inset 0 1px 0 rgba(255,255,255,.8)}@media (min-width:768px){#jarss-biz .jz-pills{grid-template-columns:repeat(4,1fr);gap:14px}#jarss-biz .jz-pill{min-height:150px;font-size:15.5px}}@media (hover:hover){#jarss-biz .jz-pill{transition:transform .3s,box-shadow .3s}#jarss-biz .jz-pill:hover{transform:translateY(-4px);box-shadow:0 16px 34px rgba(19,80,41,.14)}}#jarss-biz{padding-bottom:0}#jarss-biz .jz-fm{margin-bottom:0}html.jz-biz main{padding-bottom:0!important;margin-bottom:0!important}#jarss-biz .jz-ban{display:grid;grid-template-columns:auto 1fr;grid-template-areas:\"i t\" \"p p\" \"b b\";column-gap:14px;row-gap:6px;align-items:center;padding:18px 16px 18px}#jarss-biz .jz-ban>.jz-ico{grid-area:i;width:56px;height:56px}#jarss-biz .jz-ban>div{display:contents}#jarss-biz .jz-ban h3{grid-area:t;font-size:16.5px;margin:0}#jarss-biz .jz-ban p{grid-area:p;font-size:14.5px;margin:0;padding-top:4px}#jarss-biz .jz-ban>.jz-btn{grid-area:b;justify-self:start;margin-top:10px}@media (min-width:640px){#jarss-biz .jz-ban{grid-template-columns:auto 1fr auto;grid-template-areas:\"i t b\" \"i p b\";column-gap:18px;padding:20px 22px}#jarss-biz .jz-ban>.jz-btn{margin-top:0;align-self:center}}@media (min-width:1024px){#jarss-biz{box-sizing:border-box;width:100vw;max-width:none;margin-inline:calc(50% - 50vw);padding-inline:max(32px,calc((100vw - 1240px)/2));padding-top:24px}#jarss-biz .jz-head{max-width:none;text-align:center;margin-bottom:34px}#jarss-biz .jz-sec{padding-top:64px}#jarss-biz .jz-sec:has(#jz-why-h){margin-top:64px;padding:52px 44px 48px;border-radius:38px;background:linear-gradient(135deg,rgba(255,255,255,.78),rgba(222,235,205,.55));border:1px solid rgba(255,255,255,.85);box-shadow:0 24px 60px rgba(19,80,41,.10)}#jarss-biz .jz-pts{gap:18px}#jarss-biz .jz-pt{flex-direction:column;align-items:center;text-align:center;gap:16px;padding:28px 20px;border-radius:24px;background:rgba(255,255,255,.8)}#jarss-biz .jz-pt h3{font-size:18px}#jarss-biz .jz-pt p{font-size:14.5px;margin-top:6px}#jarss-biz .jz-pills{gap:18px}#jarss-biz .jz-pill{min-height:164px;font-size:16px;border-radius:26px}#jarss-biz .jz-pr{gap:18px}#jarss-biz .jz-ps{padding:28px 22px;align-items:center;text-align:center;border-radius:26px}#jarss-biz .jz-fq{max-width:820px;margin-inline:auto}#jarss-biz .jz-fm{grid-template-columns:1fr 1.2fr;gap:0;padding:14px;margin-top:70px;border-radius:40px;align-items:stretch}#jarss-biz .jz-fi{display:flex;flex-direction:column;justify-content:flex-start;gap:14px;padding:44px 40px;border-radius:28px;color:#fff;background:linear-gradient(180deg,rgba(16,30,22,.45),rgba(16,30,22,.82)),url(\"https://media.zid.store/a29fce74-bdef-4bca-8da6-1f15d7cca6a1/a2eeb217-3856-439e-8db5-e22b1765f932.webp\") center/cover #243a2d}#jarss-biz .jz-fi .jz-k{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.3);color:#fff;align-self:flex-start;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}#jarss-biz .jz-fi h2{color:#fff;font-size:clamp(30px,3.2vw,44px);margin-top:4px}#jarss-biz .jz-fi p{color:rgba(255,255,255,.88);margin:14px 0 0;font-size:16.5px;max-width:420px}#jarss-biz .jz-ct{gap:12px;margin-top:auto;padding-top:40px}#jarss-biz .jz-ct a{color:#fff;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.3);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);padding:14px 18px;border-radius:20px;font-size:15.5px;transition:background .25s,transform .25s}#jarss-biz .jz-ct a:hover{background:rgba(255,255,255,.24);transform:translateY(-2px)}#jarss-biz .jz-ct .jz-i{color:#D9E6B0;width:22px;height:22px}#jarss-biz form{margin:0;border:0;background:transparent;box-shadow:none;padding:30px 34px}}@media (min-width:1600px){#jarss-biz{padding-inline:max(32px,calc((100vw - 1320px)/2))}}#jarss-biz .jz-side .jz-arch{grid-column:1/-1;aspect-ratio:16/11;border-radius:240px 240px 24px 24px;margin-top:0}@media (max-width:1023px){#jarss-biz .jz-side .jz-arch{aspect-ratio:16/9;border-radius:160px 160px 22px 22px}}@media (max-width:1023px){#jarss-biz .jz-fm{display:grid;grid-template-columns:1fr;gap:10px;padding:10px;margin-top:30px;border-radius:32px}#jarss-biz .jz-fi{display:flex;flex-direction:column;gap:10px;padding:26px 20px 20px;border-radius:24px;color:#fff;background:linear-gradient(180deg,rgba(16,30,22,.50),rgba(16,30,22,.84)),url(\"https://media.zid.store/a29fce74-bdef-4bca-8da6-1f15d7cca6a1/a2eeb217-3856-439e-8db5-e22b1765f932.webp\") center/cover #243a2d}#jarss-biz .jz-fi .jz-k{align-self:flex-start;background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.3);color:#fff;margin-bottom:2px}#jarss-biz .jz-fi h2{color:#fff;font-size:26px;line-height:1.35}#jarss-biz .jz-fi p{color:rgba(255,255,255,.88);margin:0;font-size:14.5px;line-height:1.7}#jarss-biz .jz-ct{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}#jarss-biz .jz-ct a{justify-content:center;gap:8px;padding:12px 8px;font-size:13.5px;color:#fff;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.3);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-radius:16px;min-width:0}#jarss-biz .jz-ct a span{overflow:hidden;text-overflow:ellipsis}#jarss-biz .jz-ct .jz-i{color:#D9E6B0;width:19px;height:19px}#jarss-biz form{margin:0;border:0;background:transparent;box-shadow:none;padding:12px 8px 10px;gap:12px}#jarss-biz .jz-row{grid-template-columns:1fr 1fr;gap:10px}#jarss-biz .jz-f label,#jarss-biz .jz-f legend{font-size:12.5px;margin-bottom:5px}#jarss-biz .jz-f input,#jarss-biz .jz-f select,#jarss-biz .jz-f textarea{padding:12px;border-radius:14px;background:rgba(255,255,255,.95);min-width:0}#jarss-biz .jz-f textarea{min-height:96px}#jarss-biz .jz-tags{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#jarss-biz .jz-tags label{display:block}#jarss-biz .jz-tags span{display:flex;align-items:center;justify-content:center;text-align:center;padding:10px 4px;font-size:13px;border-radius:14px;white-space:nowrap}#jarss-biz #jz-send{min-height:54px;font-size:16px}#jarss-biz .jz-f input,#jarss-biz .jz-f select{min-height:48px;box-sizing:border-box}}@media (max-width:359px){#jarss-biz .jz-row{grid-template-columns:1fr}}#jarss-biz .jz-st.jz-dark{background:linear-gradient(135deg,rgba(255,255,255,.86),rgba(226,237,210,.7));color:var(--deep);border:1px solid rgba(255,255,255,.9);box-shadow:0 18px 44px rgba(19,80,41,.10);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);margin-top:36px;padding:26px 14px}#jarss-biz .jz-sn b{color:var(--g);font-size:clamp(32px,7vw,48px)}#jarss-biz .jz-sn span{font-size:14.5px;font-weight:700;opacity:1;color:var(--deep)}#jarss-biz .jz-sn{padding:6px 4px}@media (min-width:1024px){#jarss-biz .jz-st.jz-dark{margin-top:64px;padding:38px 20px}#jarss-biz .jz-sn+.jz-sn{border-inline-start:1px solid rgba(19,80,41,.14)}#jarss-biz .jz-sn span{font-size:16px}}#jarss-biz .jz-st.jz-dark{background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;padding:0;margin-top:34px;grid-template-columns:1fr 1fr;gap:12px;color:var(--deep)}#jarss-biz .jz-sn{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:22px 10px 20px;border-radius:26px;background:linear-gradient(160deg,rgba(255,255,255,.92),rgba(232,241,218,.7));border:1px solid rgba(255,255,255,.9);box-shadow:0 14px 34px rgba(19,80,41,.09)}#jarss-biz .jz-sn::after{content:\"\";position:absolute;inset-inline-end:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,rgba(201,219,140,.38),transparent 70%);pointer-events:none}#jarss-biz .jz-si{display:grid;place-items:center;width:46px;height:46px;border-radius:15px;margin-bottom:8px;background:linear-gradient(145deg,#EEF4E1,#D3E4B9);border:1px solid rgba(19,80,41,.14);color:var(--deep);font-style:normal}#jarss-biz .jz-si .jz-i{width:24px;height:24px}#jarss-biz .jz-sn b{font-size:clamp(36px,10vw,50px);line-height:1.05;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums;background:linear-gradient(180deg,var(--deep),#2b7a46);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}#jarss-biz .jz-sn span{font-size:14px;font-weight:700;color:var(--mut);line-height:1.5}#jarss-biz .jz-sn:first-child{background:linear-gradient(150deg,#0F3A22,#1F4D33);border-color:rgba(255,255,255,.12);box-shadow:0 18px 40px rgba(13,56,32,.28)}#jarss-biz .jz-sn:first-child .jz-si{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.28);color:#D9E6B0}#jarss-biz .jz-sn:first-child b{background:none;-webkit-text-fill-color:#E3EDBB;color:#E3EDBB}#jarss-biz .jz-sn:first-child span{color:rgba(255,255,255,.88)}#jarss-biz .jz-sn:first-child::after{background:radial-gradient(circle,rgba(201,219,140,.22),transparent 70%)}@media (min-width:1024px){#jarss-biz .jz-st.jz-dark{grid-template-columns:repeat(4,1fr);gap:18px;margin-top:64px;padding:0}#jarss-biz .jz-sn+.jz-sn{border-inline-start:1px solid rgba(255,255,255,.9)}#jarss-biz .jz-sn{padding:32px 16px 28px;border-radius:30px}#jarss-biz .jz-sn span{font-size:16px}#jarss-biz .jz-si{width:54px;height:54px;border-radius:17px}#jarss-biz .jz-si .jz-i{width:27px;height:27px}}#jarss-biz .jz-st.jz-dark{display:block;background:none;border:0;box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;padding:0;margin-top:40px;color:var(--deep)}#jarss-biz .jz-sx{display:grid;gap:14px;padding:14px;border-radius:34px;background:linear-gradient(150deg,rgba(255,255,255,.9),rgba(226,237,210,.6));border:1px solid rgba(255,255,255,.92);box-shadow:0 22px 56px rgba(19,80,41,.10)}#jarss-biz .jz-sxh{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:6px;padding:70px 20px 34px;border-radius:200px 200px 26px 26px;color:#fff;background:linear-gradient(180deg,#0F3A22,#1F4D33)}#jarss-biz .jz-sxh::before,#jarss-biz .jz-sxh::after{content:\"\";position:absolute;pointer-events:none;border:1px solid rgba(255,255,255,.14)}#jarss-biz .jz-sxh::before{inset:12px 12px auto;height:70%;border-radius:190px 190px 0 0;border-bottom:0}#jarss-biz .jz-sxh::after{inset:28px 28px auto;height:60%;border-radius:170px 170px 0 0;border-bottom:0;border-color:rgba(255,255,255,.08)}#jarss-biz .jz-sxk{position:relative;font-size:13px;font-weight:700;letter-spacing:.04em;color:#D9E6B0}#jarss-biz .jz-sxh b{position:relative;font-size:clamp(72px,24vw,104px);line-height:1;font-weight:800;letter-spacing:-.03em;color:#E9F1C8;font-variant-numeric:tabular-nums}#jarss-biz .jz-sxs{position:relative;font-size:16px;font-weight:700;color:rgba(255,255,255,.9)}#jarss-biz .jz-sxl{list-style:none;margin:0;padding:4px 8px 6px;display:grid;align-content:center}#jarss-biz .jz-sxl li{display:grid;grid-template-columns:auto 1fr auto;grid-template-areas:\"i l n\" \"b b b\";align-items:center;column-gap:14px;row-gap:12px;padding:18px 0;border-bottom:1px solid rgba(19,80,41,.10)}#jarss-biz .jz-sxl li:last-child{border-bottom:0}#jarss-biz .jz-sxl .jz-si{grid-area:i;display:grid;place-items:center;width:46px;height:46px;border-radius:15px;background:linear-gradient(145deg,#EEF4E1,#D3E4B9);border:1px solid rgba(19,80,41,.14);color:var(--deep);font-style:normal;margin:0}#jarss-biz .jz-sxl .jz-si .jz-i{width:24px;height:24px}#jarss-biz .jz-sxl li>span{grid-area:l;font-size:16.5px;font-weight:700;color:var(--deep)}#jarss-biz .jz-sxl li>b{grid-area:n;font-size:34px;line-height:1;font-weight:800;color:var(--g);background:none;-webkit-text-fill-color:currentColor;font-variant-numeric:tabular-nums}#jarss-biz .jz-bar{grid-area:b;display:block;height:6px;border-radius:99px;background:rgba(19,80,41,.10);overflow:hidden}#jarss-biz .jz-bar u{display:block;height:100%;width:var(--w);border-radius:99px;background:linear-gradient(90deg,#9DC06F,#135029);transition:width 1.4s cubic-bezier(.2,.7,.2,1) .2s}html.jz-js #jz-stats:not(.in) .jz-bar u{width:0}@media (min-width:1024px){#jarss-biz .jz-st.jz-dark{margin-top:70px}#jarss-biz .jz-sx{grid-template-columns:.9fr 1.1fr;gap:34px;padding:20px;border-radius:40px;align-items:stretch}#jarss-biz .jz-sxh{padding:120px 30px 52px;border-radius:300px 300px 30px 30px}#jarss-biz .jz-sxh::before{inset:16px 16px auto;border-radius:280px 280px 0 0}#jarss-biz .jz-sxh::after{inset:36px 36px auto;border-radius:250px 250px 0 0}#jarss-biz .jz-sxh b{font-size:clamp(110px,9vw,150px)}#jarss-biz .jz-sxs{font-size:20px}#jarss-biz .jz-sxl{padding:10px 28px 10px 14px}#jarss-biz .jz-sxl li{padding:26px 0;column-gap:20px}#jarss-biz .jz-sxl .jz-si{width:56px;height:56px;border-radius:18px}#jarss-biz .jz-sxl .jz-si .jz-i{width:28px;height:28px}#jarss-biz .jz-sxl li>span{font-size:20px}#jarss-biz .jz-sxl li>b{font-size:46px}#jarss-biz .jz-bar{height:7px}}#jarss-biz .jz-sy{position:relative;overflow:hidden;display:grid;gap:6px;padding:34px 16px 22px;border-radius:34px;text-align:center;background:radial-gradient(120% 90% at 50% 0%,rgba(255,255,255,.95),rgba(236,243,225,.7) 60%,rgba(226,237,210,.55));border:1px solid rgba(255,255,255,.95);box-shadow:0 20px 50px rgba(19,80,41,.08)}#jarss-biz .jz-syh{display:flex;flex-direction:column;align-items:center;gap:8px}#jarss-biz .jz-syk{display:inline-block;padding:6px 16px;border-radius:99px;font-size:12.5px;font-weight:700;letter-spacing:.03em;color:#4C6B3B;background:rgba(201,219,140,.35);border:1px solid rgba(255,255,255,.9)}#jarss-biz .jz-syn{position:relative;display:grid;place-items:center;width:min(78vw,230px);aspect-ratio:1;margin:6px 0 2px}#jarss-biz .jz-syn::before,#jarss-biz .jz-syn::after{content:\"\";position:absolute;border-radius:50%;pointer-events:none}#jarss-biz .jz-syn::before{inset:0;border:1px solid rgba(19,80,41,.12);background:radial-gradient(circle,rgba(255,255,255,.9),rgba(255,255,255,0) 70%)}#jarss-biz .jz-syn::after{inset:16%;border:1px dashed rgba(19,80,41,.18)}#jarss-biz .jz-syn b{position:relative;z-index:1;font-size:clamp(60px,19vw,84px);line-height:1;font-weight:700;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:#135029;background:linear-gradient(160deg,#0F3A22,#5E8F45);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}#jarss-biz .jz-sys{font-size:16px;font-weight:700;color:#244A33}#jarss-biz .jz-syl{list-style:none;margin:18px 0 0;padding:20px 0 0;display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid rgba(19,80,41,.1)}#jarss-biz .jz-syl li{display:flex;flex-direction:column;align-items:center;gap:6px;padding:0 6px}#jarss-biz .jz-syl li+li{border-inline-start:1px solid rgba(19,80,41,.1)}#jarss-biz .jz-syl .jz-si{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;margin:0 0 2px;font-style:normal;color:#2F5D3E;background:radial-gradient(circle at 35% 30%,#fff,#E4EED0);border:1px solid rgba(19,80,41,.1);box-shadow:0 6px 16px rgba(19,80,41,.08)}#jarss-biz .jz-syl .jz-si .jz-i{width:22px;height:22px}#jarss-biz .jz-syl b{font-size:34px;line-height:1.1;font-weight:700;color:#135029;font-variant-numeric:tabular-nums;background:none;-webkit-text-fill-color:currentColor}#jarss-biz .jz-syl span{font-size:13px;line-height:1.5;font-weight:600;color:#5B6F61}@media (min-width:768px){#jarss-biz .jz-sy{padding:44px 32px 30px}#jarss-biz .jz-syl li{gap:8px}#jarss-biz .jz-syl span{font-size:15px}#jarss-biz .jz-syl b{font-size:42px}#jarss-biz .jz-syl .jz-si{width:54px;height:54px}#jarss-biz .jz-syl .jz-si .jz-i{width:26px;height:26px}}@media (min-width:1024px){#jarss-biz .jz-sy{grid-template-columns:auto 1fr;align-items:center;gap:20px 56px;padding:52px 64px;text-align:start;border-radius:44px}#jarss-biz .jz-syh{padding-inline-end:56px;border-inline-end:1px solid rgba(19,80,41,.1)}#jarss-biz .jz-syn{width:260px}#jarss-biz .jz-syn b{font-size:104px}#jarss-biz .jz-sys{font-size:18px}#jarss-biz .jz-syl{margin:0;padding:0;border-top:0;gap:0}#jarss-biz .jz-syl li{padding:6px 18px}#jarss-biz .jz-syl b{font-size:54px}#jarss-biz .jz-syl span{font-size:16.5px}#jarss-biz .jz-syl .jz-si{width:62px;height:62px}#jarss-biz .jz-syl .jz-si .jz-i{width:30px;height:30px}}#jarss-biz .jz-sy{padding:22px 14px 16px;gap:4px;border-radius:28px}#jarss-biz .jz-syk{padding:5px 13px;font-size:12px}#jarss-biz .jz-syn{width:min(52vw,150px);margin:4px 0 0}#jarss-biz .jz-syn b{font-size:clamp(44px,13vw,58px)}#jarss-biz .jz-sys{font-size:14.5px}#jarss-biz .jz-syl{margin:12px 0 0;padding:14px 0 0}#jarss-biz .jz-syl li{gap:4px}#jarss-biz .jz-syl .jz-si{width:36px;height:36px}#jarss-biz .jz-syl .jz-si .jz-i{width:18px;height:18px}#jarss-biz .jz-syl b{font-size:26px}#jarss-biz .jz-syl span{font-size:12px}@media (min-width:768px){#jarss-biz .jz-sy{padding:28px 26px 22px}#jarss-biz .jz-syn{width:170px}#jarss-biz .jz-syn b{font-size:66px}#jarss-biz .jz-syl b{font-size:32px}#jarss-biz .jz-syl span{font-size:13.5px}#jarss-biz .jz-syl .jz-si{width:42px;height:42px}#jarss-biz .jz-syl .jz-si .jz-i{width:21px;height:21px}}@media (min-width:1024px){#jarss-biz .jz-sy{padding:30px 48px;gap:16px 40px;border-radius:34px}#jarss-biz .jz-syh{padding-inline-end:40px}#jarss-biz .jz-syn{width:176px}#jarss-biz .jz-syn b{font-size:68px}#jarss-biz .jz-sys{font-size:15.5px}#jarss-biz .jz-syl li{padding:4px 14px}#jarss-biz .jz-syl b{font-size:38px}#jarss-biz .jz-syl span{font-size:14.5px}#jarss-biz .jz-syl .jz-si{width:46px;height:46px}#jarss-biz .jz-syl .jz-si .jz-i{width:23px;height:23px}}@media (min-width:1024px){#jarss-biz{padding-inline:max(32px,calc((100vw - 1200px)/2))}#jarss-biz .jz-hero{grid-template-columns:minmax(0,600px) 1fr;min-height:560px;padding:60px 56px 44px;gap:24px;border-radius:36px;align-items:stretch;box-shadow:0 28px 64px rgba(13,56,32,.22)}#jarss-biz .jz-hero::before{background:linear-gradient(270deg,rgba(9,36,21,.94) 0%,rgba(9,36,21,.82) 34%,rgba(9,36,21,.34) 66%,rgba(9,36,21,.08) 100%),linear-gradient(0deg,rgba(9,36,21,.45),rgba(9,36,21,0) 38%)}#jarss-biz .jz-hc{padding:0;background:none;border:0;border-radius:0;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none;align-self:center}#jarss-biz .jz-hc .jz-eb{margin-bottom:18px}#jarss-biz .jz-t1{font-size:clamp(46px,4.2vw,60px);line-height:1.22;margin-bottom:20px}#jarss-biz .jz-lead{font-size:17.5px;line-height:1.95;max-width:540px;color:rgba(255,255,255,.9)}#jarss-biz .jz-rowb{margin-top:28px}#jarss-biz .jz-note{margin-top:30px;padding-top:20px;max-width:540px;font-size:14px;line-height:1.9;color:rgba(255,255,255,.72);border-top:1px solid rgba(255,255,255,.2)}#jarss-biz .jz-side{display:flex;align-items:flex-end;justify-content:flex-end}#jarss-biz .jz-side .jz-arch{display:none}#jarss-biz .jz-sc{margin:0;min-width:320px;padding:16px 20px;background:rgba(255,255,255,.14);-webkit-backdrop-filter:blur(16px) saturate(1.3);backdrop-filter:blur(16px) saturate(1.3);border:1px solid rgba(255,255,255,.3);border-radius:22px;box-shadow:0 14px 34px rgba(0,0,0,.2)}}#jarss-biz .jz-gal{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}#jarss-biz .jz-pj{border-radius:24px;aspect-ratio:4/3;box-shadow:0 14px 34px rgba(13,56,32,.16);outline:1.5px solid rgba(180,154,112,.45);outline-offset:-1.5px}#jarss-biz .jz-gal .jz-pj:first-child{grid-column:1/-1;aspect-ratio:16/10}#jarss-biz .jz-gal.n2 .jz-pj:first-child{grid-column:auto;aspect-ratio:4/3}#jarss-biz .jz-gal.n1{grid-template-columns:1fr}#jarss-biz .jz-pj::after{content:\"\";position:absolute;inset:0;background:linear-gradient(0deg,rgba(9,36,21,.45),transparent 42%);pointer-events:none;opacity:.9;transition:opacity .4s}#jarss-biz .jz-pj:hover::after{opacity:1}#jarss-biz .jz-pj span{z-index:1;inset:auto 14px 14px 14px;padding:9px 16px;width:max-content;max-width:calc(100% - 28px);background:rgba(255,255,255,.2);-webkit-backdrop-filter:blur(12px) saturate(1.3);backdrop-filter:blur(12px) saturate(1.3);border:1px solid rgba(255,255,255,.4);border-radius:999px;font-size:13.5px}@media (min-width:768px){#jarss-biz .jz-gal{gap:18px}}@media (min-width:1024px){#jarss-biz .jz-gal{grid-template-columns:repeat(12,1fr);grid-auto-rows:clamp(190px,17vw,250px);gap:20px}#jarss-biz .jz-pj,#jarss-biz .jz-gal .jz-pj:first-child{aspect-ratio:auto;grid-column:span 4;grid-row:span 1;border-radius:28px}#jarss-biz .jz-gal.n3 .jz-pj:first-child{grid-column:span 7;grid-row:span 2}#jarss-biz .jz-gal.n3 .jz-pj:not(:first-child){grid-column:span 5}#jarss-biz .jz-gal.n2 .jz-pj,#jarss-biz .jz-gal.n2 .jz-pj:first-child{grid-column:span 6;grid-row:span 2}#jarss-biz .jz-gal.n1 .jz-pj{grid-column:1/-1;grid-row:span 2}#jarss-biz .jz-gal.n4 .jz-pj:first-child{grid-column:span 8;grid-row:span 2}#jarss-biz .jz-gal.n4 .jz-pj:nth-child(2),#jarss-biz .jz-gal.n4 .jz-pj:nth-child(3){grid-column:span 4}#jarss-biz .jz-gal.n4 .jz-pj:nth-child(4){grid-column:span 12;grid-row:span 1}}#jarss-biz .jz-gal,#jarss-biz .jz-gal.n1,#jarss-biz .jz-gal.n2,#jarss-biz .jz-gal.n3,#jarss-biz .jz-gal.n4{display:flex!important;flex-wrap:wrap!important;justify-content:center;align-items:flex-start;gap:16px!important;column-count:auto!important;grid-template-columns:none;--g:16px}#jarss-biz .jz-gal .jz-pj{flex:0 0 auto!important;display:block!important;position:relative;isolation:isolate;margin:0!important;padding:0;border-radius:26px!important;overflow:hidden;line-height:0;background:#DDE8D6!important;aspect-ratio:4/3!important;height:auto!important;width:calc((100% - var(--g)*(var(--c,3) - 1))/var(--c,3))!important;grid-column:auto!important;grid-row:auto!important;column-span:none!important;box-shadow:0 14px 34px rgba(13,56,32,.14),0 2px 6px rgba(13,56,32,.06);outline:1px solid rgba(180,154,112,.4);outline-offset:-1px;transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .45s}#jarss-biz .jz-gal .jz-pj img{display:block!important;position:relative;width:100%!important;height:100%!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;object-fit:cover!important;object-position:center 62%;vertical-align:top;transition:transform .8s cubic-bezier(.2,.7,.2,1)}#jarss-biz .jz-gal .jz-pj::after{content:\"\";position:absolute;inset:0;z-index:2;background:linear-gradient(0deg,rgba(9,36,21,.22),transparent 40%);pointer-events:none}@media(hover:hover){#jarss-biz .jz-gal .jz-pj:hover{transform:translateY(-4px);box-shadow:0 22px 48px rgba(13,56,32,.2),0 3px 8px rgba(13,56,32,.08)}#jarss-biz .jz-gal .jz-pj:hover img{transform:scale(1.04)}}@media(min-width:1024px){#jarss-biz .jz-gal,#jarss-biz .jz-gal.n1,#jarss-biz .jz-gal.n2,#jarss-biz .jz-gal.n3,#jarss-biz .jz-gal.n4{gap:20px!important;--g:20px}#jarss-biz .jz-gal .jz-pj{border-radius:30px!important}}@media(max-width:767px){#jarss-biz .jz-gal,#jarss-biz .jz-gal.n1,#jarss-biz .jz-gal.n2,#jarss-biz .jz-gal.n3,#jarss-biz .jz-gal.n4{flex-wrap:nowrap!important;justify-content:flex-start;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;gap:12px!important;--g:12px;padding:4px 2px 22px;scrollbar-width:none;scroll-padding-inline:2px}#jarss-biz .jz-gal::-webkit-scrollbar{display:none}#jarss-biz .jz-gal .jz-pj{width:min(82%,340px)!important;scroll-snap-align:start;border-radius:24px!important}}#jarss-biz .jz-cts{display:grid;grid-template-columns:1fr;gap:14px;align-items:stretch}#jarss-biz .jz-ct{height:100%;box-sizing:border-box;padding:20px 20px 18px;display:flex;flex-direction:column;gap:12px;transition:transform .3s ease,box-shadow .3s ease}#jarss-biz .jz-ct:hover{transform:translateY(-3px);box-shadow:0 20px 44px rgba(13,56,32,.13)}#jarss-biz .jz-cth{display:flex;align-items:center;gap:14px}#jarss-biz .jz-cth .jz-ico{flex:none;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:linear-gradient(160deg,#EEF6D6,#D3E5A2);color:#0D3820;box-shadow:inset 0 0 0 1px rgba(180,154,112,.45),0 6px 14px rgba(19,80,41,.1)}#jarss-biz .jz-cth .jz-i{width:26px;height:26px;stroke-width:1.9}#jarss-biz .jz-ct h3{margin:0;font-size:17px;line-height:1.5;font-weight:800;color:var(--deep)}#jarss-biz .jz-cti{display:block;margin-top:2px;font-size:13px;font-weight:600;color:var(--mut)}#jarss-biz .jz-ctl{margin:auto 0 0;padding:12px 0 0;border-top:1px solid var(--line);display:grid;gap:9px}#jarss-biz .jz-ctl div{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:13.5px}#jarss-biz .jz-ctl dt{color:var(--mut);font-weight:600}#jarss-biz .jz-ctl dd{margin:0;color:var(--ink);font-weight:800;text-align:left;direction:ltr;unicode-bidi:plaintext}#jarss-biz .jz-cok{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:5px 12px;border-radius:999px;background:rgba(201,219,140,.38);color:var(--deep);font-size:12.5px;font-weight:800}#jarss-biz .jz-cok .jz-i{width:15px;height:15px;stroke-width:2.6}@media(min-width:768px){#jarss-biz .jz-cts{grid-template-columns:repeat(2,1fr);gap:16px}}@media(min-width:1024px){#jarss-biz .jz-cts{grid-template-columns:repeat(4,1fr);gap:18px}#jarss-biz .jz-ct{padding:24px 22px 20px}#jarss-biz .jz-cth{flex-direction:column;align-items:flex-start;gap:14px}}#jarss-biz .jz-cth .jz-ico .jz-i{color:#0D3820!important;stroke:#0D3820!important}#jarss-biz .jz-cok .jz-i{color:#135029!important;stroke:#135029!important}@media(max-width:767px){#jarss-biz .jz-cts{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#jarss-biz .jz-ct{padding:14px 13px 12px;gap:9px;border-radius:20px}#jarss-biz .jz-cth{flex-direction:column;align-items:flex-start;gap:9px}#jarss-biz .jz-cth .jz-ico{width:38px;height:38px;border-radius:12px}#jarss-biz .jz-cth .jz-i{width:20px;height:20px}#jarss-biz .jz-ct h3{font-size:13.5px;line-height:1.45}#jarss-biz .jz-cti{font-size:10.5px;line-height:1.5;margin-top:3px}#jarss-biz .jz-cok{padding:3px 9px;font-size:11px}#jarss-biz .jz-cok .jz-i{width:12px;height:12px}#jarss-biz .jz-ctl{padding-top:9px;gap:7px}#jarss-biz .jz-ctl div{flex-direction:column;align-items:flex-start;gap:1px;font-size:12px}#jarss-biz .jz-ctl dt{font-size:10.5px}#jarss-biz .jz-ctl dd{text-align:right;direction:rtl;unicode-bidi:plaintext}}@media(max-width:767px){#jarss-biz .jz-ct,#jarss-biz .jz-ct *{line-height:1.45}#jarss-biz .jz-ct h3{line-height:1.4;margin:0!important}#jarss-biz .jz-ctl,#jarss-biz .jz-ctl div,#jarss-biz .jz-ctl dt,#jarss-biz .jz-ctl dd{margin:0!important;padding-top:0;padding-bottom:0}#jarss-biz .jz-ctl{padding-top:8px!important;gap:6px!important}#jarss-biz .jz-ctl div{gap:0!important}#jarss-biz .jz-cti{margin:2px 0 0!important}#jarss-biz .jz-ct{gap:7px!important;padding:12px 12px 11px!important}}@media(min-width:1024px){#jarss-biz .jz-cts{grid-template-columns:repeat(3,minmax(0,1fr));max-width:980px;margin-inline:auto}}@media(max-width:1023px){#jarss-biz .jz-cts .jz-ct:last-child:nth-child(odd){grid-column:1/-1}}#jarss-biz .jz-fs{display:flex;align-items:center;gap:10px;font-weight:800;font-size:14px;color:var(--deep);margin:10px 0 -2px;padding-bottom:8px;border-bottom:1px solid rgba(19,80,41,.14)}#jarss-biz .jz-fs:first-child{margin-top:0}#jarss-biz .jz-fs span{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:var(--deep);color:var(--lime);font-size:12.5px;font-weight:800}#jarss-biz .jz-cons label{display:flex;align-items:flex-start;gap:10px;font-weight:600;font-size:13px;line-height:1.7;color:var(--deep);cursor:pointer}#jarss-biz .jz-cons input[type=checkbox]{width:20px;height:20px;min-height:0;flex:0 0 20px;margin:3px 0 0;padding:0;accent-color:#135029}#jarss-biz .jz-cons a{color:var(--g);text-decoration:underline;text-underline-offset:3px}#jarss-biz .jz-cons.bad .jz-er{display:block}#jarss-biz .jz-tags2{display:flex;flex-wrap:wrap}@media (max-width:767px){#jarss-biz .jz-tags2{display:flex}#jarss-biz .jz-tags2 span{white-space:normal;padding:10px 14px}#jarss-biz .jz-row{grid-template-columns:1fr}}#jarss-biz .jz-lg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0}#jarss-biz .jz-lg div{display:grid;place-items:center;padding:16px 14px;min-height:92px;border-radius:18px;background:rgba(255,255,255,.72);transition:transform .25s ease,box-shadow .25s ease}#jarss-biz .jz-lg img{display:block;margin:0!important;width:auto;height:auto;max-width:84%;max-height:calc(var(--k,44)*1px);object-fit:contain;filter:saturate(.92);opacity:.95;transition:opacity .25s ease,filter .25s ease}#jarss-biz .jz-lg div:hover{transform:translateY(-3px)}#jarss-biz .jz-lg div:hover img{opacity:1;filter:none}@media(min-width:640px){#jarss-biz .jz-lg{grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}#jarss-biz .jz-lg div{min-height:104px}}@media(min-width:1100px){#jarss-biz .jz-lg{grid-template-columns:repeat(6,minmax(0,1fr));gap:14px}#jarss-biz .jz-lg div{min-height:116px;padding:18px 14px}}#jarss-biz #jz-form{display:grid;gap:14px}#jarss-biz .jz-fs{display:flex;align-items:center;gap:10px;margin:18px 0 4px;font-size:15px;font-weight:800;color:var(--deep);padding-bottom:10px;border-bottom:1px solid rgba(19,80,41,.12)}#jarss-biz .jz-fs span{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--deep);color:var(--lime);font-size:13px;font-weight:800;flex:0 0 auto}#jarss-biz .jz-fs:first-child{margin-top:0}#jarss-biz .jz-f legend{padding:0;margin-bottom:8px}#jarss-biz .jz-tags2 label span{padding:11px 16px;font-size:14px}#jarss-biz .jz-tags2 label:last-child span{color:var(--mut)}#jarss-biz #jz-form .jz-nt{margin-top:10px;padding:10px 14px;border-radius:12px;background:rgba(201,219,140,.28);color:var(--deep);font-size:13px;line-height:1.7}#jarss-biz .jz-cons label{display:flex;gap:10px;align-items:flex-start;font-weight:500;font-size:13px;line-height:1.7;color:var(--mut)}#jarss-biz .jz-cons input{margin-top:5px;width:18px;height:18px;accent-color:var(--deep);flex:0 0 auto}#jarss-biz #jz-send{width:100%;min-height:56px;font-size:16px;margin-top:6px;box-shadow:0 10px 24px rgba(19,80,41,.22)}#jarss-biz #jz-form input:focus-visible,#jarss-biz #jz-form select:focus-visible,#jarss-biz #jz-form textarea:focus-visible{outline:3px solid var(--gold);outline-offset:2px}@media (min-width:640px){#jarss-biz #jz-form{gap:16px}#jarss-biz .jz-row{gap:16px}}#jarss-biz .jz-lg{display:block;margin:0}#jarss-biz .jz-mq{position:relative;overflow:hidden;border-radius:24px;padding:18px 0;background:rgba(255,255,255,.55);border:1px solid rgba(19,80,41,.08);-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}#jarss-biz .jz-mqt{display:flex;width:max-content;animation:jzMq 38s linear infinite}#jarss-biz .jz-mq:hover .jz-mqt,#jarss-biz .jz-mq:focus-within .jz-mqt{animation-play-state:paused}#jarss-biz .jz-mqg{display:flex;align-items:center;gap:18px;padding-right:18px;flex:0 0 auto}#jarss-biz .jz-mqi{flex:0 0 auto;display:grid;place-items:center;width:200px;height:96px;padding:14px 18px;border-radius:18px;background:#fff;border:1px solid rgba(19,80,41,.08);box-shadow:0 6px 18px rgba(19,80,41,.06);transition:transform .25s ease,box-shadow .25s ease}#jarss-biz .jz-mqi:hover{transform:translateY(-3px);box-shadow:0 12px 26px rgba(19,80,41,.14)}#jarss-biz .jz-mqi img{display:block;margin:0!important;max-width:100%;max-height:calc(var(--k,44)*1px);width:auto;height:auto;object-fit:contain;filter:grayscale(.15) saturate(.9);opacity:.95}#jarss-biz .jz-mqi:hover img{filter:none;opacity:1}@keyframes jzMq{from{transform:translateX(0)}to{transform:translateX(-50%)}}@media(min-width:1100px){#jarss-biz .jz-mqi{width:230px;height:104px}}@media(max-width:639px){#jarss-biz .jz-mqi{width:160px;height:84px}#jarss-biz .jz-mqg{gap:12px;padding-right:12px}}@media (prefers-reduced-motion:reduce){#jarss-biz .jz-mqt{animation:none}#jarss-biz .jz-mq{overflow-x:auto}}#jarss-biz #jz-quote,#jarss-biz #jz-gsec{scroll-margin-top:96px}#jarss-biz .jz-lg div.jz-mq{display:block;padding:18px 0;min-height:0;place-items:initial}#jarss-biz .jz-lg div.jz-mqt{display:flex;width:max-content;padding:0;min-height:0;background:none;border-radius:0;place-items:initial}#jarss-biz .jz-lg div.jz-mqg{display:flex;align-items:center;padding:0 18px 0 0;min-height:0;background:none;border-radius:0;place-items:initial}#jarss-biz .jz-lg div.jz-mqt:hover,#jarss-biz .jz-lg div.jz-mqg:hover,#jarss-biz .jz-lg div.jz-mq:hover{transform:none}@media(max-width:639px){#jarss-biz .jz-lg div.jz-mqg{padding-right:12px}}@media (min-width:1024px){html #jarss-biz .jz-sec{padding-top:52px}html #jarss-biz .jz-pr{position:relative}html #jarss-biz .jz-pr::before{content:\"\";position:absolute;top:19px;inset-inline:12.5%;border-top:1.5px dashed rgba(180,154,112,.55);pointer-events:none}html #jarss-biz .jz-ps::before{position:relative;z-index:1}}main section:has(#jarss-biz){padding-bottom:28px!important}html #jarss-biz .jz-sec{padding-top:40px}html #jarss-biz #jz-quote{margin-top:40px!important}html #jarss-biz #jz-stats{margin-top:40px!important}html #jarss-biz .jz-sec:has(#jz-why-h){margin-top:40px!important}@media (min-width:1024px){html #jarss-biz .jz-sec{padding-top:46px}}@media (max-width:767px){main section:has(#jarss-biz){padding-bottom:20px!important}html #jarss-biz .jz-sec{padding-top:32px}html #jarss-biz #jz-quote{margin-top:30px!important}}body:has(#jarss-biz),body:has(#jarss-biz) main{background:#F3EEE3!important}html #jarss-biz{--pi:#0B1711;--pi2:#16291E;--pp:#F3EEE3;--pp2:#E9E2D3;--pt:#1C2A21;--pm:#4B5D50;--pg:#C8A96A;--pc:#E3CD98;--pb:#8C6A2F;--pl:rgba(140,106,47,.28);font-family:'IBM Plex Sans Arabic',sans-serif!important;color:var(--pt)!important;position:relative}html #jarss-biz:before{content:\"\";position:absolute;inset:0;pointer-events:none;opacity:.07;z-index:0;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='600' viewBox='0 0 900 600'%3E%3Cg fill='none' stroke='%238C6A2F' stroke-width='1'%3E%3Cpath d='M-50 90 C150 30 320 170 470 100 S760 40 950 120'/%3E%3Cpath d='M-50 150 C150 90 320 230 470 160 S760 100 950 180'/%3E%3Cpath d='M-50 210 C150 150 320 290 470 220 S760 160 950 240'/%3E%3Cpath d='M-50 270 C150 210 320 350 470 280 S760 220 950 300'/%3E%3Cpath d='M-50 330 C150 270 320 410 470 340 S760 280 950 360'/%3E%3Cpath d='M-50 390 C150 330 320 470 470 400 S760 340 950 420'/%3E%3Cpath d='M-50 450 C150 390 320 530 470 460 S760 400 950 480'/%3E%3Cpath d='M-50 510 C150 450 320 590 470 520 S760 460 950 540'/%3E%3Cellipse cx='690' cy='200' rx='80' ry='50'/%3E%3Cellipse cx='690' cy='200' rx='150' ry='95'/%3E%3C/g%3E%3C/svg%3E\") repeat}html #jarss-biz>*{position:relative;z-index:1}html #jarss-biz .jz-k{font-family:'IBM Plex Sans Arabic',sans-serif!important;font-size:13px!important;font-weight:500!important;letter-spacing:0!important;color:var(--pb)!important;background:none!important;border:0!important;padding:0!important;display:inline-flex!important;align-items:center;gap:12px}html #jarss-biz .jz-k:after{content:\"\";width:44px;height:1px;background:currentColor;opacity:.5}html #jarss-biz .jz-h2,html #jarss-biz .jz-t1{font-family:'Noto Naskh Arabic',serif!important;font-weight:700!important;color:var(--pt)!important;letter-spacing:0!important;line-height:1.35!important}html #jarss-biz .jz-h2 em,html #jarss-biz .jz-t1 em,html #jarss-biz .jz-h2 i{font-style:normal!important;color:var(--pb)!important;background:none!important;-webkit-text-fill-color:currentColor!important}html #jarss-biz h3{font-family:'Noto Naskh Arabic',serif!important;font-weight:700!important;color:var(--pt)!important}html #jarss-biz p,html #jarss-biz small,html #jarss-biz li{color:var(--pm)}html #jarss-biz .jz-hero{background-color:var(--pi)!important;border-radius:6px!important;box-shadow:none!important;outline:1px solid rgba(200,169,106,.3);outline-offset:-14px}html #jarss-biz .jz-hero:after{background:linear-gradient(90deg,rgba(11,23,17,.25),rgba(11,23,17,.88) 70%)!important}html #jarss-biz .jz-hero .jz-t1{color:var(--pp)!important}html #jarss-biz .jz-hero .jz-t1 em{color:var(--pc)!important}html #jarss-biz .jz-hero .jz-lead,html #jarss-biz .jz-hero .jz-note{color:rgba(243,238,227,.75)!important}html #jarss-biz .jz-hero .jz-eb{color:var(--pc)!important;border-color:rgba(200,169,106,.4)!important;background:rgba(255,255,255,.04)!important}html #jarss-biz .jz-hero .jz-sc{background:rgba(11,23,17,.72)!important;border:1px solid rgba(200,169,106,.35)!important;border-radius:6px!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}html #jarss-biz .jz-hero .jz-sc b{color:var(--pp)!important;font-family:'Noto Naskh Arabic',serif!important}html #jarss-biz .jz-hero .jz-sc small{color:rgba(243,238,227,.65)!important}html #jarss-biz .jz-arch{border-radius:6px!important;outline:1px solid rgba(200,169,106,.35);outline-offset:6px}html #jarss-biz .jz-btn{border-radius:999px!important;font-family:'IBM Plex Sans Arabic',sans-serif!important;font-weight:600!important;box-shadow:none!important;transition:background .25s,color .25s,border-color .25s!important}html #jarss-biz .jz-b1{background:var(--pc)!important;color:var(--pi)!important;border:1px solid var(--pc)!important}html #jarss-biz .jz-b1:hover{background:#F0DDB0!important}html #jarss-biz .jz-b2{background:transparent!important;color:var(--pp)!important;border:1px solid rgba(227,205,152,.55)!important}html #jarss-biz .jz-b2:hover{background:rgba(227,205,152,.12)!important}html #jarss-biz .jz-btn svg{color:inherit!important}html #jarss-biz .jz-card,html #jarss-biz .jz-glass,html #jarss-biz .jz-pt,html #jarss-biz .jz-ct,html #jarss-biz .jz-ps,html #jarss-biz .jz-pn{background:rgba(255,255,255,.42)!important;border:1px solid var(--pl)!important;border-radius:6px!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html #jarss-biz .jz-card:hover{background:rgba(255,255,255,.72)!important;border-color:rgba(140,106,47,.5)!important}html #jarss-biz>section.jz-sec{background:transparent!important;border-radius:0!important;box-shadow:none!important;border:0!important}html #jarss-biz .jz-ico{background:radial-gradient(circle at 50% 40%,#FBF8F1,#EDE5D3)!important;border:1px solid var(--pl)!important;border-radius:50%!important;color:var(--pt)!important;box-shadow:none!important}html #jarss-biz .jz-ico svg{color:var(--pt)!important;stroke:currentColor}html #jarss-biz .jz-pill,html #jarss-biz .jz-tag{background:transparent!important;border:1px solid var(--pl)!important;color:var(--pt)!important;border-radius:999px!important;box-shadow:none!important}html #jarss-biz>section.jz-sec:nth-of-type(2){background:var(--pi)!important;border-radius:6px!important;outline:1px solid rgba(200,169,106,.3);outline-offset:-12px}html #jarss-biz>section.jz-sec:nth-of-type(2) .jz-h2{color:var(--pp)!important}html #jarss-biz>section.jz-sec:nth-of-type(2) .jz-k{color:var(--pc)!important}html #jarss-biz>section.jz-sec:nth-of-type(2) .jz-pt{background:rgba(255,255,255,.03)!important;border-color:rgba(200,169,106,.25)!important}html #jarss-biz>section.jz-sec:nth-of-type(2) .jz-pt h3{color:var(--pp)!important}html #jarss-biz>section.jz-sec:nth-of-type(2) .jz-pt p{color:rgba(243,238,227,.68)!important}html #jarss-biz>section.jz-sec:nth-of-type(2) .jz-ico{background:rgba(227,205,152,.08)!important;border-color:rgba(200,169,106,.35)!important}html #jarss-biz>section.jz-sec:nth-of-type(2) .jz-ico svg{color:var(--pc)!important}html #jarss-biz .jz-st,html #jarss-biz .jz-sy{background:var(--pi)!important;border-radius:6px!important;border:0!important;box-shadow:none!important;outline:1px solid rgba(200,169,106,.3);outline-offset:-12px;color:var(--pp)!important}html #jarss-biz .jz-st *,html #jarss-biz .jz-sy *{border-color:rgba(200,169,106,.22)!important}html #jarss-biz .jz-syn,html #jarss-biz .jz-st b,html #jarss-biz .jz-sy b{font-family:'Cormorant Garamond',serif!important;font-weight:600!important;color:var(--pp)!important}html #jarss-biz .jz-st small,html #jarss-biz .jz-st span,html #jarss-biz .jz-sy small,html #jarss-biz .jz-sy span,html #jarss-biz .jz-syl,html #jarss-biz .jz-syk{color:rgba(243,238,227,.7)!important}html #jarss-biz .jz-syh,html #jarss-biz .jz-st h2,html #jarss-biz .jz-st h3{color:var(--pp)!important}html #jarss-biz .jz-pr::before{border-color:rgba(200,169,106,.55)!important}html #jarss-biz .jz-pr .jz-pn,html #jarss-biz .jz-pr b{font-family:'Cormorant Garamond',serif!important}html #jarss-biz details{background:transparent!important;border:0!important;border-bottom:1px solid var(--pl)!important;border-radius:0!important;box-shadow:none!important}html #jarss-biz details summary{font-family:'Noto Naskh Arabic',serif!important;font-weight:700!important;color:var(--pt)!important}html #jarss-biz .jz-gal img,html #jarss-biz .jz-gal figure{border-radius:4px!important}html #jarss-biz .jz-mq{border-block:1px solid var(--pl)!important;background:transparent!important}html #jarss-biz #jz-quote{background:rgba(255,255,255,.35)!important;border:1px solid var(--pl)!important;border-radius:6px!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html #jarss-biz #jz-quote .jz-fi{background:var(--pi)!important;color:var(--pp)!important;border-radius:4px!important;position:relative;overflow:hidden;outline:1px solid rgba(200,169,106,.3);outline-offset:-12px}html #jarss-biz #jz-quote .jz-fi:before{content:\"\";position:absolute;inset:0;opacity:.16;pointer-events:none;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Cg fill='none' stroke='%23C8A96A'%3E%3Ccircle cx='520' cy='520' r='90'/%3E%3Ccircle cx='520' cy='520' r='170'/%3E%3Ccircle cx='520' cy='520' r='250'/%3E%3Ccircle cx='520' cy='520' r='330'/%3E%3Ccircle cx='520' cy='520' r='410'/%3E%3C/g%3E%3C/svg%3E\") no-repeat right bottom/100% auto}html #jarss-biz #jz-quote .jz-fi>*{position:relative}html #jarss-biz #jz-quote .jz-fi .jz-k{color:var(--pc)!important}html #jarss-biz #jz-quote .jz-fi .jz-h2{color:var(--pp)!important}html #jarss-biz #jz-quote .jz-fi p{color:rgba(243,238,227,.72)!important}html #jarss-biz #jz-quote .jz-fi .jz-ct{display:flex!important;flex-direction:column;gap:0!important;background:transparent!important;border:0!important;border-top:1px solid rgba(200,169,106,.3)!important;border-radius:0!important;padding:0!important;margin-top:22px}html #jarss-biz #jz-quote .jz-fi .jz-ct a{display:flex!important;align-items:center;gap:12px;padding:14px 0!important;border:0!important;border-bottom:1px solid rgba(200,169,106,.2)!important;border-radius:0!important;background:transparent!important;color:var(--pp)!important;font-weight:500;text-decoration:none!important;box-shadow:none!important;width:100%!important;justify-content:flex-start!important}html #jarss-biz #jz-quote .jz-fi .jz-ct a svg{width:38px!important;height:38px!important;padding:9px;border-radius:50%;border:1px solid rgba(200,169,106,.45);color:var(--pc)!important;flex:none}html #jarss-biz #jz-quote .jz-fi .jz-ct a:hover{color:var(--pc)!important}html #jarss-biz #jz-quote .jz-fs,html #jarss-biz #jz-quote fieldset{background:transparent!important;border:0!important;border-top:1px solid var(--pl)!important;border-radius:0!important;box-shadow:none!important}html #jarss-biz #jz-quote legend,html #jarss-biz #jz-quote .jz-fl{font-family:'Noto Naskh Arabic',serif!important;font-weight:700!important;color:var(--pt)!important}html #jarss-biz #jz-quote input:not([type=checkbox]):not([type=radio]),html #jarss-biz #jz-quote select,html #jarss-biz #jz-quote textarea{background:rgba(255,255,255,.6)!important;border:1px solid var(--pl)!important;border-radius:4px!important;box-shadow:none!important;font-family:'IBM Plex Sans Arabic',sans-serif!important;color:var(--pt)!important}html #jarss-biz #jz-quote input:focus,html #jarss-biz #jz-quote select:focus,html #jarss-biz #jz-quote textarea:focus{border-color:var(--pb)!important;outline:0!important;box-shadow:0 0 0 3px rgba(200,169,106,.18)!important}html #jarss-biz #jz-quote .jz-tog,html #jarss-biz #jz-quote .jz-tags label,html #jarss-biz #jz-quote .jz-tags span{border-radius:999px!important;border-color:var(--pl)!important;box-shadow:none!important}html #jarss-biz #jz-quote .jz-pt,html #jarss-biz #jz-quote .jz-ps{background:transparent!important;border:0!important}html #jarss-biz #jz-quote button[type=submit],html #jarss-biz #jz-quote .jz-sub{background:var(--pi)!important;color:var(--pc)!important;border:1px solid rgba(200,169,106,.55)!important;border-radius:999px!important;box-shadow:none!important;font-weight:600!important}html #jarss-biz #jz-quote button[type=submit]:hover,html #jarss-biz #jz-quote .jz-sub:hover{background:#16291E!important}@media(max-width:767px){html #jarss-biz .jz-hero,html #jarss-biz>section.jz-sec:nth-of-type(2),html #jarss-biz .jz-st,html #jarss-biz #jz-quote .jz-fi{outline-offset:-8px}}html #jarss-biz .jz-syn b{background:none!important;-webkit-background-clip:border-box!important;background-clip:border-box!important;-webkit-text-fill-color:var(--pc)!important;color:var(--pc)!important;font-family:'Cormorant Garamond',serif!important}html #jarss-biz .jz-syn:before,html #jarss-biz .jz-syn:after{background:radial-gradient(circle,rgba(200,169,106,.16),transparent 70%)!important;box-shadow:none!important;border-color:rgba(200,169,106,.3)!important}html #jarss-biz .jz-syk{background:transparent!important;border:1px solid rgba(200,169,106,.45)!important;color:var(--pc)!important}html #jarss-biz .jz-si{background:rgba(227,205,152,.08)!important;border:1px solid rgba(200,169,106,.4)!important;box-shadow:none!important;color:var(--pc)!important}html #jarss-biz .jz-si svg{color:var(--pc)!important}html #jarss-biz .jz-syl b{color:var(--pp)!important;-webkit-text-fill-color:var(--pp)!important}html #jarss-biz .jz-pill svg{background:radial-gradient(circle at 50% 40%,#FBF8F1,#EDE5D3)!important;border:1px solid var(--pl)!important;border-radius:50%!important;color:var(--pt)!important;box-shadow:none!important}html #jarss-biz .jz-pj,html #jarss-biz .jz-pj img{border-radius:4px!important}html #jarss-biz .jz-mq,html #jarss-biz .jz-mqi{border-radius:4px!important;box-shadow:none!important}html #jarss-biz .jz-mqi{background:rgba(255,255,255,.5)!important;border:1px solid var(--pl)!important}@media(max-width:1023px){html #jarss-biz .jz-hero .jz-hc{background:rgba(11,23,17,.74)!important;border:1px solid rgba(200,169,106,.3)!important;border-radius:6px!important;box-shadow:none!important}}html.jb-on header.bg-secondary,html.jb-on :not(html):not(body):has(+ header.bg-secondary){display:none!important}html.jb-on body{padding-top:0!important}#jb-bar{position:fixed;top:0;left:0;right:0;z-index:60;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px max(18px,4vw);transition:background .4s,padding .4s,border-color .4s;border-bottom:1px solid transparent;font-family:'IBM Plex Sans Arabic',sans-serif}#jb-bar.sc{background:rgba(11,23,17,.82);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);padding-block:10px;border-bottom-color:rgba(200,169,106,.18)}#jb-bar .lg{display:block;width:84px;height:50px}#jb-bar .lg img{width:100%;height:100%;object-fit:contain;filter:brightness(0) invert(.94) sepia(.25)}#jb-bar .bx{display:flex;align-items:center;gap:8px}#jb-bar a.l2{display:inline-flex;align-items:center;min-height:38px;padding:0 14px;border-radius:999px;color:#F3EEE3;font-size:13px;text-decoration:none;border:1px solid transparent}#jb-bar a.l2:hover{border-color:rgba(200,169,106,.35)}#jb-bar a.cta{display:inline-flex;align-items:center;gap:8px;min-height:38px;padding:0 16px;border-radius:999px;border:1px solid rgba(200,169,106,.55);color:#E3CD98;font-size:13px;font-weight:500;text-decoration:none}#jb-bar a.cta:hover{background:rgba(200,169,106,.14)}#jb-bar a.cta svg{width:16px;height:16px}#jb-prog{position:fixed;top:0;right:0;height:2px;width:0;z-index:61;background:linear-gradient(90deg,#C8A96A,#E3CD98)}@media(max-width:599px){#jb-bar .lg{width:68px;height:40px}#jb-bar a.l2{display:none}#jb-bar a.cta{min-height:34px;padding:0 12px;font-size:12px}}html.jb-on #jarss-biz .jz-hero{width:100vw!important;max-width:none!important;margin-inline:calc(50% - 50vw)!important;margin-top:calc(-1 * var(--jb-off,0px))!important;min-height:100svh!important;min-height:100lvh!important;border-radius:0!important;outline:0!important;display:flex!important;flex-direction:column;justify-content:flex-end;padding:120px max(22px,6vw) 56px!important;background-size:cover!important;background-position:center!important}html.jb-on #jarss-biz .jz-hero:after{background:linear-gradient(180deg,rgba(11,23,17,.55) 0%,rgba(11,23,17,.2) 30%,rgba(11,23,17,.88) 72%,#0B1711 100%)!important;border-radius:0!important}html.jb-on #jarss-biz .jz-hero .jb-frame{position:absolute;inset:14px;border:1px solid rgba(200,169,106,.28);border-radius:4px;pointer-events:none;z-index:2}html.jb-on #jarss-biz .jz-hero .jz-side{display:none!important}html.jb-on #jarss-biz .jz-hero .jz-hc{background:none!important;border:0!important;padding:0!important;max-width:760px;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html.jb-on #jarss-biz .jz-hero .jz-t1{font-size:clamp(42px,8vw,96px)!important;line-height:1.15!important}html.jb-on #jarss-biz .jz-hero .jz-eb{background:none!important;border:0!important;padding:0!important;letter-spacing:.3em;font-size:12px!important;gap:14px}html.jb-on #jarss-biz .jz-hero .jz-eb:before{content:\"\";width:30px;height:1px;background:#C8A96A}html.jb-on #jarss-biz .jz-hero .jz-eb svg{display:none}html.jb-on #jarss-biz .jz-hero .jz-note{border-top:1px solid rgba(200,169,106,.3)!important;padding-top:18px!important;margin-top:28px!important}@media(min-width:1024px){html.jb-on #jarss-biz .jz-hero .jb-frame{inset:22px}}html.jb-on #jarss-biz #jz-gsec .jz-gal{display:flex!important;flex-wrap:nowrap!important;gap:14px!important;overflow-x:auto!important;scroll-snap-type:x mandatory;padding:0 2px 18px!important;scrollbar-width:none;columns:auto!important;grid-template-columns:none!important}html.jb-on #jarss-biz #jz-gsec .jz-gal::-webkit-scrollbar{display:none}html.jb-on #jarss-biz #jz-gsec .jz-pj{flex:0 0 78%!important;width:auto!important;height:auto!important;margin:0!important;scroll-snap-align:center;display:block!important;background:none!important;border:0!important;padding:0!important;aspect-ratio:auto!important;box-shadow:none!important;text-align:start}html.jb-on #jarss-biz #jz-gsec .jz-pj:before,html.jb-on #jarss-biz #jz-gsec .jz-pj:after{display:none!important}html.jb-on #jarss-biz #jz-gsec .jz-pj img{display:block!important;width:100%!important;aspect-ratio:4/5!important;height:auto!important;object-fit:cover!important;border-radius:2px!important;transition:transform 1.2s ease;position:static!important}html.jb-on #jarss-biz #jz-gsec .jz-pj .jb-cap{display:flex;justify-content:space-between;gap:12px;margin-top:12px;font-size:13.5px;color:#1C2A21}html.jb-on #jarss-biz #jz-gsec .jz-pj .jb-cap b{font-family:'Cormorant Garamond',serif;font-weight:600;color:#9A7A3E}html.jb-on #jarss-biz #jz-gsec .jb-hint{display:flex;align-items:center;gap:12px;margin-top:6px;font-size:12px;color:#8C6A2F}html.jb-on #jarss-biz #jz-gsec .jb-hint:after{content:\"\";flex:1;height:1px;background:rgba(140,106,47,.28)}@media(min-width:760px){html.jb-on #jarss-biz #jz-gsec .jz-pj{flex-basis:30%!important}}@media(min-width:1100px){html.jb-on #jarss-biz #jz-gsec .jz-pj{flex-basis:calc((100% - 42px)/4)!important}}html.jb-on #jarss-biz #jz-gsec .jz-pj{border-radius:2px!important;overflow:visible!important;outline:0!important}html.jb-on #jarss-biz #jz-gsec .jz-pj .jb-cap,html.jb-on #jarss-biz #jz-gsec .jz-pj .jb-cap *{position:static!important;inset:auto!important;transform:none!important;opacity:1!important;background:none!important;width:auto!important;height:auto!important}html.jb-on #jarss-biz #jz-gsec .jz-pj .jb-cap{align-items:baseline}html.jb-on #jarss-biz #jz-csec{display:none!important}html.jb-on,html.jb-on body{overflow-x:clip!important}html.jb-on .jb-hide{display:none!important}html.jb-on main,html.jb-on .jb-flat{padding:0!important;margin:0!important;max-width:none!important;width:100%!important;overflow:visible!important;transform:none!important;border:0!important;box-shadow:none!important;background:transparent!important}html.jb-on #jarss-biz{overflow:visible!important;padding-top:0!important;margin-top:0!important}html.jb-on #jarss-biz .jz-hero{margin-top:0!important;min-height:100vh!important;min-height:100svh!important;width:100vw!important;margin-inline:calc(50% - 50vw)!important}@supports(min-height:100lvh){html.jb-on #jarss-biz .jz-hero{min-height:100lvh!important}}";
var JS="(function(){\n\"use strict\";\n/* ============ إعدادات قابلة للتعديل ============ */\nvar CONFIG={\n  PHONE:\"966555680472\",\n  EMAIL:\"info@jarss.sa\",\n  WA_MSG:\"السلام عليكم، أرغب بالاستفسار عن خدمات الشركات والمشاريع لديكم.\",\n  WA_TREES:\"السلام عليكم، أرغب بعرض سعر لأشجار كبيرة ومثمرة لمشروعي.\",\n  FORM_ENDPOINT:\"https://script.google.com/macros/s/AKfycbyhAkv3J2J5y52ocJUT1OUxr9fqzUBqhNqy3wHOfEGuK4MnR776RDotLqqFumBXWbTz/exec\",PRIVACY_URL:\"/pages/privacy-policy\",   /* رابط استقبال النموذج (Formspree أو Google Apps Script). فارغ = الإرسال عبر واتساب فقط */\n  DEMO:false,          /* true للمعاينة فقط: يعرض أرقاماً وصوراً تجريبية. اتركه false عند النشر */\n  IMAGES:{\n    hero:\"https://media.zid.store/a29fce74-bdef-4bca-8da6-1f15d7cca6a1/095b31af-d540-4162-ac13-621a48f323b8.webp\",\n    land:\"https://media.zid.store/a29fce74-bdef-4bca-8da6-1f15d7cca6a1/a2eeb217-3856-439e-8db5-e22b1765f932.webp\",\n    wide:\"https://media.zid.store/a29fce74-bdef-4bca-8da6-1f15d7cca6a1/6e0dc487-52c9-42f0-9f18-64b92d8857d0.jpg\"\n  },\n  /* أرقام حقيقية فقط: [{n:120,suffix:\"+\",label:\"مشروع منفذ\"}] */\n  STATS:[{n:14,suffix:\"+\",label:\"مشروعاً أنجزناه بعناية\",icon:\"target\"},{n:8,suffix:\"\",label:\"حدائق منازل خاصة\",icon:\"home\"},{n:4,suffix:\"\",label:\"مقاهٍ وكوفيهات\",icon:\"coffee\"},{n:2,suffix:\"\",label:\"حدائق قصور\",icon:\"landmark\"}],\n  /* مشاريعكم الحقيقية: [{img:\"رابط\",title:\"اسم المشروع\",type:\"فلل\",city:\"الرياض\"}] */\n  PROJECTS:[],\n  /* [{before:\"رابط\",after:\"رابط\",title:\"اسم\"}] */\n  BEFORE_AFTER:[],\n  /* [{src:\"رابط الشعار\",name:\"اسم العميل\"}] — بإذن العميل فقط */\n  CERTS:[\n    {icon:\"shield\",title:\"توثيق التجارة الإلكترونية\",issuer:\"المركز السعودي للأعمال\",rows:[[\"رقم التوثيق\",\"0000332760\"],[\"سارٍ حتى\",\"01/10/2027\"]],ok:\"موثّق\"},\n    {icon:\"clip2\",title:\"وثيقة عمل حر\",issuer:\"وزارة الموارد البشرية والتنمية الاجتماعية\",rows:[[\"رقم الوثيقة\",\"FL-759144317\"],[\"سارية حتى\",\"01/10/2027\"]]},\n        {icon:\"globe\",title:\"نطاق سعودي مسجّل\",issuer:\"المركز السعودي لمعلومات الشبكة (SaudiNIC)\",rows:[[\"النطاق\",\"jarss.sa\"],[\"مسجّل حتى\",\"06/10/2027\"]]}\n  ],\n  CLIENT_LOGOS:((window.__JZ&&window.__JZ.LOGOS)||[]),\n  /* [{text:\"...\",name:\"...\",role:\"...\"}] — آراء حقيقية فقط */\n  TESTIMONIALS:[]\n};\nvar DEMO_DATA={\n  STATS:[{n:50,suffix:\"+\",label:\"رقم تجريبي\"},{n:30,suffix:\"+\",label:\"رقم تجريبي\"},{n:5,suffix:\"\",label:\"رقم تجريبي\"},{n:10000,suffix:\"+\",label:\"رقم تجريبي\"}],\n  PROJECTS:[\n    {img:CONFIG.IMAGES.hero,title:\"مثال: حديقة فيلا\",type:\"فلل\",city:\"\",demo:1},\n    {img:CONFIG.IMAGES.land,title:\"مثال: واجهة شركة\",type:\"شركات\",city:\"\",demo:1},\n    {img:CONFIG.IMAGES.wide,title:\"مثال: استراحة\",type:\"فلل\",city:\"\",demo:1}\n  ]\n};\n/* ================================================ */\nvar root=document.getElementById(\"jarss-biz\"); if(!root) return;\ndocument.documentElement.classList.add(\"jz-js\");\nvar $=function(s,c){return (c||root).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||root).querySelectorAll(s))};\nfunction esc(s){var d=document.createElement(\"div\");d.textContent=String(s==null?\"\":s);return d.innerHTML}\nfunction safeUrl(u){u=String(u||\"\");return /^(https:\\/\\/|data:image\\/(webp|png);base64,[A-Za-z0-9+\\/=]+$)/i.test(u)?u:\"\"}\nfunction ico(n){return '<svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-'+n+'\"/></svg>'}\nfunction wa(msg){return \"https://wa.me/\"+CONFIG.PHONE+\"?text=\"+encodeURIComponent(msg)}\n\n/* إخفاء عنوان الصفحة المكرر من الثيم */\nArray.prototype.forEach.call(document.querySelectorAll(\"h1,h2\"),function(h){if(!root.contains(h)&&h.textContent.trim()===\"خدمات الشركات والمشاريع\")h.style.display=\"none\"});\n/* روابط وصور */\n$$(\"[data-wa]\").forEach(function(a){a.href=wa(a.getAttribute(\"data-wa\")===\"trees\"?CONFIG.WA_TREES:CONFIG.WA_MSG)});\nvar mail=$(\"[data-mail]\"); if(mail){mail.href=\"mailto:\"+CONFIG.EMAIL;$(\"[data-mailtxt]\",mail).textContent=CONFIG.EMAIL}\nvar hero=$(\"#jz-hero\"); hero.style.backgroundImage='url(\"'+CONFIG.IMAGES.hero+'\")';\n$$(\"img[data-img]\").forEach(function(i){i.src=CONFIG.IMAGES[i.getAttribute(\"data-img\")]||\"\"});\n$$(\"[data-bg]\").forEach(function(d){d.style.backgroundImage='url(\"'+(CONFIG.IMAGES[d.getAttribute(\"data-bg\")]||\"\")+'\")'});\n$$('[data-jz=\"scroll\"]').forEach(function(a){a.addEventListener(\"click\",function(e){e.preventDefault();var t=$(\"#jz-quote\");t.scrollIntoView({behavior:\"smooth\",block:\"start\"});var f=$(\"#jz-n\");setTimeout(function(){try{f.focus({preventScroll:true})}catch(x){}},500)})});\n\n/* الظهور */\nif(\"IntersectionObserver\" in window){\n  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add(\"in\");io.unobserve(e.target)}})},{rootMargin:\"0px 0px -8% 0px\",threshold:.08});\n  $$(\".jz-rv\").forEach(function(el){io.observe(el)});\n}else{$$(\".jz-rv\").forEach(function(el){el.classList.add(\"in\")})}\n\n/* الخدمات */\n$$(\".jz-tog\").forEach(function(b){b.addEventListener(\"click\",function(){var c=b.closest(\".jz-card\"),o=!c.classList.contains(\"open\");c.classList.toggle(\"open\",o);b.setAttribute(\"aria-expanded\",o)})});\n\n/* البيانات */\nvar stats=CONFIG.STATS.length?CONFIG.STATS:(CONFIG.DEMO?DEMO_DATA.STATS:[]);\nvar pageProjects=((window.__JZ&&window.__JZ.PAGE_IMGS)||[]).map(function(x){\n  var alt=String(x.alt||\"\").trim(),type=\"\",title=\"\";\n  if(!alt||/\\.(jpe?g|png|webp|gif)$/i.test(alt)||/^(img|image|photo|screenshot)[ _-]?\\d*/i.test(alt)||/^[0-9a-f-]{16,}$/i.test(alt))alt=\"\";\n  if(alt.indexOf(\"|\")>-1){type=alt.split(\"|\")[0].trim();title=alt.split(\"|\").slice(1).join(\"|\").trim()}else title=alt;\n  return {img:x.src,title:title,type:type,city:\"\"};\n}).filter(function(p){return safeUrl(p.img)});\nvar projects=CONFIG.PROJECTS.length?CONFIG.PROJECTS:(pageProjects.length?pageProjects:(CONFIG.DEMO?DEMO_DATA.PROJECTS:[]));\nvar isDemoStats=!CONFIG.STATS.length&&CONFIG.DEMO;\n\nif(stats.length){\n  var sb=$(\"#jz-stats\");sb.hidden=false;\n  var tot=stats[0],rest=stats.slice(1);\n  sb.innerHTML='<div class=\"jz-sy\"><div class=\"jz-syh\"><span class=\"jz-syk\">حصيلة أعمالنا</span><div class=\"jz-syn\"><b data-n=\"'+(+tot.n||0)+'\" data-s=\"'+esc(tot.suffix||\"\")+'\">0</b></div><span class=\"jz-sys\">'+esc(tot.label)+'</span>'+(isDemoStats?'<em class=\"jz-demo\" style=\"font-style:normal\">تجريبي</em>':'')+'</div><ul class=\"jz-syl\">'+rest.map(function(r){return '<li><i class=\"jz-si\">'+(r.icon?'<svg class=\"jz-i\" aria-hidden=\"true\"><use href=\"#jzi-'+esc(r.icon)+'\"/></svg>':'')+'</i><b data-n=\"'+(+r.n||0)+'\" data-s=\"'+esc(r.suffix||\"\")+'\">0</b><span>'+esc(r.label)+'</span></li>'}).join(\"\")+'</ul></div>';\n  var run=function(){$$(\"[data-n]\",sb).forEach(function(el){var t=+el.getAttribute(\"data-n\"),s=el.getAttribute(\"data-s\"),t0=null;function f(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1400,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3))).toLocaleString(\"en\")+s;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)})};\n  if(\"IntersectionObserver\" in window){var so=new IntersectionObserver(function(es){if(es[0].isIntersecting){run();so.disconnect()}},{threshold:.3});so.observe(sb)}else run();\n}\n\nvar gEl=$(\"#jz-gal\"),gTick=0;\nfunction layoutGal(){\n  var n=gEl.querySelectorAll(\".jz-pj\").length,c;\n  if(n<=4)c=Math.max(n,1);else if(n<=6)c=3;else if(n<=8)c=4;else if(n===9)c=3;else c=4;\n  if(window.innerWidth<1024&&n>3)c=n===4||n>6?(n===4?2:4):3;\n  gEl.style.setProperty(\"--c\",c);\n}\nfunction sched(){if(gTick)return;gTick=requestAnimationFrame(function(){gTick=0;layoutGal()})}\nwindow.addEventListener(\"resize\",sched);\nvar shown=[],cur=0,modal=$(\"#jz-modal\",document),mimg=modal?modal.querySelector(\"img\"):null,mcap=modal?modal.querySelector(\"figcaption\"):null,lastFocus=null;\nif(projects.length){\n  $(\"#jz-gsec\").hidden=false;\n  if(!CONFIG.PROJECTS.length&&!pageProjects.length)$(\"#jz-gnote\").textContent=\"صور توضيحية للمعاينة فقط وليست من مشاريع منفذة.\";\n  $(\"#jz-gal\").className=\"jz-gal n\"+Math.min(projects.length,4);\n  var types=[\"الكل\"];projects.forEach(function(p){if(p.type&&types.indexOf(p.type)<0)types.push(p.type)});\n  var fl=$(\"#jz-filters\");\n  fl.hidden=types.length<2;\n  fl.innerHTML=types.map(function(t,i){return '<button class=\"jz-fl\" type=\"button\" aria-pressed=\"'+(i===0)+'\" data-t=\"'+esc(t)+'\">'+esc(t)+'</button>'}).join(\"\");\n  var draw=function(t){\n    shown=projects.filter(function(p){return t===\"الكل\"||p.type===t});\n    $(\"#jz-gal\").innerHTML=shown.map(function(p,i){var u=safeUrl(p.img);return '<button class=\"jz-pj jz-rv in\" type=\"button\" data-i=\"'+i+'\">'+(u?'<img src=\"'+esc(u)+'\" alt=\"'+esc(p.title)+'\" loading=\"eager\" decoding=\"async\">':'')+(p.demo?'<em class=\"jz-tag\" style=\"font-style:normal\">صورة توضيحية</em>':'')+((p.title||p.city)?'<span>'+esc(p.title)+(p.title&&p.city?\" · \":\"\")+esc(p.city)+'</span>':'')+'</button>'}).join(\"\");\n    var gE=$(\"#jz-gal\");\n    [].forEach.call(gE.querySelectorAll(\".jz-pj img\"),function(im){var b=im.parentNode;b.style.setProperty(\"--bg\",\"url(\\\"\"+im.getAttribute(\"src\")+\"\\\")\");var ap=function(){if(im.naturalWidth&&im.naturalHeight){var r=(im.naturalWidth/im.naturalHeight).toFixed(4);b.setAttribute(\"data-r\",r);b.style.setProperty(\"--r\",r);sched()}};if(im.complete)ap();else im.addEventListener(\"load\",ap)});\n    sched();\n  };\n  draw(\"الكل\");\n  fl.addEventListener(\"click\",function(e){var b=e.target.closest(\".jz-fl\");if(!b)return;$$(\".jz-fl\",fl).forEach(function(x){x.setAttribute(\"aria-pressed\",x===b)});draw(b.getAttribute(\"data-t\"))});\n  $(\"#jz-gal\").addEventListener(\"click\",function(e){var b=e.target.closest(\".jz-pj\");if(!b)return;lastFocus=b;open(+b.getAttribute(\"data-i\"))});\n}\nfunction open(i){cur=(i+shown.length)%shown.length;var p=shown[cur];mimg.src=safeUrl(p.img);mimg.alt=p.title||\"\";mcap.textContent=(p.title||\"\")+(p.demo?\" — صورة توضيحية\":\"\");modal.hidden=false;document.documentElement.style.overflow=\"hidden\";modal.querySelector(\".jz-mx\").focus()}\nfunction close(){modal.hidden=true;document.documentElement.style.overflow=\"\";if(lastFocus)try{lastFocus.focus()}catch(x){}}\nif(modal){\n  modal.addEventListener(\"click\",function(e){if(e.target===modal||e.target.closest(\".jz-mx\"))close();else if(e.target.closest(\".jz-mp\"))open(cur-1);else if(e.target.closest(\".jz-mn\"))open(cur+1)});\n  document.addEventListener(\"keydown\",function(e){if(modal.hidden)return;if(e.key===\"Escape\")close();else if(e.key===\"ArrowLeft\")open(cur+1);else if(e.key===\"ArrowRight\")open(cur-1);else if(e.key===\"Tab\"){var f=modal.querySelectorAll(\"button\");var a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}});\n}\n\nif(CONFIG.BEFORE_AFTER.length){\n  $(\"#jz-bsec\").hidden=false;\n  $(\"#jz-ba-wrap\").innerHTML=CONFIG.BEFORE_AFTER.map(function(b){return '<div><div class=\"jz-ba\"><img src=\"'+esc(safeUrl(b.after))+'\" alt=\"بعد\" loading=\"lazy\"><img class=\"b\" src=\"'+esc(safeUrl(b.before))+'\" alt=\"قبل\" loading=\"lazy\"><i></i><em class=\"l1\">قبل</em><em class=\"l2\">بعد</em><input type=\"range\" min=\"0\" max=\"100\" value=\"50\" aria-label=\"مقارنة قبل وبعد\"></div><p class=\"jz-sub\">'+esc(b.title)+'</p></div>'}).join(\"\");\n  $$(\".jz-ba input\").forEach(function(r){r.addEventListener(\"input\",function(){r.parentNode.style.setProperty(\"--cut\",r.value+\"%\")})});\n}\nif(CONFIG.CERTS&&CONFIG.CERTS.length){\n  $(\"#jz-csec\").hidden=false;\n  $(\"#jz-cts\").innerHTML=CONFIG.CERTS.map(function(c,i){return '<article class=\"jz-ct jz-glass jz-rv in\" style=\"--d:'+(i*.06)+'s\"><div class=\"jz-cth\"><span class=\"jz-ico\">'+ico(c.icon)+'</span><div><h3>'+esc(c.title)+'</h3><span class=\"jz-cti\">'+esc(c.issuer)+'</span></div></div>'+(c.ok?'<span class=\"jz-cok\">'+ico(\"check\")+esc(c.ok)+'</span>':'')+'<dl class=\"jz-ctl\">'+c.rows.map(function(r){return '<div><dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd></div>'}).join(\"\")+'</dl></article>'}).join(\"\");\n}\nif(CONFIG.CLIENT_LOGOS.length||CONFIG.TESTIMONIALS.length){\n  $(\"#jz-tsec\").hidden=false;\n  var mqItem=function(l,hid){return '<div class=\"jz-mqi\"'+(hid?' aria-hidden=\"true\"':'')+'><img src=\"'+esc(safeUrl(l.src))+'\" alt=\"'+(hid?'':esc(l.name))+'\"'+(l.w?' width=\"'+l.w+'\" height=\"'+l.h+'\"':'')+(l.k?' style=\"--k:'+l.k+'\"':'')+' loading=\"lazy\" decoding=\"async\"></div>'};\n  var mqRow=CONFIG.CLIENT_LOGOS.map(function(l){return mqItem(l,false)}).join(\"\");\n  var mqDup=CONFIG.CLIENT_LOGOS.map(function(l){return mqItem(l,true)}).join(\"\");\n  $(\"#jz-logos\").innerHTML='<div class=\"jz-mq\" dir=\"ltr\" tabindex=\"0\" aria-label=\"شركاؤنا\"><div class=\"jz-mqt\"><div class=\"jz-mqg\">'+mqRow+'</div><div class=\"jz-mqg\" aria-hidden=\"true\">'+mqDup+'</div></div></div>';\n  $(\"#jz-tm\").innerHTML=CONFIG.TESTIMONIALS.map(function(t){return '<figure class=\"jz-glass\">'+ico(\"quote\")+'<blockquote>'+esc(t.text)+'</blockquote><figcaption>'+esc(t.name)+(t.role?\" — \"+esc(t.role):\"\")+'</figcaption></figure>'}).join(\"\");\n}\n\n/* النموذج */\nvar pv=$(\"#jz-pv\");if(pv){if(CONFIG.PRIVACY_URL)pv.href=CONFIG.PRIVACY_URL;else pv.removeAttribute(\"target\")}\nvar form=$(\"#jz-form\"),sendTxt=$(\"#jz-sendtxt\"),ok=$(\"#jz-ok\"),nt=$(\"#jz-nt\"),endpoint=CONFIG.FORM_ENDPOINT,shownAt=Date.now();\nif(endpoint){nt.textContent=\"نرد على طلبك خلال 3 أيام، وسيصلك بريد تأكيد برقم الطلب.\"}\nelse{nt.textContent=\"سيفتح الإرسال محادثة واتساب جاهزة بتفاصيل طلبك، ثم تضغط إرسال هناك.\";sendTxt.textContent=\"أرسل الطلب عبر واتساب\"}\nfunction setBad(el,b){var f=el.closest(\".jz-f\");if(f)f.classList.toggle(\"bad\",b);el.setAttribute(\"aria-invalid\",b)}\nfunction digits(s){return String(s).replace(/[٠-٩]/g,function(d){return \"٠١٢٣٤٥٦٧٨٩\".indexOf(d)}).replace(/[\\s\\-()]/g,\"\")}\nfunction val(n){var el=form.elements[n];return el&&el.value?String(el.value).trim():\"\"}\nfunction validate(){\n  var n=form.name,p=form.phone,e=form.email,t=form.type,c=form.city,k=form.link,cs=form.consent;\n  var bad=[];\n  function chk(el,b){setBad(el,b);if(b)bad.push(el)}\n  chk(n,!n.value.trim());\n  chk(p,!/^(05\\d{8}|5\\d{8}|\\+?9665\\d{8})$/.test(digits(p.value)));\n  chk(e,!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(e.value.trim()));\n  chk(t,!t.value);\n  chk(c,!c.value.trim());\n  chk(k,!!k.value.trim()&&!/^https?:\\/\\/\\S+\\.\\S+/i.test(k.value.trim()));\n  chk(cs,!cs.checked);\n  if(bad.length){bad[0].focus();try{bad[0].scrollIntoView({block:\"center\",behavior:\"smooth\"})}catch(_){}return false}\n  return true;\n}\nfunction summary(svc){\n  var rows=[[\"الاسم\",val(\"name\")],[\"الجهة\",val(\"company\")],[\"الجوال\",digits(form.phone.value)],[\"البريد\",val(\"email\")],[\"وسيلة التواصل\",val(\"contact_method\")],[\"أفضل وقت\",val(\"contact_time\")],[\"نوع المشروع\",val(\"type\")],[\"حالة الموقع\",val(\"site_status\")],[\"المدينة\",val(\"city\")],[\"الحي\",val(\"district\")],[\"المساحة\",val(\"area\")],[\"الخدمات\",svc],[\"موعد البدء\",val(\"start\")],[\"الميزانية\",val(\"budget\")],[\"معاينة الموقع\",(form.querySelector('input[name=\"visit\"]:checked')||{}).value||\"\"],[\"الوصف\",val(\"message\")],[\"رابط الملفات\",val(\"link\")]];\n  return \"طلب عرض سعر — خدمات الشركات والمشاريع\\n\"+rows.filter(function(r){return r[1]}).map(function(r){return r[0]+\": \"+r[1]}).join(\"\\n\");\n}\nform.addEventListener(\"input\",function(e){var f=e.target.closest(\".jz-f\");if(f&&f.classList.contains(\"bad\"))f.classList.remove(\"bad\")});\nform.addEventListener(\"change\",function(e){var f=e.target.closest(\".jz-f\");if(f&&f.classList.contains(\"bad\"))f.classList.remove(\"bad\")});\nfunction waLink(parent,msg){var a=document.createElement(\"a\");a.href=wa(msg);a.target=\"_blank\";a.rel=\"noopener noreferrer\";a.textContent=\" فتح واتساب\";parent.appendChild(a)}\nform.addEventListener(\"submit\",function(e){\n  e.preventDefault();ok.classList.remove(\"show\");\n  if(form.website.value)return;\n  if(!validate())return;\n  var svc=$$('input[name=\"svc\"]:checked',form).map(function(x){return x.value}).join(\"، \");\n  var msg=summary(svc);\n  if(!endpoint){\n    var w=window.open(wa(msg),\"_blank\",\"noopener\");\n    ok.textContent=w?\"فتحنا لك واتساب برسالة جاهزة. اضغط إرسال هناك لإكمال الطلب.\":\"اضغط الرابط التالي لإكمال الطلب عبر واتساب.\";\n    if(!w)waLink(ok,msg);\n    ok.classList.add(\"show\");return;\n  }\n  var body=new URLSearchParams();\n  Array.prototype.forEach.call(form.elements,function(el){\n    if(!el.name||el.name===\"svc\"||el.name===\"visit\"||el.type===\"submit\"||el.type===\"checkbox\"&&el.name===\"consent\")return;\n    body.append(el.name,el.value);\n  });\n  body.append(\"services\",svc);\n  body.append(\"visit\",(form.querySelector('input[name=\"visit\"]:checked')||{}).value||\"\");\n  body.append(\"consent\",\"نعم\");\n  body.append(\"elapsed\",String(Date.now()-shownAt));\n  body.append(\"page\",location.href.split(\"#\")[0]);\n  var btn=$(\"#jz-send\");btn.disabled=true;sendTxt.textContent=\"جارٍ الإرسال...\";\n  fetch(endpoint,{method:\"POST\",body:body}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){\n    if(!j||!j.ok)throw 0;\n    ok.textContent=\"وصلنا طلبك رقم \"+j.id+\". سنتواصل معك خلال 3 أيام، وأرسلنا لك بريد تأكيد.\";\n    ok.classList.add(\"show\");form.reset();form.city.value=\"الرياض\";shownAt=Date.now();\n  }).catch(function(){\n    ok.textContent=\"تعذر إرسال الطلب. تواصل معنا عبر واتساب:\";waLink(ok,msg);ok.classList.add(\"show\");\n  }).then(function(){btn.disabled=false;sendTxt.textContent=\"أرسل الطلب\"});\n});\ntry{var jzH=location.hash;if(jzH===\"#jz-quote\"||jzH===\"#jz-gsec\"){setTimeout(function(){var t=document.querySelector(jzH);if(t)t.scrollIntoView({behavior:\"smooth\",block:\"start\"})},450)}}catch(_){}\n})();";
var done=false;
function mount(){
  if(done)return true;
  if(!Z.HTML)return false;
  var m=null,tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),nd;
  while((nd=tw.nextNode())){
    if(nd.nodeValue.trim()==="JARSS_BIZ_MOUNT"){m=nd.parentNode;if(m.tagName==="SCRIPT"||m.tagName==="STYLE"||m.tagName==="TEXTAREA"){m=null;continue}break}
  }
  if(!m)return false;
  done=true;document.documentElement.classList.add("jz-biz");
  try{
    var cont=m.parentNode&&m.parentNode.parentNode||document.body,pi=[];
    Array.prototype.forEach.call(cont.querySelectorAll("img"),function(im){
      if(im.closest("header,footer,nav,#jz-mount"))return;
      var u=im.currentSrc||im.src||"";
      if(/^https:\/\//i.test(u)&&/zid\.store|zid\.sa/i.test(u)){var key=u.split("?")[0].split("/").pop();if(pi.some(function(q){return q.k===key})){var h0=im.closest("p,figure,a")||im;h0.style.display="none";return}pi.push({k:key,src:u.replace(/^https:\/\/img\.zid\.store\/img\/[^/]*\//,""),alt:im.getAttribute("alt")||""});var h=im.closest("p,figure,a")||im;h.style.display="none"}
    });
    Z.PAGE_IMGS=pi;window.__JZ=Z;
  }catch(e){}
  var st=document.createElement("style");st.id="jz-style";st.textContent=CSS;document.head.appendChild(st);
  var w=document.createElement("div");w.id="jz-mount";w.innerHTML=Z.HTML;
  m.parentNode.insertBefore(w,m);m.style.display="none";
  var sc=document.createElement("script");sc.textContent=JS;document.body.appendChild(sc);
  return true;
}
function go(){
  if(mount())return;
  var n=0,t=setInterval(function(){if(mount()||++n>40)clearInterval(t)},250);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",go);else go();
})();
/* ===== الجزء 4 من 4: الواجهة الرئيسية الفاخرة لحدائق جارسس ===== */
(function () {
"use strict";
try {
  var CSS = ".jh{--d:#0D3820;--p:#135029;--s2:#52745A;--tx:#202722;--mu:#5F685E;--gd:#B49A70;--gdt:#8A6C40;--lm:#D7F171;--ln:rgba(19,80,41,.10);font-family:inherit;color:var(--tx);direction:rtl;text-align:right;line-height:1.7;-webkit-font-smoothing:antialiased}.jh[dir=ltr]{direction:ltr;text-align:left}.jh *,.jh *::before,.jh *::after{box-sizing:border-box}.jh a{text-decoration:none!important;color:inherit}.jh img{display:block;max-width:none;margin:0!important;border:0}.jh h2,.jh h3,.jh p{margin:0;padding:0;font-family:inherit}.jh svg{flex:0 0 auto}.jh-sec{position:relative;padding:72px 0}.jh-in{width:100%;max-width:1240px;margin:0 auto;padding:0 24px}.jh-hd{display:flex;flex-direction:column;gap:12px;margin-bottom:36px;max-width:640px}.jh-hd.jh-c{align-items:center;text-align:center;margin-inline:auto}.jh-row{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:32px}.jh-row .jh-hd{margin-bottom:0}.jh-eb{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:700;color:var(--gdt)}.jh-eb::before{content:\"\";width:26px;height:1px;background:currentColor;opacity:.7}.jh-hd.jh-c .jh-eb::after{content:\"\";width:26px;height:1px;background:currentColor;opacity:.7}.jh[dir=ltr] .jh-eb{letter-spacing:.14em;text-transform:uppercase;font-size:11.5px}.jh-h2{text-wrap:balance;font-size:clamp(27px,1.6vw + 18px,44px);font-weight:800;line-height:1.28;color:var(--d);letter-spacing:-.005em}.jh-h2 em{font-style:normal;color:var(--p);background:linear-gradient(transparent 62%,rgba(215,241,113,.75) 62%,rgba(215,241,113,.75) 90%,transparent 90%);padding:0 2px}.jh-sub{font-size:15.5px;line-height:1.95;color:var(--mu);max-width:560px}.jh-lk{display:inline-flex;align-items:center;gap:10px;font-size:14.5px;font-weight:800;color:var(--p);white-space:nowrap}.jh-lk .jh-ar{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;border:1px solid rgba(19,80,41,.22);transition:background .35s ease,color .35s ease,transform .35s ease}.jh-lk:hover .jh-ar{background:var(--p);color:#fff;transform:translateX(-3px)}.jh[dir=ltr] .jh-lk:hover .jh-ar{transform:translateX(3px)}.jh-ar svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.jh[dir=ltr] .jh-ar svg{transform:scaleX(-1)}.jh-aud{padding-top:80px}.jh-aud-row{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}.jh-card{position:relative;display:flex;flex-direction:column;gap:8px;padding:12px 12px 22px;border-radius:30px 30px 24px 24px;background:rgba(255,255,255,.58);-webkit-backdrop-filter:blur(14px) saturate(1.25);backdrop-filter:blur(14px) saturate(1.25);border:1px solid rgba(255,255,255,.85);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 22px 50px -18px rgba(13,56,32,.22);transition:transform .6s cubic-bezier(.2,.7,.2,1),box-shadow .6s ease}.jh-card:hover{transform:translateY(-6px);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 32px 64px -20px rgba(13,56,32,.30)}.jh-arch{position:relative;display:block;aspect-ratio:4/4.6;overflow:hidden;border-radius:999px 999px 18px 18px;background:#DDE8D3;margin-bottom:12px}.jh-arch img{width:100%;height:100%;object-fit:cover;transform:scale(1.02);transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}.jh-card:hover .jh-arch img{transform:scale(1.08)}.jh-arch::after{content:\"\";position:absolute;inset:9px;border-radius:999px 999px 12px 12px;border:1px solid rgba(255,255,255,.6);pointer-events:none}.jh-arch::before{content:\"\";position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,transparent 55%,rgba(13,56,32,.28));pointer-events:none}.jh-no{position:absolute;z-index:2;bottom:18px;inset-inline-start:20px;font-size:12px;font-weight:800;color:#fff;letter-spacing:.12em;opacity:.95}.jh-ct{padding:0 12px;font-size:20px;font-weight:800;color:var(--d);line-height:1.4}.jh-cd{padding:0 12px;font-size:14.5px;line-height:1.85;color:var(--mu);min-height:3.7em}.jh-card .jh-lk{padding:6px 12px 0}.jh-card:hover .jh-ar{background:var(--p);color:#fff}.jh-cats{padding-top:24px}.jh-cgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:18px}.jh-cat{display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;--t1:#F4F8EC;--t2:#E4EED6;--s:#14432A;--a:#A9CB7A;--g:#B49A70}.jh-cat[data-k=outdoor]{--t1:#F1F7E6;--t2:#DDEBC8;--a:#9CC46B}.jh-cat[data-k=indoor]{--t1:#F4F8EA;--t2:#E3EED2;--a:#B4D586}.jh-cat[data-k=pots]{--t1:#EEF6F0;--t2:#D9EADF;--a:#93C7AC}.jh-cat[data-k=seating]{--t1:#F6F5E8;--t2:#E9E8CF;--a:#CFC78C}.jh-cat[data-k=solar]{--t1:#F8F9E1;--t2:#EDF3B8;--a:#E3EE80}.jh-cat[data-k=soil]{--t1:#EFF5E8;--t2:#DAE8CB;--a:#8FB27C}.jh-tile{position:relative;display:grid;place-items:center;width:100%;aspect-ratio:1/1.12;border-radius:999px 999px 18px 18px;overflow:hidden;background:linear-gradient(180deg,var(--t1),var(--t2));border:1px solid rgba(255,255,255,.9);box-shadow:0 16px 34px -18px rgba(13,56,32,.28);transition:transform .6s cubic-bezier(.2,.7,.2,1),box-shadow .6s ease}.jh-tile::before{content:\"\";position:absolute;inset:9px;border:1px solid rgba(180,154,112,.38);border-radius:999px 999px 12px 12px;pointer-events:none}.jh-tile::after{content:\"\";position:absolute;width:76%;aspect-ratio:1;top:56%;left:50%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.92) 0%,rgba(255,255,255,.35) 58%,rgba(255,255,255,0) 72%);pointer-events:none}.jh-cat:hover .jh-tile{transform:translateY(-5px);box-shadow:0 24px 44px -18px rgba(13,56,32,.34)}.jh-art{position:relative;z-index:1;width:82%;height:auto;aspect-ratio:1;margin-top:10%;overflow:visible;transition:transform .7s cubic-bezier(.2,.7,.2,1)}.jh-cat:hover .jh-art{transform:translateY(-3px) scale(1.05)}.jh-art .l{fill:none;stroke:var(--s);stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.jh-art .v{fill:none;stroke:var(--s);stroke-width:.9;stroke-linecap:round;opacity:.7}.jh-art .a{fill:var(--a);fill-opacity:.6;stroke:none}.jh-art .g{fill:none;stroke:var(--g);stroke-width:1.5;stroke-linecap:round}.jh-art .gd{fill:var(--g)}.jh-cat b{font-size:15px;font-weight:800;color:var(--d);line-height:1.45}.jh-ph{padding:40px 0 8px}.jh-ph .jh-row{margin-bottom:8px}.jh-ph[hidden]{display:none!important}.jh-works{padding:40px 0}.jh-dark{position:relative;overflow:hidden;border-radius:36px;padding:64px 56px;color:#F4F1E8;background:radial-gradient(900px 420px at 88% -12%,rgba(215,241,113,.13),transparent 62%),radial-gradient(700px 420px at 0% 110%,rgba(180,154,112,.16),transparent 60%),linear-gradient(160deg,#0F3D23 0%,#0A2E1A 55%,#08261A 100%);box-shadow:0 40px 80px -40px rgba(8,38,26,.55)}.jh-dark::before{content:\"\";position:absolute;inset:12px;border-radius:28px;border:1px solid rgba(216,195,154,.18);pointer-events:none}.jh-dark .jh-eb{color:#D8C39A}.jh-dark .jh-h2{color:#FAF8F2}.jh-dark .jh-h2 em{color:#FAF8F2;background:linear-gradient(transparent 64%,rgba(215,241,113,.32) 64%,rgba(215,241,113,.32) 92%,transparent 92%)}.jh-dark .jh-sub{color:rgba(244,241,232,.72)}.jh-dark .jh-lk{color:#FAF8F2}.jh-dark .jh-lk .jh-ar{border-color:rgba(255,255,255,.28)}.jh-dark .jh-lk:hover .jh-ar{background:var(--lm);color:var(--d);border-color:var(--lm)}.jh-stats{display:grid;grid-template-columns:repeat(4,1fr);margin:8px 0 40px;border-top:1px solid rgba(255,255,255,.12);border-bottom:1px solid rgba(255,255,255,.12)}.jh-st{display:flex;flex-direction:column;gap:4px;padding:26px 24px}.jh-st+.jh-st{border-inline-start:1px solid rgba(255,255,255,.12)}.jh-st b{display:flex;align-items:baseline;gap:2px;font-size:clamp(34px,2vw + 18px,50px);font-weight:800;line-height:1.1;color:#fff;font-variant-numeric:tabular-nums}.jh-st b i{font-style:normal;color:var(--lm);font-size:.62em}.jh-st>span{font-size:14px;color:rgba(244,241,232,.7)}.jh-mos{display:grid;grid-template-columns:1.6fr 1fr 1fr;grid-template-rows:240px 240px;gap:14px}.jh-mos a{position:relative;display:block;overflow:hidden;border-radius:20px;background:#173F28}.jh-mos a:first-child{grid-row:span 2}.jh-mos a:nth-child(2){grid-column:span 2}.jh-mos img{width:100%;height:100%;object-fit:cover;transition:transform 1.4s cubic-bezier(.2,.7,.2,1)}.jh-mos a:hover img{transform:scale(1.07)}.jh-mos a::after{content:\"\";position:absolute;inset:8px;border-radius:14px;border:1px solid rgba(255,255,255,.28);pointer-events:none}.jh-trust{padding-bottom:32px}.jh-mq{position:relative;overflow:hidden;direction:ltr;padding:6px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)}.jh-mqt{display:flex;width:max-content;animation:jhMq 42s linear infinite}.jh-mq:hover .jh-mqt,.jh-mq:focus-within .jh-mqt{animation-play-state:paused}.jh-mqg{display:flex;align-items:center;gap:18px;padding-right:18px;flex:0 0 auto}.jh-mqi{flex:0 0 auto;display:grid;place-items:center;width:210px;height:100px;padding:14px 20px;border-radius:20px;background:rgba(255,255,255,.82);border:1px solid rgba(255,255,255,.95);box-shadow:0 10px 26px -12px rgba(13,56,32,.18);transition:transform .35s ease,box-shadow .35s ease}.jh-mqi:hover{transform:translateY(-3px);box-shadow:0 18px 34px -14px rgba(13,56,32,.26)}.jh-mqi img{max-width:100%;max-height:calc(var(--k,44)*1px);width:auto;height:auto;object-fit:contain;filter:grayscale(.2) saturate(.9);opacity:.94;transition:filter .35s ease,opacity .35s ease}.jh-mqi:hover img{filter:none;opacity:1}@keyframes jhMq{from{transform:translateX(0)}to{transform:translateX(-50%)}}.jh-steps{padding-top:40px}.jh-sgrid{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:20px}.jh-step{position:relative;display:flex;flex-direction:column;gap:10px;padding:28px 24px 26px;border-radius:26px;background:rgba(255,255,255,.55);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.85);box-shadow:0 18px 40px -22px rgba(13,56,32,.22)}.jh-sic{position:relative;display:grid;place-items:center;width:58px;height:58px;border-radius:50%;margin-bottom:6px;color:var(--p);background:linear-gradient(150deg,#FFFFFF,#EAF2E1);box-shadow:0 0 0 1px rgba(180,154,112,.45),0 0 0 6px rgba(255,255,255,.6)}.jh-sic svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.jh-sn{position:absolute;top:22px;inset-inline-end:24px;font-size:30px;font-weight:800;line-height:1;color:rgba(180,154,112,.38)}.jh-step h3{font-size:18px;font-weight:800;color:var(--d)}.jh-step p{font-size:14.5px;line-height:1.85;color:var(--mu)}.jh-step p b{color:var(--p);font-weight:800}.jh-cta{padding:40px 0 88px}.jh-band{position:relative;overflow:hidden;border-radius:36px;padding:72px 64px;color:#FAF8F2;isolation:isolate;min-height:360px;display:flex;align-items:center}.jh-band>img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover}.jh-band::before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(8,38,26,.35) 0%,rgba(8,38,26,.78) 52%,rgba(8,38,26,.93) 100%)}.jh[dir=ltr] .jh-band::before{background:linear-gradient(270deg,rgba(8,38,26,.35) 0%,rgba(8,38,26,.78) 52%,rgba(8,38,26,.93) 100%)}.jh-band::after{content:\"\";position:absolute;inset:12px;border-radius:28px;border:1px solid rgba(216,195,154,.3);pointer-events:none}.jh-bx{display:flex;flex-direction:column;gap:14px;max-width:620px}.jh-band .jh-eb{color:#D8C39A}.jh-band .jh-h2{color:#FFFFFF;font-size:clamp(26px,1.3vw + 18px,40px)}.jh-band .jh-h2 em{color:#FFFFFF;background:linear-gradient(transparent 64%,rgba(215,241,113,.38) 64%,rgba(215,241,113,.38) 92%,transparent 92%)}.jh-band .jh-sub{color:rgba(250,248,242,.8)}.jh-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:12px}.jh-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:54px;padding:0 28px;border-radius:999px;font-size:15.5px;font-weight:800;white-space:nowrap;transition:transform .3s ease,box-shadow .3s ease,background .3s ease}.jh-btn svg{width:20px;height:20px}.jh-b1{background:var(--lm);color:var(--d)!important;box-shadow:0 14px 30px -12px rgba(215,241,113,.55)}.jh-b1:hover{transform:translateY(-2px);box-shadow:0 18px 36px -12px rgba(215,241,113,.7)}.jh-b2{background:rgba(255,255,255,.1);color:#fff!important;border:1px solid rgba(255,255,255,.35);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}.jh-b2:hover{background:rgba(255,255,255,.18);transform:translateY(-2px)}.jh-b2 svg{fill:currentColor}.jh-js .jh-rv{opacity:0;transform:translateY(22px);transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform .9s cubic-bezier(.2,.7,.2,1);transition-delay:var(--dl,0s)}.jh-js .jh-rv.in{opacity:1;transform:none}@media (max-width:1100px){.jh-cgrid{grid-template-columns:repeat(3,1fr);gap:22px 18px}.jh-dark{padding:52px 40px}.jh-band{padding:60px 44px}.jh-sgrid{grid-template-columns:repeat(2,1fr)}.jh-mos{grid-template-rows:200px 200px}}@media (max-width:900px){.jh-aud-row{gap:16px}.jh-ct{font-size:18px}.jh-cd{font-size:13.5px}.jh-stats{grid-template-columns:repeat(2,1fr)}.jh-st:nth-child(3){border-inline-start:0}.jh-st:nth-child(n+3){border-top:1px solid rgba(255,255,255,.12)}}@media (max-width:767px){.jh-sec{padding:48px 0}.jh-in{padding:0 16px}.jh-hd{margin-bottom:24px;gap:10px}.jh-row{flex-direction:column;align-items:flex-start;gap:16px;margin-bottom:24px}.jh-sub{font-size:14.5px;line-height:1.9}.jh-aud{padding-top:52px}.jh-aud-row{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin:0 -16px;padding:4px 16px 18px;scrollbar-width:none;-webkit-overflow-scrolling:touch}.jh-aud-row::-webkit-scrollbar{display:none}.jh-card{flex:0 0 78%;scroll-snap-align:center;padding:10px 10px 18px;border-radius:26px 26px 22px 22px}.jh-arch{aspect-ratio:4/4.3}.jh-ct{font-size:18px;padding:0 10px}.jh-cd{padding:0 10px;min-height:0}.jh-card .jh-lk{padding:4px 10px 0}.jh-dots{display:flex!important}.jh-cats{padding-top:12px}.jh-cgrid{grid-template-columns:repeat(3,1fr);gap:18px 10px}.jh-tile{border-radius:999px 999px 14px 14px}.jh-tile::before{inset:6px;border-radius:999px 999px 10px 10px}.jh-cat{gap:8px}.jh-cat b{font-size:13px}.jh-ph{padding:28px 0 4px}.jh-works{padding:24px 0}.jh-works .jh-in{padding:0 10px}.jh-dark{border-radius:28px;padding:40px 20px 20px}.jh-dark::before{inset:8px;border-radius:22px}.jh-st{padding:18px 12px}.jh-st>span{font-size:12.5px}.jh-stats{margin-bottom:24px}.jh-mos{grid-template-columns:1fr 1fr;grid-template-rows:none;gap:10px}.jh-mos a{aspect-ratio:1/1;border-radius:16px}.jh-mos a:first-child{grid-row:auto;grid-column:span 2;aspect-ratio:16/11}.jh-mos a:nth-child(2){grid-column:span 2;aspect-ratio:2/1}.jh-mos a::after{inset:6px;border-radius:11px}.jh-mqi{width:150px;height:80px;padding:12px 14px;border-radius:16px}.jh-mqg{gap:10px;padding-right:10px}.jh-sgrid{grid-template-columns:1fr 1fr;gap:10px}.jh-step{padding:20px 14px 18px;border-radius:20px;gap:6px}.jh-sic{width:46px;height:46px;box-shadow:0 0 0 1px rgba(180,154,112,.45),0 0 0 4px rgba(255,255,255,.6)}.jh-sic svg{width:20px;height:20px}.jh-sn{top:16px;inset-inline-end:14px;font-size:22px}.jh-step h3{font-size:15.5px}.jh-step p{font-size:13px;line-height:1.75}.jh-cta{padding:24px 0 56px}.jh-cta .jh-in{padding:0 10px}.jh-band{border-radius:28px;padding:44px 22px 26px;min-height:0;align-items:flex-end}.jh-band::before{background:linear-gradient(180deg,rgba(8,38,26,.45) 0%,rgba(8,38,26,.86) 45%,rgba(8,38,26,.95) 100%)!important}.jh-band::after{inset:8px;border-radius:22px}.jh-band .jh-h2{font-size:25px}.jh-btns{flex-direction:column;align-items:stretch}.jh-btn{width:100%}}.jh-dots{display:none;justify-content:center;gap:6px;margin-top:2px}.jh-dots i{width:6px;height:6px;border-radius:999px;background:rgba(19,80,41,.2);transition:width .35s ease,background .35s ease}.jh-dots i.on{width:20px;background:var(--p)}@media (prefers-reduced-motion:reduce){.jh-mqt{animation:none}.jh-mq{overflow-x:auto}.jh-js .jh-rv{opacity:1;transform:none;transition:none}.jh *{transition-duration:.01ms!important}}.jh-arch{aspect-ratio:4/3.7;display:grid;place-items:center;background:linear-gradient(160deg,var(--t1),var(--t2));--t1:#F4F8EC;--t2:#E4EED6;--s:#14432A;--a:#A9CB7A;--g:#B49A70}.jh-arch::before{display:none}.jh-arch::after{border-color:rgba(180,154,112,.42)}.jh-card[data-tone=sand] .jh-arch{--t1:#FCF6EC;--t2:#EEDFC6;--s:#5A4530;--a:#DDBB8A;--g:#B0714B}.jh-card[data-tone=sage] .jh-arch{--t1:#F0F6F3;--t2:#D3E5DC;--s:#1D4A39;--a:#8FC3A8;--g:#B49A70}.jh-card[data-tone=night] .jh-arch{--t1:#17532F;--t2:#0A2E1A;--s:#EADCB8;--a:#D7F171;--g:#D8C39A}.jh-card[data-tone=night] .jh-arch::after{border-color:rgba(216,195,154,.4)}.jh-card[data-tone=night] .jh-no{color:#D8C39A}.jh-card[data-tone=night] .jh-art .a{fill-opacity:.32}.jh-glow{position:absolute;width:72%;aspect-ratio:1;top:52%;left:50%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0%,rgba(255,255,255,.4) 55%,rgba(255,255,255,0) 72%);pointer-events:none}.jh-card[data-tone=night] .jh-glow{background:radial-gradient(circle,rgba(215,241,113,.22) 0%,rgba(215,241,113,.06) 55%,rgba(215,241,113,0) 72%)}.jh-art-lg{position:relative;z-index:1;width:58%;margin-top:8%}.jh-card:hover .jh-art-lg{transform:translateY(-4px) scale(1.04)}.jh-no{color:var(--g);inset-inline-start:22px;bottom:20px}.jh-card[data-tone=sand] .jh-ar{border-color:rgba(176,113,75,.35)}.jh-card[data-tone=sand]:hover .jh-ar{background:#8A5A3B;border-color:#8A5A3B}.jh-svc{display:flex;flex-direction:column;gap:16px}.jh-svc-t{font-size:13px;font-weight:700;color:#D8C39A}.jh-pills{display:flex;flex-wrap:wrap;gap:10px}.jh-pill{display:inline-flex;align-items:center;gap:10px;padding:11px 18px 11px 20px;border-radius:999px;font-size:14.5px;font-weight:700;color:#F4F1E8;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}.jh-pill svg{width:18px;height:18px;fill:none;stroke:var(--lm);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}.jh-stats{margin-bottom:32px}.jh-steps .jh-in>.jh-sand{border-radius:36px;padding:60px 48px;background:radial-gradient(600px 300px at 90% 0%,rgba(255,255,255,.7),transparent 70%),linear-gradient(160deg,#FBF6EC 0%,#F2E7D4 100%);border:1px solid rgba(255,255,255,.8);box-shadow:0 30px 60px -36px rgba(90,69,48,.35)}.jh-steps .jh-h2 em{background:linear-gradient(transparent 62%,rgba(221,187,138,.55) 62%,rgba(221,187,138,.55) 90%,transparent 90%);color:#6B4A2E}.jh-steps .jh-step{background:rgba(255,255,255,.72)}.jh-steps .jh-sn{color:rgba(176,113,75,.32)}.jh-steps .jh-sic{color:#8A5A3B;background:linear-gradient(150deg,#FFFFFF,#F5EBDC)}.jh-steps .jh-step p b{color:#8A5A3B}.jh-band{background:radial-gradient(700px 380px at 12% 120%,rgba(215,241,113,.16),transparent 60%),radial-gradient(600px 360px at 100% -20%,rgba(216,195,154,.22),transparent 62%),linear-gradient(150deg,#145230 0%,#0B321C 55%,#07251A 100%)}.jh-band::before{display:none}.jh-bart{position:absolute;z-index:-1;width:440px;height:auto;inset-inline-end:auto;left:-30px;bottom:-60px;opacity:.5;--s:#D8C39A;--a:#D7F171;--g:#D8C39A}.jh[dir=ltr] .jh-bart{left:auto;right:-30px}.jh-bart .a{fill-opacity:.12}.jh-bart .l,.jh-bart .v{stroke-width:.9}@media (max-width:767px){.jh-arch{aspect-ratio:4/3.5}.jh-steps .jh-in{padding:0 10px}.jh-steps .jh-in>.jh-sand{border-radius:28px;padding:36px 14px 16px}.jh-pill{font-size:13px;padding:9px 14px 9px 16px}.jh-pill svg{width:16px;height:16px}.jh-bart{width:260px;left:-50px;bottom:-40px;opacity:.35}.jh-band{align-items:center}}.jh-h2 em,.jh-dark .jh-h2 em,.jh-band .jh-h2 em,.jh-steps .jh-h2 em{background:none!important;padding:0}.jh-h2 em{color:var(--p)}.jh-dark .jh-h2 em,.jh-band .jh-h2 em{color:#D8C39A}.jh-steps .jh-h2 em{color:#8A5A3B}.jh-card{justify-content:flex-end;gap:10px;min-height:330px;padding:34px 32px 30px;border-radius:30px;overflow:hidden;--c1:#FFFFFF;--c2:#F4F7F0;--cn:rgba(19,80,41,.14);--cr:#B49A70;--ctt:var(--d);--ctd:var(--mu);background:linear-gradient(160deg,var(--c1),var(--c2))}.jh-card[data-tone=sand]{--c1:#FDF8F0;--c2:#F1E4CF;--cn:rgba(138,90,59,.20);--cr:#B0714B;--ctt:#4A3524;--ctd:#7A6450}.jh-card[data-tone=sage]{--c1:#F5FAF7;--c2:#DCEBE3;--cn:rgba(29,74,57,.18);--cr:#B49A70;--ctt:#123D2C;--ctd:#5B6E64}.jh-card[data-tone=night]{--c1:#175230;--c2:#0A2E1A;--cn:rgba(216,195,154,.30);--cr:#D8C39A;--ctt:#FAF8F2;--ctd:rgba(244,241,232,.72);border-color:rgba(216,195,154,.25)}.jh-card::after{content:\"\";position:absolute;inset:10px;border-radius:22px;border:1px solid rgba(180,154,112,.28);pointer-events:none}.jh-cn{position:absolute;top:22px;inset-inline-start:30px;font-size:84px;font-weight:800;line-height:1;color:transparent;-webkit-text-stroke:1.3px var(--cn);letter-spacing:-.02em;transition:transform .8s cubic-bezier(.2,.7,.2,1)}.jh-card:hover .jh-cn{transform:translateY(-4px)}.jh-rule{display:block;width:44px;height:2px;border-radius:2px;background:var(--cr);margin-bottom:6px}.jh-card .jh-ct{padding:0;font-size:22px;color:var(--ctt)}.jh-card .jh-cd{padding:0;color:var(--ctd);min-height:0}.jh-card .jh-lk{padding:8px 0 0;color:var(--ctt)}.jh-card .jh-ar{border-color:var(--cn)}.jh-card:hover .jh-ar{background:var(--cr);border-color:var(--cr);color:#fff}.jh-card[data-tone=night]:hover .jh-ar{background:var(--lm);border-color:var(--lm);color:var(--d)}.jh-dots{display:none!important}.jh-pstrip{margin-top:28px}.jh-pstrip[hidden]{display:none!important}.jh-ps{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;padding:8px 0 24px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent);mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}.jh-ps::-webkit-scrollbar{display:none}.jh-pst{display:flex;gap:18px;width:max-content;padding:0 9px}.jh-pc{flex:0 0 auto;width:250px;display:flex;flex-direction:column;gap:8px;padding:10px 10px 14px;border-radius:24px;direction:rtl;text-align:right;background:rgba(255,255,255,.78);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.95);box-shadow:0 18px 38px -22px rgba(13,56,32,.30);transition:transform .45s cubic-bezier(.2,.7,.2,1),box-shadow .45s ease}.jh[dir=ltr] .jh-pc{direction:ltr;text-align:left}.jh-pc:hover{transform:translateY(-5px);box-shadow:0 26px 46px -22px rgba(13,56,32,.38)}.jh-pimg{display:block;aspect-ratio:1;border-radius:18px;overflow:hidden;background:linear-gradient(160deg,#FFFFFF,#EEF3EA)}.jh-pimg img{width:100%;height:100%;object-fit:contain;transition:transform 1s cubic-bezier(.2,.7,.2,1)}.jh-pc:hover .jh-pimg img{transform:scale(1.05)}.jh-pn{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:3em;padding:4px 6px 0;font-size:14.5px;font-weight:700;line-height:1.5;color:var(--d)}.jh-pp{padding:0 6px;font-size:17px;font-weight:800;color:var(--p)}.jh-pp small{font-size:12px;font-weight:700;color:var(--mu);margin-inline-start:4px}.jh-pb{margin:4px 2px 0;min-height:42px;border:0;border-radius:999px;background:var(--d);color:#fff;font:inherit;font-size:14px;font-weight:800;cursor:pointer;transition:background .3s ease}.jh-pb:hover{background:var(--p)}.jh-src-hidden{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;clip-path:inset(50%)!important;white-space:nowrap!important;margin:-1px!important;padding:0!important;border:0!important}@media (max-width:1100px){.jh-aud-row{grid-template-columns:1fr 1fr 1fr}.jh-card{padding:30px 22px 24px;min-height:300px}.jh-cn{font-size:68px;inset-inline-start:22px}}@media (max-width:767px){.jh-aud-row{display:grid!important;grid-template-columns:1fr;overflow:visible;margin:0;padding:0;gap:12px}.jh-card{flex:none;min-height:0;padding:26px 22px 22px;border-radius:24px}.jh-card::after{inset:7px;border-radius:18px}.jh-cn{font-size:54px;top:16px;inset-inline-start:auto;inset-inline-end:20px}.jh-card .jh-ct{font-size:19px}.jh-pstrip{margin-top:18px}.jh-ps{margin:0 -16px;-webkit-mask-image:none;mask-image:none;padding:6px 0 18px}.jh-pst{gap:12px;padding:0 16px}.jh-pc{width:172px;border-radius:20px;padding:8px 8px 12px}.jh-pimg{border-radius:14px}.jh-pn{font-size:13px}.jh-pp{font-size:15px}.jh-pb{min-height:38px;font-size:13px}}.jh-card,.jh-card[data-tone=sand],.jh-card[data-tone=sage],.jh-card[data-tone=night]{--c1:rgba(255,255,255,.80);--c2:rgba(255,255,255,.58);--cn:#B49A70;--cr:#B49A70;--ctt:#0D3820;--ctd:#5F685E;min-height:0;padding:30px 30px 28px;gap:10px;justify-content:flex-start;border:1px solid rgba(255,255,255,.95);-webkit-backdrop-filter:blur(16px) saturate(1.2);backdrop-filter:blur(16px) saturate(1.2);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 24px 50px -28px rgba(13,56,32,.28)}.jh-card::after{inset:0;border:0;border-top:3px solid transparent;border-radius:30px;background:linear-gradient(90deg,transparent,rgba(180,154,112,.0));transition:border-color .5s ease}.jh-card::before{content:\"\";position:absolute;top:0;inset-inline:30px;height:3px;border-radius:0 0 3px 3px;background:linear-gradient(90deg,#B49A70,#D7F171);opacity:.85}.jh-cn{position:static;font-size:13px;font-weight:800;letter-spacing:.14em;color:#8A6C40;-webkit-text-stroke:0;display:flex;align-items:center;gap:10px}.jh-cn::after{content:\"\";flex:1;height:1px;background:linear-gradient(90deg,rgba(180,154,112,.45),transparent)}.jh[dir=rtl] .jh-cn::after{background:linear-gradient(270deg,rgba(180,154,112,.45),transparent)}.jh-rule{display:none}.jh-card .jh-ct{font-size:21px;margin-top:6px}.jh-card .jh-lk{margin-top:auto;padding-top:14px}.jh-card .jh-ar,.jh-card[data-tone=night] .jh-ar{border-color:rgba(19,80,41,.2);color:#135029}.jh-card:hover,.jh-card[data-tone=night]:hover{transform:translateY(-6px);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 34px 60px -26px rgba(13,56,32,.36)}.jh-card:hover .jh-ar,.jh-card[data-tone=night]:hover .jh-ar{background:#0D3820;border-color:#0D3820;color:#fff}.jh-dark{color:var(--tx);background:radial-gradient(800px 360px at 90% -10%,rgba(215,241,113,.18),transparent 60%),linear-gradient(160deg,rgba(255,255,255,.82),rgba(255,255,255,.55));border:1px solid rgba(255,255,255,.95);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 30px 70px -40px rgba(13,56,32,.35)}.jh-dark::before{border-color:rgba(180,154,112,.25)}.jh-dark .jh-eb{color:#8A6C40}.jh-dark .jh-h2{color:#0D3820}.jh-dark .jh-h2 em{color:#135029}.jh-dark .jh-sub{color:#5F685E}.jh-dark .jh-lk{color:#135029}.jh-dark .jh-lk .jh-ar{border-color:rgba(19,80,41,.22)}.jh-dark .jh-lk:hover .jh-ar{background:#0D3820;color:#fff;border-color:#0D3820}.jh-stats{border-color:rgba(19,80,41,.10)}.jh-st+.jh-st{border-inline-start-color:rgba(19,80,41,.10)}.jh-st b{color:#0D3820}.jh-st b i{color:#B49A70}.jh-st>span{color:#5F685E}.jh-svc-t{color:#8A6C40}.jh-pill{color:#0D3820;background:rgba(255,255,255,.75);border-color:rgba(19,80,41,.10);box-shadow:0 8px 20px -14px rgba(13,56,32,.3)}.jh-pill svg{stroke:#135029}@media (max-width:900px){.jh-st:nth-child(n+3){border-top-color:rgba(19,80,41,.10)}}.jh-steps .jh-in>.jh-sand{background:none;border:0;box-shadow:none;padding:0}.jh-steps .jh-h2 em{color:#135029}.jh-sgrid{position:relative}.jh-sgrid::before{content:\"\";position:absolute;top:57px;inset-inline:12%;height:1px;background:repeating-linear-gradient(90deg,rgba(180,154,112,.55) 0 6px,transparent 6px 12px);z-index:0}.jh-steps .jh-step{z-index:1;align-items:center;text-align:center;background:rgba(255,255,255,.7);padding-top:30px}.jh-steps .jh-sic{color:#135029;background:linear-gradient(150deg,#FFFFFF,#EEF4E8);box-shadow:0 0 0 1px rgba(180,154,112,.5),0 0 0 7px rgba(255,255,255,.85)}.jh-steps .jh-sn{position:static;order:-1;font-size:12px;letter-spacing:.14em;color:#8A6C40;margin-bottom:-2px}.jh-steps .jh-step p b{color:#135029}.jh-bart{opacity:.32}@media (max-width:1100px){.jh-sgrid::before{display:none}}@media (max-width:767px){.jh-card,.jh-card[data-tone=sand],.jh-card[data-tone=sage],.jh-card[data-tone=night]{padding:24px 20px 22px}.jh-card::before{inset-inline:20px}.jh-cn{font-size:12px}.jh-card .jh-ct{font-size:19px}.jh-dark{padding:36px 18px 22px}.jh-steps .jh-step{padding:20px 12px 16px}.jh-steps .jh-in{padding:0 16px}}@media (max-width:767px){.jh-sec{padding:34px 0}.jh-aud{padding-top:36px}.jh-hd{gap:6px;margin-bottom:18px}.jh-eb{font-size:12px;gap:8px}.jh-eb::before,.jh-hd.jh-c .jh-eb::after{width:18px}.jh-h2{font-size:23px;line-height:1.35}.jh-sub{font-size:13.5px;line-height:1.8}.jh-row{gap:10px;margin-bottom:16px;flex-direction:row;align-items:flex-end}.jh-lk{font-size:13px;gap:8px}.jh-lk .jh-ar{width:28px;height:28px}.jh-ar svg{width:14px;height:14px}.jh-aud-row{gap:10px}.jh-card,.jh-card[data-tone=sand],.jh-card[data-tone=sage],.jh-card[data-tone=night]{padding:16px 16px 14px;gap:4px;border-radius:20px}.jh-card::before{inset-inline:16px;height:2px}.jh-cn{font-size:11px}.jh-card .jh-ct{font-size:16.5px;margin-top:2px}.jh-card .jh-cd{font-size:13px;line-height:1.7}.jh-card .jh-lk{padding-top:6px}.jh-cats{padding-top:6px}.jh-cgrid{gap:12px 8px}.jh-tile{aspect-ratio:1/1.02}.jh-art{width:74%;margin-top:8%}.jh-cat{gap:6px}.jh-cat b{font-size:12px}.jh-ph{padding:22px 0 0}.jh-pstrip{margin-top:12px}.jh-pc{width:150px;padding:7px 7px 10px;gap:5px;border-radius:18px}.jh-pn{font-size:12.5px;min-height:2.9em;padding:2px 4px 0}.jh-pp{font-size:14px;padding:0 4px}.jh-pb{min-height:34px;font-size:12.5px}.jh-works{padding:18px 0}.jh-works .jh-in{padding:0 16px}.jh-dark{padding:24px 16px 18px;border-radius:22px}.jh-dark::before{inset:6px;border-radius:17px}.jh-stats{margin:4px 0 16px}.jh-st{padding:12px 10px;gap:2px}.jh-st b{font-size:28px}.jh-st>span{font-size:12px}.jh-svc{gap:10px}.jh-svc-t{font-size:12px}.jh-pills{gap:6px}.jh-pill{font-size:12px;padding:7px 11px 7px 12px;gap:6px}.jh-pill svg{width:14px;height:14px}.jh-trust{padding-bottom:16px}.jh-mqi{width:124px;height:66px;padding:10px 12px;border-radius:14px}.jh-steps{padding-top:20px}.jh-sgrid{gap:8px}.jh-steps .jh-step{padding:14px 10px 12px;gap:4px;border-radius:18px}.jh-steps .jh-sic{width:38px;height:38px;margin-bottom:2px;box-shadow:0 0 0 1px rgba(180,154,112,.5),0 0 0 4px rgba(255,255,255,.85)}.jh-steps .jh-sic svg{width:17px;height:17px}.jh-steps .jh-sn{font-size:10.5px}.jh-step h3{font-size:14.5px}.jh-step p{font-size:12.5px;line-height:1.65}.jh-cta{padding:18px 0 40px}.jh-cta .jh-in{padding:0 16px}.jh-band{padding:28px 18px 18px;border-radius:22px}.jh-band::after{inset:6px;border-radius:17px}.jh-band .jh-h2{font-size:21px}.jh-bx{gap:8px}.jh-btns{gap:8px;margin-top:6px}.jh-btn{min-height:46px;font-size:14px}.jh-bart{width:200px;opacity:.22}}@media (max-width:767px){.jh-works .jh-row{flex-direction:column;align-items:flex-start;gap:12px}}@media (max-width:767px){.jh-sec,.jh-aud,.jh-cats,.jh-steps,.jh-trust{padding:26px 0}.jh-ph{padding:26px 0 0}.jh-works{padding:26px 0 0}.jh-cta{padding:26px 0 34px}.jh-hd,.jh-hd.jh-c{align-items:flex-start;text-align:start;margin-inline:0;margin-bottom:14px}.jh-hd.jh-c .jh-eb::after{display:none}.jh-row{margin-bottom:14px}.jh-row .jh-hd{margin-bottom:0}.jh-cn::after{display:none}.jh-sgrid{grid-template-columns:1fr;gap:8px}.jh-steps .jh-step{display:grid;grid-template-columns:40px 1fr;column-gap:12px;row-gap:2px;align-items:center;text-align:start;padding:12px 14px}.jh-steps .jh-sic{grid-row:1/3;margin:0}.jh-steps .jh-sn{position:absolute;top:10px;inset-inline-end:14px;order:0}.jh-step h3{grid-column:2}.jh-step p{grid-column:2}}.jh-aud-row{gap:0!important;border-radius:30px;overflow:hidden;background:linear-gradient(160deg,rgba(255,255,255,.82),rgba(255,255,255,.6));border:1px solid rgba(255,255,255,.95);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 30px 60px -36px rgba(13,56,32,.32)}.jh-card,.jh-card[data-tone=sand],.jh-card[data-tone=sage],.jh-card[data-tone=night]{background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;padding:34px 30px 30px!important;transition:background .4s ease!important}.jh-card:hover,.jh-card[data-tone=night]:hover{transform:none!important;box-shadow:none!important;background:rgba(255,255,255,.7)!important}.jh-card::before,.jh-card::after{display:none!important}.jh-card+.jh-card{border-inline-start:1px solid rgba(19,80,41,.09)!important}.jh-cn{display:grid!important;place-items:center;width:46px;height:46px;border-radius:50%;font-size:13px!important;letter-spacing:.06em!important;color:#135029!important;background:linear-gradient(150deg,#FFFFFF,#EDF4E6);box-shadow:0 0 0 1px rgba(180,154,112,.55),0 0 0 5px rgba(255,255,255,.8);margin-bottom:8px}.jh-cn::after{display:none!important}.jh-card .jh-ct{margin-top:6px}.jh-pills{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}.jh-pill{flex-direction:column;justify-content:center;text-align:center;gap:8px;padding:16px 10px;border-radius:18px;line-height:1.45}.jh-pill svg{width:22px;height:22px}.jh-band{justify-content:center;text-align:center}.jh-bx{align-items:center;margin:0 auto}.jh-band .jh-eb::after{content:\"\";width:26px;height:1px;background:currentColor;opacity:.7}.jh-btns{justify-content:center}.jh-bart{left:-40px;bottom:-70px;opacity:.18}.jh[dir=ltr] .jh-bart{left:auto;right:-40px}.jh-band::before{display:none!important}@media (max-width:1100px){.jh-pills{grid-template-columns:repeat(3,1fr)}}@media (max-width:767px){.jh-aud-row{border-radius:22px;grid-template-columns:1fr!important}.jh-card,.jh-card[data-tone=sand],.jh-card[data-tone=sage],.jh-card[data-tone=night]{display:grid!important;grid-template-columns:40px 1fr 30px;grid-template-areas:\"n t a\" \"n d a\";column-gap:12px;row-gap:2px;align-items:center;padding:16px 14px!important}.jh-card+.jh-card{border-inline-start:0!important;border-top:1px solid rgba(19,80,41,.08)!important}.jh-cn{grid-area:n;width:40px;height:40px;margin:0;font-size:11.5px!important;box-shadow:0 0 0 1px rgba(180,154,112,.55),0 0 0 3px rgba(255,255,255,.8)}.jh-card .jh-ct{grid-area:t;margin:0;font-size:15.5px}.jh-card .jh-cd{grid-area:d;font-size:12.5px;line-height:1.6}.jh-card .jh-lk{grid-area:a;padding:0!important;margin:0!important}.jh-card .jh-lk>span:first-child{display:none}.jh-pills{grid-template-columns:1fr 1fr;gap:8px}.jh-pill:last-child{grid-column:span 2}.jh-pill{flex-direction:row;justify-content:flex-start;text-align:start;padding:11px 12px;border-radius:14px;font-size:12.5px;gap:8px}.jh-pill svg{width:16px;height:16px}.jh-pill:last-child{justify-content:center}.jh-bart{display:none}.jh-band{padding:30px 16px 18px;align-items:center}.jh-band .jh-h2{font-size:21px}.jh-band .jh-sub{font-size:13px}.jh-btns{flex-direction:row!important;width:100%;gap:8px}.jh-btn{flex:1;width:auto!important;min-height:46px;padding:0 10px;font-size:13.5px;gap:6px}.jh-btn svg{width:17px;height:17px}}@media (max-width:767px){.jh-pill{font-size:12px;padding:10px 10px}}.jh-card:hover .jh-ar,.jh-card[data-tone=sand]:hover .jh-ar{background:#0D3820!important;border-color:#0D3820!important;color:#fff!important}@media (max-width:767px){.jh-aud .jh-sub{font-size:13.5px;line-height:1.8;margin-top:6px}.jh-aud-row{display:flex!important;grid-template-columns:none!important;gap:10px!important;overflow-x:auto!important;overflow-y:hidden;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;margin:0 -16px!important;padding:4px 16px 14px!important;scroll-padding-inline:16px}.jh-aud-row::-webkit-scrollbar{display:none}.jh-card,.jh-card[data-tone=sand],.jh-card[data-tone=sage],.jh-card[data-tone=night]{display:flex!important;flex-direction:column!important;align-items:flex-start!important;flex:0 0 74%!important;scroll-snap-align:start;min-height:0!important;padding:16px 16px 14px!important;gap:4px!important;border-radius:20px!important;background:linear-gradient(160deg,rgba(255,255,255,.92),rgba(255,255,255,.7))!important;border:1px solid rgba(255,255,255,.95)!important;-webkit-backdrop-filter:blur(14px)!important;backdrop-filter:blur(14px)!important;box-shadow:0 14px 30px -18px rgba(13,56,32,.30)!important;position:relative;overflow:hidden}.jh-card+.jh-card{border-top:1px solid rgba(255,255,255,.95)!important;border-inline-start:1px solid rgba(255,255,255,.95)!important}.jh-card::before{display:block!important;content:\"\";position:absolute;top:0;inset-inline:16px;height:2px;border-radius:0 0 2px 2px;background:linear-gradient(90deg,#B49A70,#D7F171);opacity:.9}.jh-card[data-tone=night]{background:linear-gradient(160deg,#175230,#0A2E1A)!important;border-color:rgba(216,195,154,.25)!important}.jh-card[data-tone=night] .jh-ct{color:#FAF8F2!important}.jh-card[data-tone=night] .jh-cd{color:rgba(244,241,232,.75)!important}.jh-card[data-tone=night] .jh-cn{color:#D8C39A!important}.jh-card[data-tone=night] .jh-lk{color:#D7F171!important}.jh-card[data-tone=night] .jh-ar{border-color:rgba(215,241,113,.45)!important;color:#D7F171!important;background:transparent!important}.jh-cn{width:auto!important;height:auto!important;background:none!important;box-shadow:none!important;border-radius:0!important;margin:0!important;font-size:11.5px!important;font-weight:800;letter-spacing:.12em!important;color:#B49A70!important;display:block!important}.jh-card .jh-ct{margin:2px 0 0!important;font-size:16px!important;line-height:1.5}.jh-card .jh-cd{font-size:12.5px!important;line-height:1.7!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.jh-card .jh-lk{margin-top:auto!important;padding-top:8px!important;display:flex!important;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:#135029}.jh-card .jh-lk>span:first-child{display:inline!important}.jh-card .jh-ar{width:26px!important;height:26px!important}.jh-card .jh-ar svg{width:13px;height:13px}.jh-card:hover .jh-ar,.jh-card[data-tone=sand]:hover .jh-ar{background:transparent!important;color:#135029!important;border-color:rgba(19,80,41,.2)!important}.jh-dots{display:flex!important;justify-content:center;gap:6px;margin-top:2px}}.jh-ci{position:absolute;top:33px;inset-inline-end:30px;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(150deg,#FFFFFF,#EAF3E2);box-shadow:0 0 0 1px rgba(19,80,41,.10),0 8px 18px -12px rgba(13,56,32,.35);color:#135029;transition:transform .4s ease}.jh-ci svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}.jh-card{position:relative}.jh-card:hover .jh-ci{transform:translateY(-2px)}@media (max-width:767px){.jh-aud{padding-top:20px!important;padding-bottom:4px!important}.jh-aud .jh-sub{display:none!important}.jh-aud .jh-hd{margin-bottom:12px!important}.jh-aud + .jh-cats,.jh-cats{padding-top:16px!important}.jh-card,.jh-card[data-tone=sand],.jh-card[data-tone=sage]{background:rgba(255,255,255,.95)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.jh-card[data-tone=night]{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}.jh-card .jh-ar,.jh-card[data-tone=sand] .jh-ar,.jh-card[data-tone=sage] .jh-ar{border-color:rgba(19,80,41,.22)!important;color:#135029!important}.jh-ci{top:14px;inset-inline-end:14px;width:36px;height:36px}.jh-ci svg{width:19px;height:19px}.jh-card[data-tone=night] .jh-ci{background:rgba(255,255,255,.08);box-shadow:0 0 0 1px rgba(216,195,154,.35);color:#D7F171}}";

  var path = location.pathname || "/";
  var pm = path.match(/^\/(ar|en)(?=\/|$)/);
  var PRE = pm ? "/" + pm[1] : "";
  var EN = (pm && pm[1] === "en") || String(document.documentElement.lang || "").slice(0, 2).toLowerCase() === "en";

  /* تصحيح رابط جلسات الحدائق القديم في أي مكان بالمتجر */
  function fixSeatingLinks() {
    var as = document.querySelectorAll('a[href*="/categories/1720718/"]');
    for (var i = 0; i < as.length; i++) {
      var h = as[i].getAttribute("href") || "";
      if (!/\/categories\/1720718\/garden-seating(?:[?#/]|$)/.test(h)) {
        as[i].setAttribute("href", h.replace(/\/categories\/1720718\/[^?#]*/, "/categories/1720718/garden-seating"));
      }
    }
  }
  function onReady(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn();
  }
  onReady(function () { try { fixSeatingLinks(); setTimeout(fixSeatingLinks, 1500); } catch (e) {} });

  /* إصلاح الشريط العلوي بالكمبيوتر: سطر واحد ومحاذاة واحدة */
  var HCSS = "html.jh-lswitch .MuiDialog-root,html.jh-lswitch .MuiPopover-root,html.jh-lswitch .MuiModal-root,html.jh-lswitch .MuiBackdrop-root{opacity:0!important}" +
    "@media (max-width:1023px){" +
    "header.bg-secondary nav.theme-container [data-search-trigger],header.bg-secondary nav.theme-container #mobile-drawer-dialog>button,header.bg-secondary nav.theme-container .jh-mlang{background:rgba(255,255,255,.88)!important;color:#135029!important;border:1px solid rgba(19,80,41,.14)!important;box-shadow:0 6px 16px -10px rgba(13,56,32,.35)!important}" +
    "header.bg-secondary nav.theme-container [data-search-trigger] svg,header.bg-secondary nav.theme-container [data-search-trigger] svg path{color:#135029!important;fill:#135029!important;stroke:#135029!important}" +
    "header.bg-secondary nav.theme-container #mobile-drawer-dialog>button span{background-color:#135029!important}" +
    "header.bg-secondary nav.theme-container a[href*=\"/cart\"]{box-shadow:0 8px 18px -10px rgba(13,56,32,.55)!important}" +
    "header.bg-secondary nav.theme-container>div.flex.items-center.gap-8>a[aria-label] img.block.md\\:hidden,header.bg-secondary nav.theme-container>div.flex.items-center.gap-8>a[href=\"/\"] img{width:118px!important;height:50px!important;max-height:50px!important;object-fit:contain!important}" +
    "header.bg-secondary nav.theme-container .jh-mlang{display:inline-flex!important;align-items:center;justify-content:center;width:38px!important;height:38px!important;padding:0!important;border-radius:12px;font:inherit;font-size:12px;font-weight:800;letter-spacing:.03em;cursor:pointer}" +
    "header.bg-secondary nav.theme-container .jh-mlang svg{display:none}" +
    "header.bg-secondary nav.theme-container [data-search-trigger],header.bg-secondary nav.theme-container #mobile-drawer-dialog>button,header.bg-secondary nav.theme-container a[href*=\"/cart\"]{width:38px!important;height:38px!important;min-width:38px!important}" +
    "header.bg-secondary nav.theme-container>ul{gap:6px!important}" +
    "header.bg-secondary nav.theme-container{position:relative!important}" +
    "header.bg-secondary nav.theme-container>.jh-mli{position:absolute;top:50%;transform:translateY(-50%);inset-inline-start:62px;z-index:2;list-style:none}" +
    ".jh-lang-li{display:block!important;width:0!important;height:0!important;overflow:visible!important;margin:0!important;padding:0!important}" +
    ".jh-lang-li>.jh-lang{position:absolute!important;opacity:0!important;pointer-events:none!important;width:1px!important;height:1px!important}" +
    "header.bg-secondary nav.theme-container .jh-mlang svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.8}" +
    "}" +
    "@media (min-width:1024px){header.bg-secondary nav.theme-container .jh-mli{display:none!important}}" +
    "@media (min-width:1024px){" +
    "header.bg-secondary nav.theme-container{flex-wrap:nowrap!important;align-items:center!important;height:auto!important}" +
    "header.bg-secondary nav.theme-container>*{align-self:center!important;margin-top:0!important;margin-bottom:0!important}" +
    "header.bg-secondary nav.theme-container>div.flex.items-center.gap-8{flex:1 1 auto!important;min-width:0!important;flex-wrap:nowrap!important}" +
    "header.bg-secondary nav.theme-container>div.flex.items-center.gap-8>ul{flex-wrap:nowrap!important;min-width:0}" +
    "header.bg-secondary nav.theme-container>div.flex.items-center.gap-8>ul a{white-space:nowrap!important}" +
    "header.bg-secondary nav.theme-container>ul.flex.items-center.gap-1{flex:0 0 auto!important;flex-wrap:nowrap!important;position:static!important;transform:none!important;margin:0!important;padding:0!important;background:transparent!important;border:0!important;box-shadow:none!important}" +
    "header.bg-secondary nav.theme-container>ul.flex.items-center.gap-1>li{display:flex;align-items:center;margin:0!important}" +
    "header.bg-secondary nav.theme-container>ul.flex.items-center.gap-1>li>.jh-lang,header.bg-secondary nav.theme-container .jh-lang.jh-lang.jh-lang{width:auto!important;min-width:42px;padding:0 12px!important;gap:5px;font-size:13px!important;font-weight:700!important;letter-spacing:.02em}" +
    "header.bg-secondary nav.theme-container>ul.flex.items-center.gap-1>li>.jh-lang svg{width:15px!important;height:15px!important}" +
    "}" +
    "@media (min-width:1024px) and (max-width:1440px){" +
    "header.bg-secondary nav.theme-container{gap:18px!important;padding:0 18px!important}" +
    "header.bg-secondary nav.theme-container>div.flex.items-center.gap-8{gap:22px!important}" +
    "header.bg-secondary nav.theme-container>div.flex.items-center.gap-8>ul{gap:clamp(12px,1.35vw,24px)!important}" +
    "header.bg-secondary nav.theme-container>div.flex.items-center.gap-8>ul a{font-size:13.5px!important}" +
    "}";
  function fixHeader() {
    if (!document.getElementById("jh-hdr")) {
      var hs = document.createElement("style"); hs.id = "jh-hdr"; hs.textContent = HCSS; document.head.appendChild(hs);
    }
    var bs = document.querySelectorAll("header.bg-secondary nav.theme-container > ul button, header.bg-secondary nav.theme-container > ul a");
    for (var i = 0; i < bs.length; i++) {
      var t = (bs[i].textContent || "").replace(/\s+/g, "").trim();
      if (/^(AR|EN|ع|عربي|العربية|English)$/i.test(t) && !bs[i].classList.contains("jh-mlang")) bs[i].classList.add("jh-lang");
    }
    var orig = document.querySelector("header .jh-lang:not(.jh-mlang)");
    var ul = document.querySelector("header.bg-secondary nav.theme-container > ul");
    var nav = document.querySelector("header.bg-secondary nav.theme-container");
    if (orig && nav && !nav.querySelector(".jh-mlang")) {
      if (orig.parentElement && orig.parentElement.tagName === "LI" && getComputedStyle(orig.parentElement).display === "none") orig.parentElement.classList.add("jh-lang-li");
      var li = document.createElement("div"); li.className = "jh-mli";
      var code = (orig.textContent || "").replace(/\s+/g, "").trim() || "AR";
      li.innerHTML = '<button type="button" class="jh-mlang" aria-label="' + (EN ? "Language" : "اللغة") + '"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"/></svg><span>' + code + "</span></button>";
      nav.appendChild(li);

    }
  }
  onReady(function () { try { fixHeader(); setTimeout(fixHeader, 1200); } catch (e) {} });

  /* ===== تلميع عام لكل الصفحات: ألوان الثيم، صفحة المنتج، السلة، الأزرار العائمة ===== */
  var PCSS =
    ":root{--secondary:#EEF4EC!important;--muted:#4B5D50!important;--border:#CFDDCD!important}" +
    /* أزرار الأكورديون (المميزات والتفاصيل، خيارات الشحن والدفع) */
    "#additional-info>div>button.bg-secondary,main button.bg-secondary.group{background:rgba(255,255,255,.72)!important;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(19,79,41,.10)!important;border-radius:14px!important;padding:14px 18px!important;color:#134f29!important;font-weight:600!important;box-shadow:0 6px 18px rgba(10,46,26,.05)}" +
    /* شريط الشراء الثابت */
    "#sticky-cta{background:rgba(255,255,255,.88)!important;-webkit-backdrop-filter:blur(14px) saturate(1.2);backdrop-filter:blur(14px) saturate(1.2);border-top:1px solid rgba(19,79,41,.10)!important;box-shadow:0 -10px 30px rgba(10,46,26,.08)!important;padding-top:12px!important;padding-bottom:12px!important}" +
    "#sticky-cta img{border-radius:10px}" +
    /* زر معطل (نفد المخزون) */
    "main button:disabled,#sticky-cta button:disabled{background:#EEF2EC!important;color:#8A968C!important;border-color:transparent!important}" +
    /* إخفاء SKU وصفوف النجوم الفارغة */
    ".jh-hide{display:none!important}" +
    /* زر المفضلة في البطاقات: أعلى الصورة بدل أسفلها */
    "main div.group>a.aspect-square>button.btn-icon{top:10px!important;bottom:auto!important;width:34px!important;height:34px!important;background:rgba(255,255,255,.82)!important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 4px 12px rgba(10,46,26,.10)}" +
    "[dir=rtl] main div.group>a.aspect-square>button.btn-icon{left:auto!important;right:10px!important}" +
    "[dir=ltr] main div.group>a.aspect-square>button.btn-icon{right:auto!important;left:10px!important}" +
    /* الأزرار العائمة ترتفع فوق شريط الشراء */
    "html.jh-cta-on #jarss-business-contact,html.jh-cta-on #jarss-whatsapp-button,html.jh-cta-on .jarss-native-whatsapp-float{bottom:calc(var(--jh-cta-h,90px) + 14px)!important;transition:bottom .3s ease,opacity .3s ease!important}" +
    /* خدمات الشركات: لا يظهر داخل صفحة الشركات نفسها */
    "html.jh-on-biz #jarss-business-contact{display:none!important}" +
    "@media(max-width:767px){" +
      "html.jh-has-bnav header .jh-hcart{display:none!important}" +
      "html.jh-has-bnav #sticky-cta{bottom:calc(60px + env(safe-area-inset-bottom))!important;padding:8px 14px!important;border-radius:18px 18px 0 0}" +
      "html.jh-has-bnav #sticky-cta img{width:40px!important;height:40px!important}" +
    "}";

  function polish() {
    var H = document.documentElement;
    Array.prototype.forEach.call(document.querySelectorAll('header nav a[href*="/cart"]'), function (a) { var li = a.closest("li"); if (li) li.classList.add("jh-hcart"); });
    if (!document.getElementById("jh-polish")) {
      var ps = document.createElement("style"); ps.id = "jh-polish"; ps.textContent = PCSS; document.head.appendChild(ps);
    }
    if (/\/pages\/business-services\/?$/.test(location.pathname)) H.classList.add("jh-on-biz");
    if (document.getElementById("jarss-bottom-nav")) H.classList.add("jh-has-bnav");
    var AR = !/^en/i.test(H.lang || "");
    /* SKU */
    Array.prototype.forEach.call(document.querySelectorAll("main span.text-muted-foreground"), function (e) {
      if (/^\s*SKU/.test(e.textContent)) e.classList.add("jh-hide");
    });
    /* نجوم بلا تقييمات في البطاقات */
    Array.prototype.forEach.call(document.querySelectorAll("main div.group h3 + div.flex.items-center"), function (r) {
      if (r.querySelector("svg") && !/\d/.test(r.textContent)) r.classList.add("jh-hide");
    });
    /* صفحة المنتج: نجوم «مشاهدة التقييمات» وملخص 0.0 */
    var zero = Array.prototype.find.call(document.querySelectorAll("main p"), function (p) { return p.textContent.trim() === "0.0"; });
    if (zero) {
      var ov = zero.parentElement && zero.parentElement.parentElement;
      if (ov) ov.classList.add("jh-hide");
      var wrap = ov && ov.parentElement && ov.parentElement.parentElement;
      if (wrap && wrap.children[1]) wrap.children[1].classList.add("jh-hide");
      Array.prototype.forEach.call(document.querySelectorAll("main a"), function (a) {
        if (/مشاهدة التقييمات|View reviews/i.test(a.textContent) && a.parentElement) a.parentElement.classList.add("jh-hide");
      });
    }
    /* تسمية زر المفضلة */
    if (AR) Array.prototype.forEach.call(document.querySelectorAll('[aria-label="Add to wishlist"]'), function (b) { b.setAttribute("aria-label", "أضف إلى المفضلة"); });
  }

  function watchCta() {
    var H = document.documentElement, tick = false;
    function upd() {
      tick = false;
      var s = document.getElementById("sticky-cta");
      var on = false;
      if (s && getComputedStyle(s).display !== "none") {
        var r = s.getBoundingClientRect();
        on = r.height > 0 && r.top < window.innerHeight - 4;
        if (on) H.style.setProperty("--jh-cta-h", Math.round(window.innerHeight - r.top) + "px");
      }
      H.classList.toggle("jh-cta-on", on);
    }
    function q() { if (!tick) { tick = true; requestAnimationFrame(upd); } }
    window.addEventListener("scroll", q, { passive: true });
    window.addEventListener("resize", q);
    setInterval(q, 800);
    q();
  }


  /* ===== بانر صفحات الأقسام: صورة بتدرج أخضر أنيق، أو لوحة زجاجية برسمة القسم ===== */
  var CH_MAP = { "1691311": "outdoor", "1691312": "indoor", "1691316": "pots", "1720718": "seating", "1691313": "tools", "1720703": "solar", "1758715": "soil", "1693499": "design", "1691315": "pesticide" };
  var CHCSS =
    "main>section.jh-chero{position:relative!important;isolation:isolate;margin:14px clamp(12px,4.2vw,64px) 0!important;border-radius:28px!important;overflow:hidden!important;min-height:220px!important;padding:26px clamp(22px,5vw,60px)!important;display:flex!important;align-items:center!important;box-shadow:0 22px 50px -26px rgba(10,46,26,.35);border:1px solid rgba(255,255,255,.6)}" +
    "main>section.jh-chero .theme-container{width:100%!important;max-width:none!important;padding:0!important;margin:0!important;position:relative;z-index:2}" +
    "main>section.jh-chero .theme-container>div{max-width:560px!important;gap:8px!important}" +
    ".jh-ch-eb{display:inline-flex;align-items:center;gap:10px;font-size:12.5px;font-weight:700;letter-spacing:.04em;color:#C8E89A}" +
    ".jh-ch-eb:before{content:'';width:26px;height:1.5px;background:currentColor;opacity:.8}" +
    "main>section.jh-chero h1{font-size:clamp(24px,2.7vw,36px)!important;line-height:1.25!important;font-weight:800!important;letter-spacing:0!important;margin:0!important}" +
    "main>section.jh-chero p{font-size:clamp(14px,1.15vw,16.5px)!important;line-height:1.8!important;margin:0!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}" +
    /* نسخة الصورة */
    "main>section.jh-chero-img .absolute.inset-0.-z-10{z-index:0!important}" +
    "main>section.jh-chero-img img{transform:scale(1.03);transition:transform 6s ease}" +
    "main>section.jh-chero-img:hover img{transform:scale(1.07)}" +
    "main>section.jh-chero-img .bg-white\\/20{background:linear-gradient(to left,rgba(8,38,22,.86) 0%,rgba(10,46,26,.62) 38%,rgba(10,46,26,.18) 70%,rgba(10,46,26,0) 100%)!important;z-index:1!important}" +
    "[dir=ltr] main>section.jh-chero-img .bg-white\\/20{background:linear-gradient(to right,rgba(8,38,22,.86) 0%,rgba(10,46,26,.62) 38%,rgba(10,46,26,.18) 70%,rgba(10,46,26,0) 100%)!important}" +
    "main>section.jh-chero-img h1{color:#fff!important;text-shadow:0 2px 18px rgba(0,0,0,.25)}" +
    "main>section.jh-chero-img p{color:rgba(255,255,255,.9)!important}" +
    /* نسخة بدون صورة */
    "main>section.jh-chero-plain{background:radial-gradient(120% 140% at 85% 0%,#FFFFFF 0%,#F2F8EC 45%,#E2EFD6 100%)!important;border:1px solid rgba(19,79,41,.10)}" +
    "main>section.jh-chero-plain .jh-ch-eb{color:#6E8F3E}" +
    "main>section.jh-chero-plain h1{color:#0F3D22!important}" +
    "main>section.jh-chero-plain p{color:#4B5D50!important}" +
    ".jh-ch-art{position:absolute;z-index:1;inset-inline-end:clamp(16px,6vw,90px);top:50%;transform:translateY(-50%);width:clamp(110px,13vw,175px);aspect-ratio:1;pointer-events:none;--s:#14432A;--a:#A9CB7A;--g:#B49A70}" +
    ".jh-ch-art:before{content:'';position:absolute;inset:-8%;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0%,rgba(255,255,255,.4) 55%,rgba(255,255,255,0) 72%)}" +
    ".jh-ch-art svg{position:relative;width:100%;height:100%;overflow:visible}" +
    ".jh-ch-art .l{fill:none;stroke:var(--s);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}" +
    ".jh-ch-art .v{fill:none;stroke:var(--s);stroke-width:.9;stroke-linecap:round;opacity:.7}" +
    ".jh-ch-art .a{fill:var(--a);fill-opacity:.55;stroke:none}" +
    ".jh-ch-art .g{fill:none;stroke:var(--g);stroke-width:1.4;stroke-linecap:round}" +
    ".jh-ch-art .gd{fill:var(--g)}" +
    /* شريط التنقل تحت البانر */
    "main>section.jh-chero+section nav[aria-label],main>section.jh-chero~* ol{font-size:13px}" +
    "@media(min-width:768px) and (max-width:1100px){main>section.jh-chero{min-height:200px!important}.jh-ch-art{width:130px}}" +
    "@media(max-width:767px){" +
      "main>section.jh-chero{margin:10px 12px 0!important;border-radius:22px!important;min-height:175px!important;padding:18px 18px!important;align-items:flex-end!important}" +
      "main>section.jh-chero-img .bg-white\\/20,[dir=ltr] main>section.jh-chero-img .bg-white\\/20{background:linear-gradient(to top,rgba(8,38,22,.9) 0%,rgba(10,46,26,.6) 45%,rgba(10,46,26,.1) 100%)!important}" +
      "main>section.jh-chero-plain{align-items:center!important;min-height:140px!important}" +
      "main>section.jh-chero-plain .theme-container>div{max-width:64%!important}" +
      ".jh-ch-art{width:92px;inset-inline-end:8px;opacity:.9}" +
      "main>section.jh-chero p{-webkit-line-clamp:2}" +
    "}";

  function catHero() {
    var m = location.pathname.match(/\/categories\/(\d+)/);
    if (!m) return;
    var h = document.querySelector("main h1");
    var sec = h && h.closest("section");
    if (!sec || sec.parentElement !== document.querySelector("main") || sec.classList.contains("jh-chero")) return;
    if (!document.getElementById("jh-chcss")) {
      var st = document.createElement("style"); st.id = "jh-chcss"; st.textContent = CHCSS; document.head.appendChild(st);
    }
    var hasImg = !!sec.querySelector("img");
    sec.classList.add("jh-chero", hasImg ? "jh-chero-img" : "jh-chero-plain");
    var en = /^en/i.test(document.documentElement.lang || "");
    var eb = document.createElement("span"); eb.className = "jh-ch-eb";
    eb.textContent = en ? "Shop by category" : "تسوّق حسب القسم";
    h.parentElement.insertBefore(eb, h);
    var art = window.__JARSS_ART || {};
    var k = CH_MAP[m[1]];
    if (!hasImg && k && art[k]) {
      var w = document.createElement("div"); w.className = "jh-ch-art"; w.setAttribute("aria-hidden", "true");
      w.innerHTML = '<svg viewBox="0 0 96 96">' + art[k] + "</svg>";
      sec.appendChild(w);
    }
  }
  /* ===== منتجات عرض السعر (سعرها 0): زر واحد «اطلب عرض سعر» بدل السعر والسلة ===== */
  var QWA = "966555680472";
  function isZero(t) { t = String(t || "").replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 0x660; }).replace(/[^\d.,]/g, ""); return t !== "" && parseFloat(t.replace(",", ".")) === 0; }
  function qEn() { return document.documentElement.lang === "en" || /^\/en(-[a-z]{2})?\//.test(location.pathname); }
  function quoteCss() {
    if (document.getElementById("jh-quote-css")) return;
    var st = document.createElement("style"); st.id = "jh-quote-css";
    st.textContent =
      "html.jh-qp #product-form .flex.flex-col.gap-3.pt-2>*:not(.jh-qbox),html.jh-qp #product-form>.grid,html.jh-qp #product-form tamara-widget,html.jh-qp #sticky-cta,html.jh-qp #header p.text-lg.font-semibold{display:none!important}" +
      ".jh-qbox{display:flex;flex-direction:column;gap:10px}" +
      ".jh-qprice{font-size:15px;font-weight:600;color:#135029;display:flex;align-items:center;gap:8px}.jh-qprice:before{content:'';width:8px;height:8px;border-radius:50%;background:#B49A70}" +
      ".jh-qbtn{display:flex!important;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:12px 22px;border-radius:14px;background:linear-gradient(135deg,#135029,#0D3820);color:#fff!important;font-weight:700;font-size:16px;text-decoration:none!important;box-shadow:0 10px 26px rgba(19,80,41,.22);transition:transform .2s,box-shadow .2s}.jh-qbtn:hover{transform:translateY(-1px);box-shadow:0 14px 30px rgba(19,80,41,.28)}.jh-qbtn svg{width:22px;height:22px;flex:none}" +
      ".jh-qnote{font-size:13px;color:#4B5D50;margin:0;line-height:1.7}" +
      "[data-product-card].jh-qc .jh-qtag{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:#4B5D50}[data-product-card].jh-qc .jh-qtag:before{content:'';width:6px;height:6px;border-radius:50%;background:#B49A70}" +
      "[data-product-card].jh-qc .jh-qhide{display:none!important}" +
      ".jh-qcbtn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:42px;padding:8px 14px;border-radius:12px;background:#135029;color:#fff!important;font-weight:700;font-size:14px;text-decoration:none!important;transition:background .2s}.jh-qcbtn:hover{background:#0D3820}.jh-qcbtn svg{width:18px;height:18px;flex:none}";
    document.head.appendChild(st);
  }
  var WA_IC = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.82 3 3 8.75 3 15.85c0 2.52.74 4.98 2.14 7.09L3 29l6.25-2.06a13.1 13.1 0 0 0 6.75 1.86C23.18 28.8 29 23.05 29 15.95 29 8.85 23.18 3 16 3zm0 23.55c-2.04 0-4.04-.55-5.77-1.59l-.42-.25-3.71 1.22 1.21-3.6-.27-.44a10.66 10.66 0 0 1-1.64-5.74C5.4 10.3 10.15 5.6 16 5.6s10.6 4.7 10.6 10.35c0 5.75-4.75 10.6-10.6 10.6zm5.82-7.96c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.74.16-.21.32-.84 1.04-1.03 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.11-.22.05-.4-.03-.56-.08-.16-.74-1.75-1.02-2.4-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.56.08-.86.4-.3.32-1.12 1.1-1.12 2.69s1.15 3.12 1.31 3.34c.16.21 2.26 3.43 5.47 4.8.76.32 1.35.52 1.81.67.76.24 1.45.2 1.99.12.61-.09 1.9-.77 2.17-1.52.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37z"/></svg>';
  function quoteProduct() {
    var pr = document.querySelector("#header p.text-lg.font-semibold"), form = document.getElementById("product-form");
    if (!pr || !form || !isZero(pr.textContent)) return;
    quoteCss(); document.documentElement.classList.add("jh-qp");
    var area = form.querySelector(".flex.flex-col.gap-3.pt-2");
    if (!area || area.querySelector(".jh-qbox")) return;
    var en = qEn(), name = ((document.querySelector("#header h1") || {}).textContent || "").trim();
    var msg = en ? "Hello JARSS Gardens, I would like a quotation for: " + name + "\n" + location.href : "السلام عليكم، أرغب بعرض سعر لـ: " + name + "\n" + location.href;
    var box = document.createElement("div"); box.className = "jh-qbox";
    box.innerHTML = '<span class="jh-qprice">' + (en ? "Price on request" : "السعر حسب الطلب") + "</span>" +
      '<a class="jh-qbtn" target="_blank" rel="noopener" href="https://wa.me/' + QWA + "?text=" + encodeURIComponent(msg) + '">' + WA_IC + (en ? "Request a quote" : "اطلب عرض سعر") + "</a>" +
      '<p class="jh-qnote">' + (en ? "Tell us about your space on WhatsApp and we'll send a tailored quote." : "تواصل معنا على واتساب، ونرسل لك عرض سعر يناسب مساحتك واحتياجك.") + "</p>";
    area.insertBefore(box, area.firstChild);
  }
  /* ===== منتجات عليها شارة «اطلب عرض سعر» (مثل شجرة الزيتون): زر واتساب بدل «أعلمني عند التوفر» و«غير متوفر» ===== */
  var QB_SLUGS = ["olive-tree"];
  var QB_RE = /^\s*(اطلب عرض سعر|Request a quote|Request quote)\s*$/i;
  function qbMsg(name, en) {
    return en ? "Hello, I would like a quotation for " + name + ".\nSize: ...\nQuantity: ...\nLocation: ..."
              : "السلام عليكم، أبي عرض سعر " + name + ".\nالحجم: ...\nالكمية: ...\nالموقع: ...";
  }
  function qbHasBadge(root) {
    return [].some.call(root.querySelectorAll("span,div,p,small,b,strong"), function (e) {
      return !e.closest(".jh-qbox,.jh-qbbox,.jh-qcbtn,.jh-qbtn") && e.children.length === 0 && QB_RE.test(e.textContent);
    });
  }
  function qbCss() {
    if (document.getElementById("jh-qb-css")) return;
    var st = document.createElement("style"); st.id = "jh-qb-css";
    st.textContent = ".jh-qbh{display:none!important}" +
      ".jh-qbbox{display:flex;flex-direction:column;gap:10px;margin:6px 0 4px}" +
      ".jh-qbbox .jh-qbtn{width:100%}" +
      ".jh-qbbox .jh-qnote{text-align:center}";
    document.head.appendChild(st);
  }
  function quoteBadgeProduct() {
    var m = location.pathname.match(/\/products\/([^\/?#]+)/); if (!m) return;
    var form = document.getElementById("product-form"), head = document.getElementById("header");
    var scope = document.querySelector("main") || document.body;
    var slug = decodeURIComponent(m[1]);
    if (QB_SLUGS.indexOf(slug) < 0 && !qbHasBadge(head || scope)) return;
    if (!form) return;
    quoteCss(); qbCss(); document.documentElement.classList.add("jh-qb");
    var en = qEn(), name = ((document.querySelector("#header h1") || document.querySelector("h1") || {}).textContent || "").trim();
    var zones = [form, head, document.getElementById("sticky-cta")].filter(Boolean);
    zones.forEach(function (z) {
      [].forEach.call(z.querySelectorAll("button,a,span,p,div,small"), function (e) {
        if (e.closest(".jh-qbbox")) return;
        var t = (e.textContent || "").trim();
        if (/^(button|a)$/i.test(e.tagName) && /أعلمني|أبلغني|Notify me|Notify when/i.test(t)) { e.classList.add("jh-qbh"); return; }
        if (e.children.length === 0 && t.length < 30 && /^(غير متوفر|غير متاح|نفدت الكمية|نفد من المخزون|Out of stock|Sold out|Unavailable)$/i.test(t)) e.classList.add("jh-qbh");
      });
      [].forEach.call(z.querySelectorAll("input[type=email],input[type=tel]"), function (i) { var w = i.closest("form:not(#product-form),div"); if (w && w !== form && w.querySelectorAll("input").length <= 2 && /أعلمني|توفر|Notify/i.test(w.textContent)) w.classList.add("jh-qbh"); });
    });
    var sc = document.getElementById("sticky-cta"); if (sc) sc.classList.add("jh-qbh");
    if (form.querySelector(".jh-qbbox")) return;
    var box = document.createElement("div"); box.className = "jh-qbbox";
    box.innerHTML = '<a class="jh-qbtn" target="_blank" rel="noopener" href="https://wa.me/' + QWA + "?text=" + encodeURIComponent(qbMsg(name, en)) + '">' + WA_IC + (en ? "Request a quote on WhatsApp" : "اطلب عرض سعر عبر واتساب") + "</a>" +
      '<p class="jh-qnote">' + (en ? "Prices depend on size, age and quantity. Send us your requirements and we'll quote you." : "السعر حسب الحجم والعمر والكمية. أرسل لنا طلبك ونرسل لك عرض السعر.") + "</p>";
    var area = form.querySelector(".flex.flex-col.gap-3.pt-2");
    if (area) area.insertBefore(box, area.firstChild); else form.appendChild(box);
  }
  function quoteCards() {
    var cards = document.querySelectorAll("[data-product-card]:not(.jh-qc-done)");
    if (!cards.length) return;
    var en = qEn();
    cards.forEach(function (c) {
      var body = c.children[1], pr = body && body.querySelector(":scope>p.text-foreground");
      if (!pr) return;
      if (!pr.textContent.trim()) return;
      c.classList.add("jh-qc-done");
      if (!isZero(pr.textContent)) {
        if (!qbHasBadge(c)) return;
        quoteCss(); qbCss();
        c.querySelectorAll("span,div,p,small").forEach(function (b) { var t = b.textContent.trim(); if (b.children.length === 0 && t.length < 30 && /^(غير متوفر|نفدت الكمية|Out of stock|Sold out)$/i.test(t)) b.classList.add("jh-qbh"); });
        var nb = [].filter.call(c.querySelectorAll("button"), function (b) { return /أعلمني|Notify/i.test(b.textContent); });
        nb.forEach(function (b) { b.classList.add("jh-qbh"); });
        if (!c.querySelector(".jh-qcbtn")) {
          var q = document.createElement("a"); q.className = "jh-qcbtn"; q.target = "_blank"; q.rel = "noopener";
          q.href = "https://wa.me/" + QWA + "?text=" + encodeURIComponent(qbMsg(((c.querySelector("h3") || {}).textContent || "").trim(), en));
          q.innerHTML = WA_IC + (en ? "Request a quote" : "اطلب عرض سعر");
          if (nb[0] && nb[0].parentNode) nb[0].parentNode.insertBefore(q, nb[0]); else body.appendChild(q);
        }
        return;
      }
      quoteCss(); c.classList.add("jh-qc");
      pr.innerHTML = '<span class="jh-qtag">' + (en ? "Price on request" : "السعر حسب الطلب") + "</span>";
      c.querySelectorAll(".absolute span, .absolute div").forEach(function (b) { if (/غير متوفر|نفد|Out of stock|Sold out/i.test(b.textContent) && b.textContent.length < 30) b.classList.add("jh-qhide"); });
      var nm = ((c.querySelector("h3") || {}).textContent || "").trim(), href = ((c.querySelector("h3 a") || c.querySelector("a")) || {}).href || location.href;
      var btns = [].filter.call(c.querySelectorAll("button"), function (b) { return /أعلمني|أضف للسلة|Notify|Add to cart/i.test(b.textContent); });
      btns.forEach(function (b) { b.classList.add("jh-qhide"); });
      if (!c.querySelector(".jh-qcbtn")) {
        var a = document.createElement("a"); a.className = "jh-qcbtn"; a.target = "_blank"; a.rel = "noopener";
        a.href = "https://wa.me/" + QWA + "?text=" + encodeURIComponent((en ? "Hello JARSS Gardens, I would like a quotation for: " : "السلام عليكم، أرغب بعرض سعر لـ: ") + nm + "\n" + href);
        a.innerHTML = WA_IC + (en ? "Request a quote" : "اطلب عرض سعر");
        if (btns[0] && btns[0].parentNode) btns[0].parentNode.insertBefore(a, btns[0]); else body.appendChild(a);
      }
    });
  }
  onReady(function () {
    try {
      quoteProduct(); quoteBadgeProduct(); quoteCards();
      var k = 0, iv = setInterval(function () { try { quoteProduct(); quoteBadgeProduct(); quoteCards(); } catch (e) {} if (++k > 10) clearInterval(iv); }, 600);
      if (window.MutationObserver) { var mt; new MutationObserver(function () { clearTimeout(mt); mt = setTimeout(function () { try { quoteCards(); } catch (e) {} }, 250); }).observe(document.body, { childList: true, subtree: true }); }
    } catch (e) {}
  });

  /* ===== نشرة جارسس البريدية: قسم اشتراك أعلى الفوتر في كل الصفحات ===== */
  var NL_EP = "https://71d2b586.sibforms.com/serve/MUIFAF9HghHUh_mfq1oYr-KLlMMPRD0JUidhWtpweV3_3gIO_9LiATfiOEDYZr65Hlgxtm0QYEQmH9_GrAXBXXsPKWp1_5FBsQW8ZrGB6ZDKpcOIpKDTlmTu3X45QyvGwmujkwRzwX9vmm2cIZMuIglTepN7MfOc2i3N57CJLY-JplTv0-cxnQ3TRVxtlwbZIZGM_1BFSef2BLMfYw==";
  function newsletter() {
    if (document.getElementById("jh-nl")) return;
    var path = location.pathname;
    if (/\/(cart|checkout|account|auth|login|orders)(\/|$)/.test(path) || /\/pages\/((jarss-)?profile|business-services)\/?$/.test(path)) return;
    var ft = document.querySelector("footer");
    if (!ft || !ft.parentNode) return;
    var en = qEn(), art = (window.__JARSS_ART || {}).leaf || (window.__JARSS_ART || {}).indoor || "";
    var T = en ? {
      k: "JARSS Newsletter", h: "Garden care tips & offers, first", p: "Seasonal plant-care tips, new arrivals and exclusive offers, straight to your inbox. No spam, unsubscribe anytime.",
      ph: "Your email", nm: "Name (optional)", b: "Subscribe", c: 'I agree to receive JARSS Gardens emails and can unsubscribe anytime. I have read the <a href="/pages/privacy-policy">privacy policy</a>.', cr: "Please tick the consent box to subscribe.",
      ok: "Thanks! Check your inbox to confirm your subscription.", al: "You're already subscribed. Thank you!", er: "Please enter a valid email.", fx: "Something went wrong. Please try again."
    } : {
      k: "نشرة جارسس", h: "نصائح العناية والعروض، أولاً بأول", p: "نصائح موسمية للعناية بنباتاتك، وجديد المنتجات، وعروض حصرية توصلك على بريدك. بدون إزعاج، وتقدر تلغي اشتراكك متى ما تبي.",
      ph: "بريدك الإلكتروني", nm: "الاسم (اختياري)", b: "اشترك", c: 'أوافق على استلام رسائل حدائق جارسس، وأقدر ألغي اشتراكي متى ما أبي. وقرأت <a href="/pages/privacy-policy">سياسة الخصوصية</a>.', cr: "فعّل خانة الموافقة عشان نكمل اشتراكك.",
      ok: "شكراً! راجع بريدك لتأكيد اشتراكك.", al: "أنت مشترك من قبل، شكراً لك!", er: "اكتب بريد إلكتروني صحيح.", fx: "صار خطأ بسيط، جرّب مرة ثانية."
    };
    if (!document.getElementById("jh-nl-css")) {
      var st = document.createElement("style"); st.id = "jh-nl-css";
      st.textContent =
        "#jh-nl{padding:clamp(28px,5vw,56px) 16px clamp(30px,5vw,60px)}" +
        "#jh-nl .in{position:relative;max-width:1160px;margin:0 auto;display:grid;grid-template-columns:1fr;gap:22px;align-items:center;padding:clamp(24px,4vw,44px);border-radius:28px;overflow:hidden;background:linear-gradient(135deg,rgba(255,255,255,.78),rgba(232,241,229,.62));border:1px solid rgba(19,80,41,.12);box-shadow:0 18px 50px rgba(13,56,32,.08);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}" +
        "#jh-nl .in:before{content:'';position:absolute;inset:0 0 auto;height:3px;background:linear-gradient(90deg,transparent,#B49A70,#135029,#B49A70,transparent);opacity:.7}" +
        "#jh-nl .art{position:absolute;inset-inline-end:-18px;bottom:-26px;width:170px;opacity:.16;pointer-events:none}" +
        "#jh-nl .art .l,#jh-nl .art .v,#jh-nl .art .g{fill:none;stroke:#135029;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}#jh-nl .art .a{fill:#135029;fill-opacity:.35}" +
        "#jh-nl .tx{position:relative}#jh-nl .k{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:#8C6A2F;letter-spacing:.04em}#jh-nl .k:before{content:'';width:22px;height:1px;background:#B49A70}" +
        "#jh-nl h2{margin:8px 0 8px;font-size:clamp(21px,2.6vw,30px);line-height:1.45;font-weight:800;color:#12261A}" +
        "#jh-nl p.d{margin:0;font-size:14.5px;line-height:1.9;color:#4B5D50;max-width:520px}" +
        "#jh-nl form{position:relative;display:flex;flex-direction:column;gap:10px}" +
        "#jh-nl .row{display:flex;gap:8px;flex-wrap:wrap}" +
        "#jh-nl input[type=text]{flex:1 1 150px}#jh-nl input[type=email]{flex:2 1 220px}#jh-nl input[type=email],#jh-nl input[type=text]{min-width:0;height:52px;padding:0 16px;border-radius:14px;border:1px solid rgba(19,80,41,.18);background:rgba(255,255,255,.9);font:inherit;font-size:15px;color:#12261A;outline:none;transition:border-color .2s,box-shadow .2s}" +
        "#jh-nl input:focus{border-color:#135029;box-shadow:0 0 0 4px rgba(19,80,41,.1)}" +
        "#jh-nl button{flex:0 0 auto;height:52px;padding:0 26px;border:0;border-radius:14px;background:linear-gradient(135deg,#135029,#0D3820);color:#fff;font:inherit;font-weight:700;font-size:15px;cursor:pointer;box-shadow:0 10px 24px rgba(19,80,41,.22);transition:transform .2s}#jh-nl button:hover{transform:translateY(-1px)}#jh-nl button[disabled]{opacity:.6;cursor:default}" +
        "#jh-nl form>input[type=text]{flex:none;width:100%;box-sizing:border-box}#jh-nl .row input{box-sizing:border-box}" +
        "#jh-nl .c{margin:0;display:flex;align-items:flex-start;gap:8px;font-size:12.5px;line-height:1.7;color:#4B5D50;cursor:pointer}#jh-nl .c input{flex:none;width:17px;height:17px;margin-top:3px;accent-color:#135029}#jh-nl .c a{color:#135029;text-decoration:underline}" +
        "#jh-nl .msg{margin:0;font-size:13.5px;font-weight:600;min-height:1.2em}#jh-nl .msg.ok{color:#135029}#jh-nl .msg.er{color:#A33A2B}" +
        "#jh-nl .hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}" +
        "@media(max-width:599px){#jh-nl button{width:100%}#jh-nl .art{width:120px}}" +
        "@media(min-width:900px){#jh-nl .in{grid-template-columns:1fr 1.05fr;gap:40px}}";
      document.head.appendChild(st);
    }
    var sec = document.createElement("section"); sec.id = "jh-nl"; sec.setAttribute("aria-labelledby", "jh-nl-h");
    sec.innerHTML = '<div class="in">' + (art ? '<svg class="art" viewBox="0 0 96 96" aria-hidden="true">' + art + "</svg>" : "") +
      '<div class="tx"><span class="k">' + T.k + '</span><h2 id="jh-nl-h">' + T.h + '</h2><p class="d">' + T.p + "</p></div>" +
      '<form novalidate><div class="row"><input type="email" name="email" required autocomplete="email" inputmode="email" placeholder="' + T.ph + '" aria-label="' + T.ph + '">' +
      '<button type="submit">' + T.b + "</button></div>" +
      '<input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<label class="c"><input type="checkbox" name="optin" required> <span>' + T.c + '</span></label><p class="msg" role="status" aria-live="polite"></p></form></div>';
    ft.parentNode.insertBefore(sec, ft);
    var f = sec.querySelector("form"), msg = sec.querySelector(".msg"), btn = sec.querySelector("button"), t0 = Date.now();
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var em = f.email.value.trim();
      msg.className = "msg";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { msg.className = "msg er"; msg.textContent = T.er; f.email.focus(); return; }
      if (!f.optin.checked) { msg.className = "msg er"; msg.textContent = T.cr; return; }
      if (f.website.value || Date.now() - t0 < 1500) { msg.className = "msg ok"; msg.textContent = T.ok; return; }
      btn.disabled = true;
      var body = new URLSearchParams({ EMAIL: em, OPT_IN: "1", email_address_check: "", locale: en ? "en" : "ar" });
      fetch(NL_EP, { method: "POST", mode: "no-cors", body: body }).then(function () { msg.className = "msg ok"; msg.textContent = T.ok; f.reset(); })
        .catch(function () { msg.className = "msg er"; msg.textContent = T.fx; }).then(function () { btn.disabled = false; });
    });
  }
  onReady(function () { try { newsletter(); setTimeout(newsletter, 1500); } catch (e) {} });

  /* خطوط الملف التعريفي لصفحة الشركات */
  onReady(function () { try {
    if (!/\/pages\/business-services\/?$/.test(location.pathname) || document.getElementById("jh-bizfonts")) return;
    var l = document.createElement("link"); l.id = "jh-bizfonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap";
    document.head.appendChild(l);
  } catch (e) {} });

  /* ===== صفحة الشركات: شريط علوي وغلاف ومعرض بطريقة الملف التعريفي ===== */
  function bizChrome() {
    return; /* v24: صفحة الشركات صارت تُبنى بمحرك البروفايل (profile.js) */
    if (!/\/pages\/business-services\/?$/.test(location.pathname)) return;
    var biz = document.getElementById("jarss-biz"); if (!biz) return;
    var H = document.documentElement; H.classList.add("jb-on");
    var en = qEn();
    if (!document.getElementById("jb-bar")) {
      var logo = (document.querySelector("header.bg-secondary img") || {}).src || "https://media.zid.store/a29fce74-bdef-4bca-8da6-1f15d7cca6a1/4469c90c-65ab-44c3-88af-a1920e751e25.svg";
      var bar = document.createElement("div"); bar.id = "jb-bar";
      bar.innerHTML = '<a class="lg" href="/" aria-label="' + (en ? "JARSS Gardens home" : "الصفحة الرئيسية لحدائق جارسس") + '"><img src="' + logo + '" alt=""></a>' +
        '<div class="bx"><a class="l2" href="/">' + (en ? "Store" : "المتجر") + '</a><a class="l2" href="/categories">' + (en ? "Categories" : "الأقسام") + '</a>' +
        '<a class="cta" href="#jz-quote"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 5h16v11H8l-4 4z"/></svg>' + (en ? "Request a quote" : "اطلب عرض سعر") + "</a></div>";
      document.body.appendChild(bar);
      var pr = document.createElement("div"); pr.id = "jb-prog"; document.body.appendChild(pr);
      var tick = function () { var y = scrollY, m = document.documentElement.scrollHeight - innerHeight; bar.classList.toggle("sc", y > 40); pr.style.width = (m > 0 ? Math.min(100, y / m * 100) : 0) + "%"; };
      addEventListener("scroll", tick, { passive: true }); tick();
    }
    /* تسطيح الحاويات فوق الصفحة وإخفاء ما يسبقها، بنفس طريقة البروفايل */
    var mainEl = document.querySelector("main"), n = biz;
    while (n && n.parentElement && n !== mainEl) {
      var p = n.parentElement;
      [].forEach.call(p.children, function (c) {
        if (c === n || /^(SCRIPT|STYLE|LINK|NOSCRIPT)$/.test(c.tagName) || /^(jb-|jz-|jarss-)/.test(c.id || "")) return;
        if (c.compareDocumentPosition(n) & 4) c.classList.add("jb-hide");
      });
      if (p !== mainEl && p !== document.body) p.classList.add("jb-flat");
      n = p;
    }
    var hero = document.getElementById("jz-hero");
    if (hero) {
      if (!hero.querySelector(".jb-frame")) { var fr = document.createElement("span"); fr.className = "jb-frame"; hero.appendChild(fr); }
      H.style.setProperty("--jb-off", "0px");
    }
    var gal = document.querySelector("#jz-gsec .jz-gal");
    if (gal) {
      [].forEach.call(gal.querySelectorAll(".jz-pj"), function (b, i) {
        if (b.querySelector(".jb-cap")) return;
        var c = document.createElement("span"); c.className = "jb-cap";
        c.innerHTML = "<span>" + (en ? "Landscaping · Riyadh" : "تنسيق حدائق · الرياض") + "</span><b>" + String(i + 1).padStart(2, "0") + "</b>";
        b.appendChild(c);
      });
      if (!gal.parentNode.querySelector(".jb-hint")) { var ht = document.createElement("div"); ht.className = "jb-hint"; ht.textContent = en ? "Swipe to see more" : "اسحب لمشاهدة المزيد"; gal.parentNode.insertBefore(ht, gal.nextSibling); }
    }
  }
  onReady(function () { try { bizChrome(); setTimeout(bizChrome, 800); setTimeout(bizChrome, 2000); } catch (e) {} });

  onReady(function () { try { catHero(); setTimeout(catHero, 1200); } catch (e) {} });

  /* ===== صفحة جميع الأقسام: بانر أخضر فاخر + وصف لكل قسم + ختام تواصل ===== */
  var CP_DESC = {
    outdoor: ["أشجار وشجيرات تتحمل أجواء الرياض", "Trees and shrubs for Riyadh's climate"],
    indoor: ["نباتات زينة للمنازل والمكاتب", "Ornamental plants for homes and offices"],
    pots: ["أحواض وأصص بمقاسات وألوان متعددة", "Planters and pots in many sizes"],
    seating: ["جلسات خارجية مريحة لحديقتك", "Comfortable outdoor seating"],
    tools: ["أدوات ومستلزمات العناية اليومية", "Everyday plant-care tools"],
    solar: ["إضاءة ذكية بالطاقة الشمسية", "Smart solar-powered lighting"],
    soil: ["تربة وأسمدة لنمو صحي", "Soil and fertilizers for healthy growth"],
    design: ["تنسيق وتنفيذ وصيانة باحتراف", "Professional landscaping, build and care"],
    pesticide: ["حماية نباتاتك من الآفات", "Protect your plants from pests"]
  };
  var CPCSS =
    "html.jz-cats main>section.jz-cat-banner.jh-cb{position:relative!important;isolation:isolate;overflow:hidden!important;margin:14px clamp(12px,4.2vw,64px) 0!important;padding:26px clamp(22px,4.5vw,52px)!important;min-height:170px;border-radius:24px!important;display:flex!important;align-items:center!important;" +
      "background:radial-gradient(120% 150% at 90% 0%,#FFFFFF 0%,#F2F8EC 48%,#E3EFD7 100%)!important;box-shadow:0 18px 40px -28px rgba(13,56,32,.35)!important;border:1px solid rgba(19,79,41,.10)!important}" +
    "html.jz-cats .jh-cb .theme-container{position:relative;z-index:2;width:100%!important;max-width:none!important;padding:0!important;margin:0!important}" +
    "html.jz-cats .jh-cb .jz-cat-bhead{align-items:flex-start!important;text-align:start!important;gap:6px!important;max-width:560px}" +
    "html.jz-cats .jh-cb .jz-cat-title{color:#0F3D22!important;text-align:start!important;font-size:clamp(24px,2.6vw,34px)!important;line-height:1.3!important}" +
    "html.jz-cats .jh-cb .jz-cat-title::after{display:none!important}" +
    "html.jz-cats .jh-cb .jz-cat-bhead p{color:#4B5D50!important;text-align:start!important;font-size:clamp(13.5px,1.1vw,15.5px)!important;line-height:1.8!important}" +
    ".jh-cb-eb{display:inline-flex;align-items:center;gap:10px;font-size:12px;font-weight:700;letter-spacing:.04em;color:#6E8F3E}" +
    ".jh-cb-eb:before{content:'';width:22px;height:1.5px;background:currentColor;opacity:.8}" +
    ".jh-cb-art{position:absolute;z-index:1;inset-inline-end:clamp(14px,5vw,70px);top:50%;transform:translateY(-50%);width:clamp(96px,11vw,150px);aspect-ratio:1;pointer-events:none;--s:#14432A;--a:#A9CB7A;--g:#B49A70}" +
    ".jh-cb-art:before{content:'';position:absolute;inset:-10%;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95) 0%,rgba(255,255,255,.35) 55%,rgba(255,255,255,0) 72%)}" +
    ".jh-cb-art svg{position:relative;width:100%;height:100%;overflow:visible}" +
    ".jh-cb-art .l{fill:none;stroke:var(--s);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}" +
    ".jh-cb-art .v{fill:none;stroke:var(--s);stroke-width:.9;opacity:.7}" +
    ".jh-cb-art .a{fill:var(--a);fill-opacity:.55}" +
    ".jh-cb-art .g{fill:none;stroke:var(--g);stroke-width:1.4}.jh-cb-art .gd{fill:var(--g)}" +
    "html.jz-cats .jz-cat-crumb{margin-top:10px!important;padding-top:4px!important}" +
    /* شبكة: آخر صف في المنتصف */
    "html.jz-cats main section .grid.jh-cgrid2.jh-cgrid2{grid-template-columns:repeat(10,minmax(0,1fr))!important;gap:20px!important}" +
    "html.jz-cats main section .grid.jh-cgrid2.jh-cgrid2>a{grid-column:span 2!important}" +
    "html.jz-cats main section .grid.jh-cgrid2.jh-cgrid2>a:nth-child(6):nth-last-child(4){grid-column:2/span 2!important}" +
    ".jh-cdesc{display:block;margin-top:4px;font-size:12.5px;line-height:1.6;color:#5B6E64;text-align:center;font-weight:500}" +
    /* ختام */
    ".jh-cend{margin:8px clamp(12px,4.2vw,64px) 40px;padding:26px clamp(20px,4vw,44px);border-radius:24px;display:flex;align-items:center;justify-content:space-between;gap:18px;flex-wrap:wrap;" +
      "background:linear-gradient(160deg,rgba(255,255,255,.9),rgba(255,255,255,.66));border:1px solid rgba(255,255,255,.95);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:0 22px 46px -30px rgba(13,56,32,.35)}" +
    ".jh-cend b{display:block;font-size:clamp(18px,1.8vw,22px);color:#0F3D22;font-weight:800}" +
    ".jh-cend p{margin:4px 0 0;font-size:13.5px;color:#5B6E64}" +
    ".jh-cend .jh-cbtns{display:flex;gap:10px;flex-wrap:wrap}" +
    ".jh-cend a{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:46px;padding:0 20px;border-radius:999px;font-size:14px;font-weight:700;text-decoration:none!important;transition:transform .25s ease,box-shadow .25s ease}" +
    ".jh-cend a:hover{transform:translateY(-2px)}" +
    ".jh-cend a.p{background:#134F29;color:#fff!important;box-shadow:0 12px 24px -14px rgba(19,79,41,.7)}" +
    ".jh-cend a.s{background:#fff;color:#134F29!important;border:1px solid rgba(19,80,41,.18)}" +
    ".jh-cend svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}" +
    "@media(min-width:768px) and (max-width:1100px){html.jz-cats main section .grid.jh-cgrid2.jh-cgrid2{grid-template-columns:repeat(3,minmax(0,1fr))!important}html.jz-cats main section .grid.jh-cgrid2.jh-cgrid2>a,html.jz-cats main section .grid.jh-cgrid2.jh-cgrid2>a:nth-child(6):nth-last-child(4){grid-column:auto!important}.jh-cb-art{width:120px}}" +
    "@media(max-width:767px){" +
      "html.jz-cats main>section.jz-cat-banner.jh-cb{margin:10px 12px 0!important;padding:18px 18px!important;min-height:0;border-radius:20px!important}" +
      "html.jz-cats .jh-cb .jz-cat-bhead{max-width:70%}" +
      ".jh-cb-art{width:78px;inset-inline-end:10px}" +
      "html.jz-cats main section .grid.jh-cgrid2.jh-cgrid2{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:12px!important}" +
      "html.jz-cats main section .grid.jh-cgrid2.jh-cgrid2>a,html.jz-cats main section .grid.jh-cgrid2.jh-cgrid2>a:nth-child(6):nth-last-child(4){grid-column:span 2!important}" +
      "html.jz-cats main section .grid.jh-cgrid2.jh-cgrid2>a:last-child:nth-child(odd){grid-column:2/span 2!important}" +
      ".jh-cdesc{font-size:11.5px}" +
      ".jh-cend{margin:4px 12px 28px;padding:20px 18px;flex-direction:column;align-items:stretch;text-align:center}" +
      ".jh-cend .jh-cbtns{display:grid;grid-template-columns:1fr 1fr}" +
      ".jh-cend a{padding:0 12px;font-size:13px}" +
    "}";

  function catsPage() {
    var H = document.documentElement;
    if (!/^(\/[a-z]{2}(-[a-z]{2})?)?\/categories\/?$/.test(location.pathname)) return;
    var b = document.querySelector("main>section.jz-cat-banner");
    var g = document.querySelector(".grid > a[href*='/categories/']");
    g = g && g.parentElement;
    if (!b || !g || b.classList.contains("jh-cb")) return;
    var en = /^en/i.test(H.lang || "");
    if (!document.getElementById("jh-cpcss")) {
      var st = document.createElement("style"); st.id = "jh-cpcss"; st.textContent = CPCSS; document.head.appendChild(st);
    }
    b.classList.add("jh-cb");
    var head = b.querySelector(".jz-cat-bhead"), title = b.querySelector(".jz-cat-title");
    if (head && title) {
      var eb = document.createElement("span"); eb.className = "jh-cb-eb";
      eb.textContent = en ? "JARSS Gardens store" : "متجر حدائق جارسس";
      head.insertBefore(eb, title);
      var p = head.querySelector("p");
      if (p) p.textContent = en ? "Everything your garden needs, in one place." : "كل ما تحتاجه حديقتك في مكان واحد.";
    }
    var art = window.__JARSS_ART || {};
    if (art.indoor) {
      var w = document.createElement("div"); w.className = "jh-cb-art"; w.setAttribute("aria-hidden", "true");
      w.innerHTML = '<svg viewBox="0 0 96 96">' + art.indoor + "</svg>"; b.appendChild(w);
    }
    g.classList.add("jh-cgrid2");
    Array.prototype.forEach.call(g.children, function (a) {
      var k = a.getAttribute("data-jz-cat"), h = a.querySelector("h3");
      if (!k || !h || !CP_DESC[k] || a.querySelector(".jh-cdesc")) return;
      var d = document.createElement("span"); d.className = "jh-cdesc"; d.textContent = CP_DESC[k][en ? 1 : 0];
      h.insertAdjacentElement("afterend", d);
    });
    var sec = g.closest("section");
    if (sec && !document.querySelector(".jh-cend")) {
      var pre = en ? "/en" : "";
      var wa = "https://wa.me/966555680472";
      var e = document.createElement("div"); e.className = "jh-cend"; e.setAttribute("dir", en ? "ltr" : "rtl");
      e.innerHTML = "<div><b>" + (en ? "Can't find what you need?" : "ما لقيت اللي تبحث عنه؟") + "</b><p>" +
        (en ? "Tell us and our team will help you choose, or request a quote for your project." : "كلّمنا ويساعدك فريقنا في الاختيار، أو اطلب عرض سعر لمشروعك.") + "</p></div>" +
        '<div class="jh-cbtns"><a class="p" href="' + wa + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>' + (en ? "WhatsApp us" : "تواصل واتساب") + "</a>" +
        '<a class="s" href="' + pre + '/pages/business-services#jz-quote">' + (en ? "Request a quote" : "اطلب عرض سعر") + "</a></div>";
      sec.insertAdjacentElement("afterend", e);
    }
  }
  onReady(function () { try { catsPage(); setTimeout(catsPage, 900); setTimeout(catsPage, 2000); } catch (e) {} });


  /* ===== قائمة الجوال: لمسة خفيفة (أيقونة صغيرة لكل رابط + رابط الشركات) ===== */
  var MNCSS =
    "#mobile-drawer a.jh-mi-a{display:flex!important;align-items:center!important;gap:12px!important}" +
    ".jh-mi{flex:none;width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(160deg,var(--t1,#F4F8EC),var(--t2,#E4EED6));box-shadow:inset 0 0 0 1px rgba(19,80,41,.07);--s:#14432A;--a:#A9CB7A;--g:#B49A70;color:#135029}" +
    ".jh-mi svg{width:24px;height:24px;overflow:visible}" +
    ".jh-mi .l{fill:none;stroke:var(--s);stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}" +
    ".jh-mi .v{fill:none;stroke:var(--s);stroke-width:1.3;opacity:.6}" +
    ".jh-mi .a{fill:var(--a);fill-opacity:.7}" +
    ".jh-mi .g{fill:none;stroke:var(--g);stroke-width:2.2}.jh-mi .gd{fill:var(--g)}" +
    ".jh-mi.ln{background:rgba(255,255,255,.9)}" +
    ".jh-mi.ln svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}" +
    ".jh-mi[data-k=outdoor]{--t1:#F1F7E6;--t2:#DDEBC8;--a:#9CC46B}.jh-mi[data-k=pots]{--t1:#EEF6F0;--t2:#D9EADF;--a:#93C7AC}" +
    ".jh-mi[data-k=seating]{--t1:#F6F5E8;--t2:#E9E8CF;--a:#CFC78C}.jh-mi[data-k=solar]{--t1:#F8F9E1;--t2:#EDF3B8;--a:#E3EE80}" +
    ".jh-mi[data-k=design]{--t1:#ECF5F3;--t2:#D5E9E5;--a:#86C7BA}.jh-mi[data-k=soil]{--t1:#EFF5E8;--t2:#DAE8CB;--a:#8FB27C}" +
    "#mobile-drawer a.jh-mi-a.jh-on{color:#135029!important;font-weight:700!important;background:rgba(19,80,41,.05)!important}" +
    "#mobile-drawer a.jh-mbiz{color:#135029!important;font-weight:700!important}" +
    "#mobile-drawer a.jh-mbiz .jh-mi{background:#134F29;color:#D7F171;box-shadow:none}";

  function mobileNav() {
    var list = document.querySelector("#mobile-drawer .flex.h-full.flex-col.items-start > .flex.w-full.flex-col");
    if (!list || list.getAttribute("data-jh-mn")) return;
    var links = Array.prototype.slice.call(list.querySelectorAll(":scope > a"));
    if (links.length < 3) return;
    list.setAttribute("data-jh-mn", "1");
    if (!document.getElementById("jh-mncss")) {
      var st = document.createElement("style"); st.id = "jh-mncss"; st.textContent = MNCSS; document.head.appendChild(st);
    }
    var art = window.__JARSS_ART || {};
    var en = /^en/i.test(document.documentElement.lang || "");
    var strip = function (p) { return p.replace(/^\/[a-z]{2}(-[a-z]{2})?(?=\/)/, "").replace(/\/+$/, "") || "/"; };
    var here = strip(location.pathname);
    var LN = {
      home: '<path d="M3.5 11 12 4.5l8.5 6.5"/><path d="M5.5 9.8V20h13V9.8"/>',
      all: '<path d="M5 7h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8Z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
      cats: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
      biz: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18"/>'
    };
    links.forEach(function (a) {
      var p; try { p = strip(new URL(a.getAttribute("href"), location.origin).pathname); } catch (e) { return; }
      var m = p.match(/^\/categories\/(\d+)/), ic = null;
      if (m) { var k = CH_MAP[m[1]] || "leaf"; ic = '<i class="jh-mi" data-k="' + k + '" aria-hidden="true"><svg viewBox="0 0 96 96">' + (art[k] || art.leaf || "") + "</svg></i>"; }
      else if (p === "/") ic = '<i class="jh-mi ln" aria-hidden="true"><svg viewBox="0 0 24 24">' + LN.home + "</svg></i>";
      else if (p === "/products") ic = '<i class="jh-mi ln" aria-hidden="true"><svg viewBox="0 0 24 24">' + LN.all + "</svg></i>";
      else if (p === "/categories") ic = '<i class="jh-mi ln" aria-hidden="true"><svg viewBox="0 0 24 24">' + LN.cats + "</svg></i>";
      if (!ic) return;
      a.classList.add("jh-mi-a");
      a.insertAdjacentHTML("afterbegin", ic);
      if (p === here || (m && here.indexOf(p) === 0)) a.classList.add("jh-on");
    });
    var last = links[links.length - 1];
    var biz = document.createElement("a");
    biz.className = (last.className || "") + " jh-mi-a jh-mbiz";
    biz.classList.remove("jh-on");
    biz.href = (en ? "/en" : "") + "/pages/business-services";
    biz.innerHTML = '<i class="jh-mi ln" aria-hidden="true"><svg viewBox="0 0 24 24">' + LN.biz + "</svg></i>" + (en ? "Business &amp; projects services" : "خدمات الشركات والمشاريع");
    if (/business-services/.test(here)) biz.classList.add("jh-on");
    list.appendChild(biz);
  }
  onReady(function () {
    try {
      mobileNav();
      var dr = document.getElementById("mobile-drawer");
      if (dr) new MutationObserver(function () { try { mobileNav(); } catch (e) {} }).observe(dr, { childList: true, subtree: true });
      setTimeout(mobileNav, 1200);
    } catch (e) {}
  });
  onReady(function () {
    try {
      polish(); watchCta();
      var n = 0, iv = setInterval(function () { try { polish(); } catch (e) {} if (++n > 8) clearInterval(iv); }, 700);
    } catch (e) {}
  });

  /* الواجهة الإنجليزية: ترجمة العناصر المضافة والهيرو وصفحة الشركات */
  var I18N = {
 "حدائق جارسس | نباتات وأشجار وتنسيق وصيانة حدائق بالرياض": "JARSS Gardens | Plants, Trees, Landscaping and Garden Maintenance in Riyadh",
 "حدائق جارسس": "JARSS Gardens",
 "جمال الطبيعة يبدأ من هنا": "Nature's beauty starts here",
 "اكتشف منتجاتنا": "Explore our products",
 "جلسات الحدائق": "Garden Seating",
 "الرئيسية": "Home",
 "الأقسام": "Categories",
 "السلة": "Cart",
 "تواصل": "Contact",
 "حسابي": "Account",
 "التنقل السريع": "Quick navigation",
 "واتساب": "WhatsApp",
 "تواصل معنا مباشرة": "Chat with us directly",
 "خدمات الشركات والمشاريع": "Business & Project Services",
 "اطلب عرض سعر لمشروعك": "Request a quote for your project",
 "تواصل معنا عبر واتساب": "Contact us on WhatsApp",
 "بوابة المشاريع": "Projects Portal",
 "إغلاق بوابة المشاريع": "Close projects portal",
 "يسعدنا استقبال طلبات الشركات والمشاريع والتعاون.": "We welcome requests from companies, projects and partners.",
 "نوع العميل": "Client type",
 "اختر": "Select",
 "شركة": "Company",
 "مؤسسة": "Organization",
 "مطور عقاري": "Real estate developer",
 "فرد": "Individual",
 "أخرى": "Other",
 "الاسم": "Name",
 "اسم الشركة أو المؤسسة": "Company or organization name",
 "رقم الجوال": "Mobile number",
 "المدينة": "City",
 "الخدمة المطلوبة": "Required service",
 "اختر الخدمة": "Select a service",
 "تنسيق الحدائق": "Garden landscaping",
 "تنفيذ المشاريع الزراعية": "Landscape project installation",
 "توريد النباتات والأشجار": "Plant and tree supply",
 "أنظمة الري": "Irrigation systems",
 "صيانة الحدائق": "Garden maintenance",
 "تعاون تجاري": "Business partnership",
 "تفاصيل الطلب": "Request details",
 "إرسال الطلب عبر واتساب": "Send request via WhatsApp",
 "سياسة الخصوصية": "Privacy Policy",
 "100 إلى 300 م²": "100 to 300 m²",
 "1000 إلى 5000 م²": "1,000 to 5,000 m²",
 "300 إلى 1000 م²": "300 to 1,000 m²",
 "أخبرنا عن مشروعك": "Tell us about your project",
 "أدخل بريداً إلكترونياً صحيحاً": "Enter a valid email address",
 "أدخل رابطاً صحيحاً": "Enter a valid link",
 "أدخل رقم جوال سعودي صحيح": "Enter a valid Saudi mobile number",
 "أرسل الطلب": "Send request",
 "أرسل لنا تفاصيل مشروعك وسنكون سعداء بخدمتك. نراجع كل طلب بعناية ونتواصل معك خلال 3 أيام.": "Send us your project details and we'll be glad to help. We review every request carefully and get back to you within 3 days.",
 "أرض فضاء": "Empty land",
 "أسئلة قبل أن تبدأ": "Questions before you start",
 "أشجار كبيرة ومثمرة": "Large and fruit trees",
 "أصحاب الفلل والاستراحات": "Villa and rest house owners",
 "أفضل وقت للتواصل": "Best time to contact",
 "أقل من 10,000 ر.س": "Under SAR 10,000",
 "أقل من 100 م²": "Under 100 m²",
 "أكثر من 100,000 ر.س": "Over SAR 100,000",
 "أكثر من 5000 م²": "Over 5,000 m²",
 "أنظمة ري": "Irrigation",
 "أوافق على استخدام بياناتي للتواصل معي بخصوص هذا الطلب، وفق": "I agree to the use of my data to contact me about this request, in line with the",
 "أي وقت": "Any time",
 "إغلاق": "Close",
 "إنستغرام أو تيك توك": "Instagram or TikTok",
 "اتصال هاتفي": "Phone call",
 "اختر نوع المشروع": "Select project type",
 "اختيار النباتات": "Plant selection",
 "استراحة أو مزرعة": "Rest house or farm",
 "اطلب عرض سعر": "Request a quote",
 "الأسئلة الشائعة": "FAQ",
 "الاسم مطلوب": "Name is required",
 "الاهتمام بمتطلبات كل موقع وطبيعة الأعمال المطلوبة.": "Attention to each site's requirements and the nature of the work.",
 "البريد الإلكتروني": "Email",
 "التالي": "Next",
 "التحول بالصورة": "The transformation",
 "التراخيص والتوثيق": "Licenses & verification",
 "التنسيق والترتيب": "Landscaping",
 "التنفيذ": "Installation",
 "الحرص على تناسق عناصر المساحات الخضراء وجودة تنفيذها.": "Harmony across every green element and quality in execution.",
 "الحي أو الموقع (اختياري)": "District or location (optional)",
 "الخدمات المطلوبة": "Required services",
 "الرياض": "Riyadh",
 "السابق": "Back",
 "الشركات والمؤسسات": "Companies & organizations",
 "الشركة أو الجهة (اختياري)": "Company or entity (optional)",
 "العناية بالتفاصيل": "Attention to detail",
 "العناية بالمساحات الخضراء والنباتات والأشجار للمحافظة على مظهرها وجودتها.": "Caring for green spaces, plants and trees to keep them looking their best.",
 "العناية والصيانة": "Care & maintenance",
 "الفنادق ومرافق الضيافة": "Hotels & hospitality",
 "القطاعات التي نخدمها": "Sectors we serve",
 "المجمعات السكنية والتجارية": "Residential & commercial compounds",
 "المدينة مطلوبة": "City is required",
 "المساحة التقريبية": "Approximate area",
 "المستلزمات الزراعية": "Gardening supplies",
 "المشاريع الخاصة": "Private projects",
 "المشروع والموقع": "Project & site",
 "المطورون العقاريون": "Real estate developers",
 "الموافقة مطلوبة لإرسال الطلب": "Consent is required to send the request",
 "الموثوقية": "Reliability",
 "الميزانية التقريبية (اختياري)": "Approximate budget (optional)",
 "بحث في Google": "Google search",
 "بريد إلكتروني": "Email",
 "بعد الظهر": "Afternoon",
 "بيانات التواصل": "Contact details",
 "ترشيح من صديق أو عميل": "Referral from a friend or client",
 "تنسيق المساحات الخارجية وترتيب النباتات والعناصر الطبيعية بما يتناسب مع طبيعة الموقع واحتياجات المشروع.": "Landscaping outdoor spaces and arranging plants and natural elements to suit the site and the project's needs.",
 "تنسيق الحدائق": "Landscaping",
 "تنسيق، توريد، تنفيذ، وصيانة": "Landscaping, supply, installation and maintenance",
 "تصنع الفرق": "that make a difference",
 "تصنيف المشاريع": "Project categories",
 "تفاصيل إضافية": "Additional details",
 "تنفيذ": "Installation",
 "تنفيذ أعمال الزراعة والتنسيق للمواقع والمشاريع وفق متطلباتها ومخططاتها.": "Planting and landscaping works for sites and projects according to their requirements and plans.",
 "تنفيذ المساحات الخضراء": "Green space installation",
 "تنوع الخدمات": "Range of services",
 "تواصل عبر واتساب": "Chat on WhatsApp",
 "توريد": "Supply",
 "توريد النباتات والأشجار والشتلات والمنتجات الزراعية للمشاريع والمواقع المختلفة.": "Supplying plants, trees, seedlings and gardening products for projects and sites.",
 "توريد نباتات وأشجار": "Plant & tree supply",
 "توفير التربة والأسمدة والأدوات والمنتجات الزراعية اللازمة لأعمال الحدائق والمشاريع.": "Providing soil, fertilizers, tools and gardening products for gardens and projects.",
 "توفير وتنفيذ حلول الري المناسبة للحدائق والمساحات الزراعية، مع مراعاة كفاءة توزيع المياه.": "Supplying and installing suitable irrigation for gardens and planted areas, with efficient water distribution.",
 "حالة الموقع": "Site status",
 "حديقة قائمة تحتاج تطويراً": "Existing garden needing an upgrade",
 "حلول متكاملة": "Complete solutions",
 "حلول متكاملة لمساحاتك الخضراء": "Complete solutions for your green spaces",
 "خدمات التنسيق والتنفيذ مع أكثر من 120 منتجاً زراعياً في متجرنا لاحتياجات مشروعك.": "Landscaping and installation services, plus more than 120 gardening products in our store for your project.",
 "خدمات متنوعة تغطي احتياجات تنسيق الحدائق والمساحات الخضراء.": "A range of services covering landscaping and green space needs.",
 "خدماتنا": "Our services",
 "خلال 3 أشهر": "Within 3 months",
 "خلال شهر": "Within a month",
 "رابط صور أو مخطط (اختياري)": "Link to photos or plans (optional)",
 "رحلة مشروعك مع جارسس": "Your project journey with JARSS",
 "رسوم المعاينة 300 ريال، وتُخصم من قيمة العقد إذا تم التعاقد معنا. نوضح طريقة السداد بعد التواصل معك.": "The site visit fee is SAR 300, deducted from the contract value if you sign with us. We'll explain how to pay after we contact you.",
 "زرت المتجر أو مشروعاً لنا": "Visited our store or a project",
 "سابقة أعمالنا": "Our previous work",
 "شركات إدارة المرافق": "Facility management companies",
 "شركات المقاولات والإنشاءات": "Contracting & construction companies",
 "شريك واحد لمشروعك الأخضر": "One partner for your green project",
 "صباحاً": "Morning",
 "صيانة": "Maintenance",
 "طريقة العمل": "How we work",
 "طلب عرض سعر": "Quote request",
 "عبّئ نموذج الطلب أسفل الصفحة، أو تواصل معنا مباشرة عبر الواتساب وأرسل تفاصيل مشروعك.": "Fill in the request form at the bottom of the page, or message us on WhatsApp with your project details.",
 "عملاؤنا": "Our clients",
 "غير محدد": "Not specified",
 "غير محدد بعد": "Not decided yet",
 "فندق أو منتجع": "Hotel or resort",
 "فهم احتياجات المشاريع": "Understanding project needs",
 "في أقرب وقت": "As soon as possible",
 "في حدائق جارسس نقدم حلولًا متكاملة لتنسيق وتنفيذ وصيانة الحدائق والمساحات الخضراء، بدءًا من اختيار النباتات والأشجار المناسبة، وصولًا إلى تنفيذ الأعمال والعناية بها.": "At JARSS Gardens we provide complete solutions to landscape, install and maintain gardens and green spaces, from choosing the right plants and trees to carrying out the work and caring for it.",
 "فيلا أو منزل": "Villa or house",
 "قبل وبعد": "Before & after",
 "قصر": "Palace",
 "كلما كانت التفاصيل أوضح كان العرض أدق: نوع المشروع، الموقع، المساحة التقريبية، والخدمات المطلوبة. وإن توفرت صور أو مخططات فأرسلها لنا عبر الواتساب.": "The clearer the details, the more accurate the quote: project type, location, approximate area and required services. If you have photos or plans, send them to us on WhatsApp.",
 "كيف أطلب عرض سعر؟": "How do I request a quote?",
 "كيف عرفتنا؟ (اختياري)": "How did you hear about us? (optional)",
 "لا أحتاج معاينة": "No site visit needed",
 "لا أعرف": "I don't know",
 "لا تملأ هذا الحقل": "Leave this field empty",
 "لاحقاً": "Later",
 "لطلبات الأشجار الكبيرة والمثمرة، تواصل معنا عبر الواتساب للحصول على عرض السعر.": "For large and fruit trees, contact us on WhatsApp for a quote.",
 "للشركات والمشاريع": "For businesses & projects",
 "لماذا حدائق جارسس؟": "Why JARSS Gardens?",
 "مؤسسة أو جهة حكومية": "Organization or government entity",
 "ما الذي تتخيله للمكان؟ الأسلوب المفضل، عناصر خاصة، أي ملاحظات...": "What do you imagine for the space? Preferred style, special elements, any notes...",
 "ماذا أرسل لكم مع الطلب؟": "What should I send with the request?",
 "مبنى قائم، حديقة جديدة": "Existing building, new garden",
 "مبنى قيد الإنشاء": "Building under construction",
 "مجمع سكني أو تجاري": "Residential or commercial compound",
 "مرحلة تخطيط فقط": "Planning stage only",
 "مساءً": "Evening",
 "مستلزمات": "Supplies",
 "مستلزمات زراعية": "Gardening supplies",
 "مشاريع حدائق جارسس": "JARSS Gardens projects",
 "مشروع تطوير عقاري": "Real estate development",
 "معرض الصور": "Gallery",
 "مقهى أو مطعم": "Café or restaurant",
 "من 10,000 إلى 30,000 ر.س": "SAR 10,000 to 30,000",
 "من 30,000 إلى 100,000 ر.س": "SAR 30,000 to 100,000",
 "من الفكرة إلى التنفيذ": "From idea to installation",
 "موعد البدء المتوقع": "Expected start date",
 "نحدد النباتات والأشجار الأنسب لطبيعة الموقع ومتطلبات المشروع.": "We choose the plants and trees best suited to the site and the project.",
 "ننسّق المساحة ونرتّب عناصرها بما يحقق الجمال والتناسق.": "We landscape the space and arrange its elements for beauty and harmony.",
 "نصنع مساحات خضراء": "We create green spaces",
 "نطاق العمل والتوقيت": "Scope & timing",
 "نعتني بالمساحة لتحافظ على مظهرها وجودتها.": "We care for the space to keep it looking its best.",
 "نعم، أحتاج معاينة": "Yes, I need a site visit",
 "نعم، أحتاج معاينة (300 ريال تُخصم من قيمة العقد)": "Yes, I need a site visit (SAR 300, deducted from the contract)",
 "نعم، نخدم الشركات والمؤسسات، وكذلك أصحاب الفلل والاستراحات والمشاريع الخاصة.": "Yes. We serve companies and organizations, as well as villa and rest house owners and private projects.",
 "نعم، نقدم خدمات العناية بالمساحات الخضراء والنباتات والأشجار. تواصل معنا لمناقشة احتياج مشروعك.": "Yes. We offer care services for green spaces, plants and trees. Contact us to discuss your project's needs.",
 "نعمل مع الشركات والمطورين العقاريين والمؤسسات، ونقدم خدماتنا كذلك لأصحاب الفلل والاستراحات والمشاريع الخاصة، برؤية تجمع بين جمال التنسيق وجودة التنفيذ.": "We work with companies, real estate developers and organizations, and also serve villa and rest house owners and private projects, combining beautiful landscaping with quality installation.",
 "نفخر بهم": "Proud to work with",
 "نماذج من مشاريعنا": "Samples of our projects",
 "ننفذ أعمال الزراعة والتنسيق وفق المتطلبات والمخططات.": "We carry out planting and landscaping according to requirements and plans.",
 "نوع المشروع": "Project type",
 "هل تتعاملون مع الأفراد أيضًا؟": "Do you also work with individuals?",
 "هل تحتاج معاينة للموقع؟": "Do you need a site visit?",
 "هل تقدمون خدمة الصيانة بعد التنفيذ؟": "Do you offer maintenance after installation?",
 "وسيلة التواصل المفضلة": "Preferred contact method",
 "وصف المشروع": "Project description",
 "حصيلة أعمالنا": "Our track record",
 "مشروعاً أنجزناه بعناية": "projects delivered with care",
 "حدائق منازل خاصة": "private home gardens",
 "مقاهٍ وكوفيهات": "cafés",
 "حدائق قصور": "palace gardens",
 "شركاؤنا": "Our partners",
 "توثيق التجارة الإلكترونية": "E-commerce verification",
 "المركز السعودي للأعمال": "Saudi Business Center",
 "رقم التوثيق": "Verification no.",
 "سارٍ حتى": "Valid until",
 "سارية حتى": "Valid until",
 "موثّق": "Verified",
 "وثيقة عمل حر": "Freelance Document",
 "وزارة الموارد البشرية والتنمية الاجتماعية": "Ministry of Human Resources and Social Development",
 "رقم الوثيقة": "Document no.",
 "نطاق سعودي مسجّل": "Registered Saudi domain",
 "المركز السعودي لمعلومات الشبكة (SaudiNIC)": "Saudi Network Information Center (SaudiNIC)",
 "النطاق": "Domain",
 "مسجّل حتى": "Registered until",
 "الكل": "All",
 "قبل": "Before",
 "بعد": "After",
 "جارٍ الإرسال...": "Sending...",
 "تعذر إرسال الطلب. تواصل معنا عبر واتساب:": "We couldn't send your request. Contact us on WhatsApp:",
 "نرد على طلبك خلال 3 أيام، وسيصلك بريد تأكيد برقم الطلب.": "We reply within 3 days, and you'll receive a confirmation email with your request number.",
 "سيفتح الإرسال محادثة واتساب جاهزة بتفاصيل طلبك، ثم تضغط إرسال هناك.": "Sending opens a WhatsApp chat with your request details; just tap send there.",
 "فتحنا لك واتساب برسالة جاهزة. اضغط إرسال هناك لإكمال الطلب.": "We opened WhatsApp with a ready message. Tap send there to finish your request.",
 "اضغط الرابط التالي لإكمال الطلب عبر واتساب.": "Tap the link below to finish your request on WhatsApp.",
 "نعم": "Yes",
 "100 إلى 300 م2": "100 to 300 m²",
 "1000 إلى 5000 م2": "1,000 to 5,000 m²",
 "300 إلى 1000 م2": "300 to 1,000 m²",
 "أقل من 100 م2": "Under 100 m²",
 "أكثر من 5000 م2": "Over 5,000 m²",
 "ثقة نعتز بها": "Trusted by",
 "إلهام": "Inspiration",
 "أفكار لمساحات استثنائية": "Ideas for exceptional spaces"
};
  var TR_ROOTS = '[class*="aigc-garses-hero"],#jarss-bottom-nav,#jarss-contact-sheet,#jarss-business-contact,#jarss-biz,#jz-modal';
  function trText(k) {
    var v = I18N[k];
    if (v) return v;
    if (/^اكتشف عالم النباتات/.test(k)) return "Discover the world of plants, trees and gardening supplies, and enjoy complete garden landscaping and planting solutions crafted to suit your space.";
    var m = k.match(/^وصلنا طلبك رقم\s+(\S+?)\.?\s/);
    if (m) return "We received your request " + m[1] + ". We'll contact you within 3 days, and we've sent you a confirmation email.";
    return null;
  }
  function translate(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) {
      var s = n.nodeValue;
      if (!/[\u0600-\u06FF]/.test(s)) continue;
      var p = n.parentNode;
      if (p && /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)) continue;
      var v = trText(s.replace(/\s+/g, " ").trim());
      if (v) n.nodeValue = s.match(/^\s*/)[0] + v + s.match(/\s*$/)[0];
    }
    var ins = root.querySelectorAll("input[type=text],input:not([type])");
    for (var j = 0; j < ins.length; j++) if (ins[j].value === "الرياض") { ins[j].value = "Riyadh"; ins[j].setAttribute("value", "Riyadh"); }
    var els = root.querySelectorAll("[placeholder],[aria-label],[title],[alt]");
    for (var i = 0; i < els.length; i++) {
      ["placeholder", "aria-label", "title", "alt"].forEach(function (a) {
        var t = els[i].getAttribute(a);
        if (t && /[\u0600-\u06FF]/.test(t)) { var v = trText(t.trim()); if (v) els[i].setAttribute(a, v); }
      });
    }
  }
  function translateAll() {
    var rs = document.querySelectorAll(TR_ROOTS);
    for (var i = 0; i < rs.length; i++) translate(rs[i]);
    var biz = document.getElementById("jarss-biz");
    if (biz && biz.getAttribute("dir") !== "ltr") { biz.setAttribute("dir", "ltr"); biz.setAttribute("lang", "en"); }
  }
  var AR_LOGO = "https://media.zid.store/a29fce74-bdef-4bca-8da6-1f15d7cca6a1/4469c90c-65ab-44c3-88af-a1920e751e25.svg";
  function fixEnLogo() {
    var imgs = document.querySelectorAll("header a[href] img");
    for (var i = 0; i < imgs.length; i++) {
      var im = imgs[i];
      if (im.closest("ul") || im.getAttribute("data-jh-logo")) continue;
      im.setAttribute("data-jh-logo", "1");
      im.removeAttribute("srcset"); im.removeAttribute("sizes");
      im.src = AR_LOGO;
      var pic = im.closest("picture");
      if (pic) Array.prototype.forEach.call(pic.querySelectorAll("source"), function (so) { so.parentNode.removeChild(so); });
    }
  }
  function deepest(root, re) {
    var all = root.querySelectorAll("*"), hit = null;
    for (var i = 0; i < all.length; i++) {
      var e = all[i];
      if (/^(SCRIPT|STYLE|svg|path)$/i.test(e.tagName)) continue;
      if (re.test((e.textContent || "").replace(/\s+/g, " ").trim())) hit = e;
    }
    return hit;
  }
  function fixEnFooter() {
    var g = document.querySelector("footer .grid, #footer .grid");
    if (!g) return;
    var col1 = g.querySelector(":scope > .space-y-4");
    /* نبذة المتجر: نفس تركيب العربي (strong ثم فقرة) قبل «Follow us» */
    if (col1 && !col1.querySelector("[data-jh-about]")) {
      var fh = null, hs = col1.querySelectorAll("h3");
      for (var i = 0; i < hs.length; i++) if (/^follow us:?$/i.test(hs[i].textContent.trim())) fh = hs[i];
      if (fh) {
        var p1 = document.createElement("p"); p1.setAttribute("data-jh-about", "1");
        p1.innerHTML = "<strong>JARSS Gardens | حدائق جارسس</strong><br>";
        var p2 = document.createElement("p"); p2.setAttribute("data-jh-about", "2");
        p2.textContent = "A specialist store for gardening supplies and landscaping. We offer a complete range of plants, trees, seedlings and flowers, along with fertilizers, soil, irrigation systems and plant care supplies. Our goal is to provide trusted products and practical solutions that help our customers create more beautiful and sustainable green spaces.";
        col1.insertBefore(p1, fh); col1.insertBefore(p2, fh);
      }
    }
    /* روابط تهمك: عمود مستقل بنفس تركيب العربي بعد العمود الأول */
    if (col1 && !g.querySelector("[data-jh-fl]") && !g.querySelector('a[href*="/pages/terms-and-conditions"]')) {
      var box = document.createElement("div"); box.setAttribute("data-jh-fl", "1");
      var h = '<h3 class="text-foreground text-sm font-medium">Useful links:</h3><ul class="mt-4">';
      [["Complaints and Suggestions", "/pages/complaints-and-suggestions"], ["Terms and Conditions", "/pages/terms-and-conditions"], ["Privacy Policy", "/pages/privacy-policy"], ["Exchange and Return Policy", "/pages/refund-exchange-policy"]].forEach(function (l) {
        h += '<li class="py-2"><a class="text-foreground text-sm hover:underline" href="' + PRE + l[1] + '">' + l[0] + "</a></li>";
      });
      box.innerHTML = h + "</ul>";
      g.insertBefore(box, col1.nextSibling);
      /* العمود الثالث في العربي فاضي ومخفي بالتنسيق، فنحط مكانه عنصراً فاضياً حتى يبقى «Contact us» ظاهراً */
      var ph = document.createElement("div"); ph.setAttribute("data-jh-ph", "1"); ph.style.display = "none";
      g.insertBefore(ph, box.nextSibling);
    }
  }
  /* زر اللغة: ضغطة وحدة تبدّل العربي والإنجليزي عبر نافذة زد (MUI) بدون ما تظهر */
  function switchLanguage() {
    var target = EN ? "ar" : "en", root = document.documentElement, t0 = Date.now();
    root.classList.add("jh-lswitch");
    var done = function (ok) { if (!ok) root.classList.remove("jh-lswitch"); };
    var opened = false;
    (function openIt() {
      try { if (typeof window.zidOpenRegionSettingDialog === "function") { window.zidOpenRegionSettingDialog(); opened = true; } } catch (e) {}
      if (!opened) { if (Date.now() - t0 < 2500) return setTimeout(openIt, 250); return done(false); }
      step1();
    })();
    function step1() {
      var dlg = null, ps = document.querySelectorAll(".MuiDialog-paper");
      for (var i = 0; i < ps.length; i++) if (ps[i].querySelectorAll("[role=combobox]").length >= 2) dlg = ps[i];
      if (!dlg) { if (Date.now() - t0 < 3000) return setTimeout(step1, 60); return done(false); }
      var cb = dlg.querySelectorAll("[role=combobox]")[1];
      cb.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, button: 0 }));
      (function step2() {
        var o = document.querySelector('[role=option][data-value="' + target + '"]');
        if (!o) { if (Date.now() - t0 < 3500) return setTimeout(step2, 60); return done(false); }
        o.click();
        setTimeout(function () {
          var bs = dlg.querySelectorAll("button"), sv = null;
          for (var j = 0; j < bs.length; j++) if (/^(حفظ|save)$/i.test(bs[j].textContent.trim())) sv = bs[j];
          if (!sv) return done(false);
          sv.click(); done(true);
          setTimeout(function () { root.classList.remove("jh-lswitch"); }, 6000);
        }, 120);
      })();
    }
  }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest(".jh-lang,.jh-mlang");
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    switchLanguage();
  }, true);
  if (EN) {
    onReady(function () { try { fixEnLogo(); fixEnFooter(); setTimeout(function () { fixEnLogo(); fixEnFooter(); }, 1500); } catch (e) {} });
    var es = document.createElement("style");
    es.textContent = "#jarss-bottom-nav,#jarss-contact-sheet,#jarss-business-contact{direction:ltr!important}#jarss-contact-sheet .js-row{text-align:left!important}" +
      "header img[data-jh-logo]{width:auto!important;height:56px!important;max-height:none!important;object-fit:contain!important}@media(max-width:1023px){header img[data-jh-logo]{height:48px!important;max-width:130px!important}}" +
      "footer h3::after,#footer h3::after{left:0!important;right:auto!important}" +
      "header nav a,#mobile-drawer a{text-transform:capitalize}" +
      "#jarss-biz[dir=ltr]{direction:ltr;text-align:left}#jarss-biz[dir=ltr] .jz-tog{text-align:left!important}#jarss-biz[dir=ltr] .jz-ctl dd{text-align:left!important;direction:ltr!important}" +
      "#jarss-biz[dir=ltr] .jz-tag{right:auto!important;left:10px!important}#jarss-biz[dir=ltr] .jz-ar svg,#jarss-biz[dir=ltr] .jz-btn svg{transform:scaleX(-1)}";
    (document.head || document.documentElement).appendChild(es);
    onReady(function () {
      try {
        translateAll();
        var k = 0, iv = setInterval(function () { try { translateAll(); } catch (e) {} if (++k > 12) clearInterval(iv); }, 500);
        var q = false;
        new MutationObserver(function () {
          if (q) return; q = true;
          setTimeout(function () { q = false; try { translateAll(); } catch (e) {} }, 120);
        }).observe(document.body, { childList: true, subtree: true, characterData: true });
      } catch (e) {}
    });
  }

  /* صفحة الشركات: شريط «نفخر بهم» أفقي متحرك مهما كانت تنسيقات الثيم */
  function forceBizMarquee() {
    var mq = document.querySelector("#jarss-biz .jz-mq");
    if (!mq) return false;
    var imp = function (el, props) { for (var k in props) el.style.setProperty(k, props[k], "important"); };
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    imp(mq, { display: "block", overflow: reduce ? "auto" : "hidden", "min-height": "0", padding: "18px 0", direction: "ltr" });
    var t = mq.querySelector(".jz-mqt");
    if (t) imp(t, { display: "flex", "flex-direction": "row", "flex-wrap": "nowrap", width: "max-content", "min-height": "0", padding: "0", background: "none", animation: reduce ? "none" : "jzMq 38s linear infinite" });
    Array.prototype.forEach.call(mq.querySelectorAll(".jz-mqg"), function (g) {
      imp(g, { display: "flex", "flex-direction": "row", "flex-wrap": "nowrap", "align-items": "center", gap: "14px", "padding": "0 14px 0 0", "min-height": "0", background: "none", flex: "0 0 auto" });
    });
    Array.prototype.forEach.call(mq.querySelectorAll(".jz-mqi"), function (i) {
      imp(i, { flex: "0 0 auto", width: innerWidth < 640 ? "150px" : "210px", height: innerWidth < 640 ? "80px" : "100px", "min-height": "0", margin: "0" });
    });
    if (!document.getElementById("jh-mqk")) {
      var k = document.createElement("style"); k.id = "jh-mqk";
      k.textContent = "@keyframes jzMq{from{transform:translateX(0)}to{transform:translateX(-50%)}}";
      document.head.appendChild(k);
    }
    return true;
  }
  if (/\/pages\/business-services/.test(path)) {
    onReady(function () {
      var n = 0, t = setInterval(function () { try { if (forceBizMarquee() || ++n > 40) clearInterval(t); } catch (e) { clearInterval(t); } }, 250);
    });
  }

  var isHomePath = /^\/([a-z]{2}(-[a-z]{2})?\/?)?$/i.test(path);
  if (!isHomePath && !document.querySelector('[class*="aigc-garses-hero"]')) {
    if (document.readyState !== "loading") return;
    var waitHome = true;
  }

  var BIZ = PRE + "/pages/business-services";
  var WA = "https://wa.me/966555680472?text=" + encodeURIComponent(EN
    ? "Hello JARSS Gardens, I'd like to ask about a garden project."
    : "السلام عليكم، أرغب بالاستفسار عن مشروع تنسيق حديقة مع حدائق جارسس.");

  var I = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>',
    layers: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/></svg>',
    sprout: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>',
    droplets: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    wa: '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C8.82 3 3 8.75 3 15.85c0 2.52.74 4.98 2.14 7.09L3 29l6.25-2.06a13.1 13.1 0 0 0 6.75 1.86h.01C23.18 28.8 29 23.05 29 15.95 29 8.85 23.18 3 16 3zm0 23.55c-2.04 0-4.04-.55-5.77-1.59l-.42-.25-3.71 1.22 1.21-3.6-.27-.44a10.66 10.66 0 0 1-1.64-5.74C5.4 10.3 10.15 5.6 16 5.6s10.6 4.7 10.6 10.35c0 5.75-4.75 10.6-10.6 10.6zm5.82-7.96c-.32-.16-1.9-.94-2.2-1.04-.3-.11-.52-.16-.74.16-.21.32-.84 1.04-1.03 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.61-1.9-1.8-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.19.21-.32.32-.53.11-.22.05-.4-.03-.56-.08-.16-.74-1.75-1.02-2.4-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.56.08-.86.4-.3.32-1.12 1.1-1.12 2.69s1.15 3.12 1.31 3.34c.16.21 2.26 3.43 5.47 4.8.76.32 1.35.52 1.81.67.76.24 1.45.2 1.99.12.61-.09 1.9-.77 2.17-1.52.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37z"/></svg>'
  };
  function arrowLink(text, href, extra) {
    return '<a class="jh-lk' + (extra || "") + '" href="' + href + '"><span>' + text + '</span><span class="jh-ar">' + I.arrow + "</span></a>";
  }

  var T = EN ? {
    alt: "A JARSS Gardens project",
    aEb: "JARSS Gardens", aH: "A garden worthy of <em>your space</em>",
    aSub: "From a home courtyard to a company headquarters or a palace, we landscape, plant and care for your green space.",
    cards: [
      ["Homes & individuals", "Curated plants, planters and tools, delivered ready to bring your home to life.", "Shop now", PRE + "/categories/", "indoor", "sand"],
      ["Companies & facilities", "Landscaping, installation and maintenance for entrances, offices and outdoor areas.", "Business services", BIZ, "design", "sage"],
      ["Palaces & private estates", "Complete landscaping, from the first idea to the last plant, supervised by our team.", "Request a quote", BIZ + "#jz-quote", "outdoor", "night"]
    ],
    cEb: "Shop by category", cH: "Everything your <em>garden</em> needs", cAll: "All categories",
    pEb: "JARSS store", pH: "Store <em>picks</em>", pAll: "View all products",
    wEb: "Our experience", wH: "From our <em>founder's experience</em>",
    wSub: "Home gardens, palaces and cafés delivered before the store launched, with care to the final touch.", wAll: "Business services",
    stats: [[14, "+", "projects before the store launched"], [8, "", "private home gardens"], [4, "", "cafés"], [2, "", "palace gardens"]],
    svcT: "What we deliver",
    svc: [["layers", "Landscaping"], ["sprout", "Plant and tree supply"], ["droplets", "Irrigation systems"], ["sun", "Outdoor lighting"], ["wrench", "Ongoing maintenance"]],
    tEb: "Partners we're proud of", tH: "They stood by us <em>and supported our launch</em>",
    sEb: "How we work", sH: "From idea <em>to garden</em>",
    steps: [
      ["pin", "Site visit", "We visit your site and understand your needs. The fee is <b>SAR 300</b>, deducted from the contract."],
      ["layers", "Concept", "We plan the space and choose plants that suit the place and the climate."],
      ["sprout", "Installation", "Planting, irrigation, lighting and finishing, supervised by our team."],
      ["droplets", "Care", "We look after your garden after handover with a maintenance plan that suits you."]
    ],
    xEb: "Your next project", xH: "Let's create a green space <em>you're proud of</em>",
    xSub: "Tell us about your space, and our team will get back to you within 3 days.",
    x1: "Request a quote", x2: "Chat on WhatsApp"
  } : {
    alt: "من مشاريع حدائق جارسس",
    aEb: "حدائق جارسس", aH: "حديقة تليق <em>بمكانك</em>",
    aSub: "من فناء المنزل إلى مقر الشركة والقصر، ننسّق المساحة الخضراء ونزرعها ونعتني بها.",
    cards: [
      ["للمنازل والأفراد", "نباتات مختارة وأحواض وأدوات، تصلك جاهزة لتمنح بيتك الحياة.", "تسوّق الآن", PRE + "/categories/", "indoor", "sand"],
      ["للشركات والمنشآت", "تنسيق وتنفيذ وصيانة للمداخل والمكاتب والمساحات الخارجية.", "خدمات الشركات", BIZ, "design", "sage"],
      ["للقصور والمشاريع الخاصة", "لاندسكيب متكامل من الفكرة إلى آخر نبتة، بإشراف فريقنا.", "اطلب عرض سعر", BIZ + "#jz-quote", "outdoor", "night"]
    ],
    cEb: "تسوّق حسب القسم", cH: "كل ما تحتاجه <em>حديقتك</em>", cAll: "جميع الأقسام",
    pEb: "متجر جارسس", pH: "مختارات <em>المتجر</em>", pAll: "عرض كل المنتجات",
    wEb: "خبرتنا", wH: "من خبرة <em>مؤسس جارسس</em>",
    wSub: "حدائق منازل وقصور ومقاهٍ نُفّذت قبل انطلاق المتجر، بعناية حتى آخر لمسة.", wAll: "خدمات الشركات",
    stats: [[14, "+", "مشروعاً قبل انطلاق المتجر"], [8, "", "حدائق منازل خاصة"], [4, "", "مقاهٍ وكوفيهات"], [2, "", "حدائق قصور"]],
    svcT: "ما نقدّمه",
    svc: [["layers", "تنسيق الحدائق"], ["sprout", "توريد النباتات والأشجار"], ["droplets", "أنظمة الري"], ["sun", "الإنارة الخارجية"], ["wrench", "الصيانة الدورية"]],
    tEb: "شركاء نفخر بهم", tH: "جهات وقفت معنا <em>ودعمت انطلاقتنا</em>",
    sEb: "كيف نعمل", sH: "من الفكرة <em>إلى الحديقة</em>",
    steps: [
      ["pin", "المعاينة", "نزور موقعك ونفهم احتياجك. رسومها <b>300 ريال</b> تُخصم من قيمة العقد."],
      ["layers", "التصوّر", "نضع تصوراً للمساحة ونختار نباتات تناسب المكان والمناخ."],
      ["sprout", "التنفيذ", "زراعة وتجهيز الري والإنارة والتشطيبات بإشراف فريقنا."],
      ["droplets", "العناية", "نتابع حديقتك بعد التسليم بخطة صيانة تناسبك."]
    ],
    xEb: "مشروعك القادم", xH: "لنصنع معاً مساحة خضراء <em>تفخر بها</em>",
    xSub: "أخبرنا عن مساحتك، ويتواصل معك فريقنا خلال 3 أيام.",
    x1: "اطلب عرض سعر", x2: "تواصل عبر واتساب"
  };

  var CATS = [
    ["indoor", "1691312/indoor-plants", "النباتات الداخلية", "Indoor Plants"],
    ["outdoor", "1691311/outdoor-plants", "النباتات الخارجية", "Outdoor Plants"],
    ["pots", "1691316/planters", "الأحواض", "Planters"],
    ["seating", "1720718/garden-seating", "جلسات الحدائق", "Garden Seating"],
    ["solar", "1720703/solar-garden-lights", "إنارة بالطاقة الشمسية", "Solar Garden Lights"],
    ["soil", "1758715/fertilizers-and-soil", "الأسمدة والتربة", "Fertilizers & Soil"]
  ];

  function head(eb, h, sub, center) {
    return '<header class="jh-hd jh-rv' + (center ? " jh-c" : "") + '"><span class="jh-eb">' + eb + '</span><h2 class="jh-h2">' + h + "</h2>" +
      (sub ? '<p class="jh-sub">' + sub + "</p>" : "") + "</header>";
  }

  var AUD_IC = [
    '<path d="M3.5 11.2 12 4.5l8.5 6.7"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5.2h4V20"/><path d="M16.6 6.6V4.8h1.8v3.2"/>',
    '<path d="M3 20.5h18"/><rect x="5" y="3.5" width="9" height="17" rx="1"/><path d="M14 9h4.2a.8.8 0 0 1 .8.8v10.7"/><path d="M8 7.5h3M8 11h3M8 14.5h3"/><path d="M16.5 13h0M16.5 16.5h0"/>',
    '<path d="M2.5 20.5h19"/><path d="M12 2.8v2"/><path d="M8.3 9.2a3.7 3.7 0 0 1 7.4 0"/><path d="M7.5 20.5V9.2h9v11.3"/><path d="M10.5 20.5v-3.2a1.5 1.5 0 0 1 3 0v3.2"/><path d="M3.8 20.5v-8l1.85-1.6 1.85 1.6M20.2 20.5v-8l-1.85-1.6-1.85 1.6"/>'
  ];
  function topHTML() {
    var art = window.__JARSS_ART || {};
    var cards = T.cards.map(function (c, i) {
      return '<a class="jh-card jh-rv" data-tone="' + c[5] + '" style="--dl:' + (i * 0.12) + 's" href="' + c[3] + '">' +
        '<span class="jh-cn">0' + (i + 1) + '</span><span class="jh-ci" aria-hidden="true"><svg viewBox="0 0 24 24">' + AUD_IC[i] + '</svg></span><span class="jh-rule"></span>' +
        '<span class="jh-ct">' + c[0] + '</span><span class="jh-cd">' + c[1] + "</span>" +
        '<span class="jh-lk"><span>' + c[2] + '</span><span class="jh-ar">' + I.arrow + "</span></span></a>";
    }).join("");
    var cats = CATS.map(function (c, i) {
      var svg = art[c[0]] || art.leaf || "";
      return '<a class="jh-cat jh-rv" style="--dl:' + (i * 0.06) + 's" data-k="' + c[0] + '" href="' + PRE + "/categories/" + c[1] + '">' +
        '<span class="jh-tile">' + (svg ? '<svg class="jh-art" viewBox="0 0 96 96" aria-hidden="true">' + svg + "</svg>" : "") + "</span>" +
        "<b>" + (EN ? c[3] : c[2]) + "</b></a>";
    }).join("");
    return '<section class="jh-sec jh-aud"><div class="jh-in">' + head(T.aEb, T.aH, T.aSub, true) +
      '<div class="jh-aud-row">' + cards + '</div><div class="jh-dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div></div></section>' +
      '<section class="jh-sec jh-cats"><div class="jh-in"><div class="jh-row">' + head(T.cEb, T.cH) + arrowLink(T.cAll, PRE + "/categories/", " jh-rv") + "</div>" +
      '<div class="jh-cgrid">' + cats + "</div></div></section>" +
      '<div class="jh-ph" hidden><div class="jh-in"><div class="jh-row">' + head(T.pEb, T.pH) + arrowLink(T.pAll, PRE + "/products/", " jh-rv") + '</div><div class="jh-pstrip" hidden></div></div></div>';
  }

  function bottomHTML() {
    var art = window.__JARSS_ART || {};
    var stats = T.stats.map(function (s) {
      return '<div class="jh-st"><b><span data-n="' + s[0] + '">' + s[0] + "</span>" + (s[1] ? "<i>" + s[1] + "</i>" : "") + "</b><span>" + s[2] + "</span></div>";
    }).join("");
    var mos = T.svc.map(function (v) { return '<span class="jh-pill">' + I[v[0]] + "<span>" + v[1] + "</span></span>"; }).join("");
    var logos = (window.__JZ && window.__JZ.LOGOS) || [];
    var trust = "";
    if (logos.length) {
      var item = function (l, dup) {
        return '<span class="jh-mqi"' + (dup ? ' aria-hidden="true"' : "") + ' style="--k:' + (l.k || 44) + '"><img src="' + l.src + '" alt="' + (dup ? "" : String(l.name || "").replace(/"/g, "&quot;")) +
          '" width="' + (l.w || 200) + '" height="' + (l.h || 100) + '" loading="lazy" decoding="async"></span>';
      };
      var row = logos.map(function (l) { return item(l, false); }).join("");
      var dup = logos.map(function (l) { return item(l, true); }).join("");
      trust = '<section class="jh-sec jh-trust"><div class="jh-in">' + head(T.tEb, T.tH, "", true) +
        '<div class="jh-mq jh-rv"><div class="jh-mqt"><div class="jh-mqg">' + row + '</div><div class="jh-mqg" aria-hidden="true">' + dup + "</div></div></div></div></section>";
    }
    var steps = T.steps.map(function (s, i) {
      return '<div class="jh-step jh-rv" style="--dl:' + (i * 0.1) + 's"><span class="jh-sn">0' + (i + 1) + '</span><span class="jh-sic">' + I[s[0]] + "</span><h3>" + s[1] + "</h3><p>" + s[2] + "</p></div>";
    }).join("");
    return '<section class="jh-sec jh-works"><div class="jh-in"><div class="jh-dark"><div class="jh-row">' + head(T.wEb, T.wH, T.wSub) + arrowLink(T.wAll, BIZ, " jh-rv") + "</div>" +
      '<div class="jh-stats jh-rv">' + stats + '</div><div class="jh-svc jh-rv"><span class="jh-svc-t">' + T.svcT + '</span><div class="jh-pills">' + mos + "</div></div></div></div></section>" +
      trust +
      '<section class="jh-sec jh-steps"><div class="jh-in"><div class="jh-sand">' + head(T.sEb, T.sH, "", true) + '<div class="jh-sgrid">' + steps + "</div></div></div></section>" +
      '<section class="jh-sec jh-cta"><div class="jh-in"><div class="jh-band jh-rv">' + (art.outdoor ? '<svg class="jh-art jh-bart" viewBox="0 0 96 96" aria-hidden="true">' + art.outdoor + "</svg>" : "") +
      '<div class="jh-bx"><span class="jh-eb">' + T.xEb + '</span><h2 class="jh-h2">' + T.xH + '</h2><p class="jh-sub">' + T.xSub + "</p>" +
      '<div class="jh-btns"><a class="jh-btn jh-b1" href="' + BIZ + '#jz-quote">' + T.x1 + '</a><a class="jh-btn jh-b2" href="' + WA + '" target="_blank" rel="noopener">' + I.wa + T.x2 + "</a></div></div></div></div></section>";
  }

  /* البحث عن مكان الإدراج في الصفحة */
  var SKIP = "header,nav,footer,#mobile-drawer,dialog,[role=dialog],.jh,#jarss-bottom-nav,#jarss-business-contact";
  function firstProductLink() {
    var as = document.querySelectorAll('a[href*="/products/"]');
    for (var i = 0; i < as.length; i++) {
      var h = as[i].getAttribute("href") || "";
      if (!/\/products\/[^\/?#]+/.test(h)) continue;
      if (as[i].closest(SKIP)) continue;
      return as[i];
    }
    return null;
  }
  function lca(a, b) {
    var s = [];
    for (var n = a; n; n = n.parentElement) s.push(n);
    for (n = b; n; n = n.parentElement) if (s.indexOf(n) >= 0) return n;
    return null;
  }
  function childOf(anc, node) {
    while (node && node.parentElement !== anc) node = node.parentElement;
    return node;
  }
  function onlyChild(n) {
    var p = n.parentElement, c = 0;
    for (var k = 0; k < p.children.length; k++) if (!/^(STYLE|SCRIPT|LINK|TEMPLATE|NOSCRIPT)$/.test(p.children[k].tagName)) c++;
    return c === 1;
  }
  function productHeadingExists(sec, a) {
    if (!sec) return true;
    var href = a.getAttribute("href"), card = a;
    while (card.parentElement && card.parentElement !== sec) {
      var links = card.parentElement.querySelectorAll('a[href*="/products/"]'), same = true;
      for (var i = 0; i < links.length; i++) if (links[i].getAttribute("href") !== href) { same = false; break; }
      if (!same) break;
      card = card.parentElement;
    }
    var hs = sec.querySelectorAll("h1,h2,h3,h4");
    for (var j = 0; j < hs.length; j++) {
      if (card.contains(hs[j]) || hs[j].closest('a[href*="/products/"]')) continue;
      if (!hs[j].textContent.trim()) continue;
      if (hs[j].compareDocumentPosition(a) & 4) return true;
    }
    return false;
  }

  /* مختارات المتجر: شريط متحرك من منتجات زد نفسها */
  function priceOf(card) {
    var els = card.querySelectorAll("*"), best = null;
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.children.length > 2) continue;
      var t = (e.textContent || "").replace(/\s+/g, " ").trim();
      if (/^[^0-9]{0,12}\d[\d,]*\.\d{2}[^0-9]{0,12}$/.test(t)) { best = t.match(/\d[\d,]*\.\d{2}/)[0]; break; }
    }
    return best;
  }
  function imgOf(card) {
    var im = card.querySelector("img");
    if (!im) return "";
    var u = im.currentSrc || im.getAttribute("src") || "";
    if (!u || /^data:/.test(u)) u = im.getAttribute("data-src") || (im.getAttribute("srcset") || im.getAttribute("data-srcset") || "").split(" ")[0] || u;
    return /^data:image\/gif|^$/.test(u) ? "" : u;
  }
  function nameOf(card, href) {
    var h = card.querySelector("h2,h3,h4,h5");
    var t = h ? h.textContent : "";
    if (!t.trim()) {
      var ls = card.querySelectorAll('a[href="' + href + '"]');
      for (var i = 0; i < ls.length; i++) if (ls[i].textContent.trim()) { t = ls[i].textContent; break; }
    }
    return t.replace(/\s+/g, " ").trim();
  }
  function esc(t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function buildStrip(top, prodSec) {
    if (!prodSec) return false;
    var links = prodSec.querySelectorAll('a[href*="/products/"]'), seen = {}, items = [];
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href") || "";
      if (!/\/products\/[^\/?#]+/.test(href) || seen[href]) continue;
      seen[href] = 1;
      var card = links[i];
      while (card.parentElement && card.parentElement !== prodSec) {
        var ls = card.parentElement.querySelectorAll('a[href*="/products/"]'), same = true;
        for (var k = 0; k < ls.length; k++) if (ls[k].getAttribute("href") !== href) { same = false; break; }
        if (!same) break;
        card = card.parentElement;
      }
      var btn = card.querySelector("button");
      var name = nameOf(card, href);
      if (!name) continue;
      items.push({ href: href, name: name, img: imgOf(card), price: priceOf(card), btn: btn, btnText: btn ? btn.textContent.replace(/\s+/g, " ").trim() : "" });
    }
    if (items.length < 4) return false;
    var cur = EN ? " SAR" : " ر.س";
    var html = function (dup) {
      return items.map(function (p, n) {
        return '<div class="jh-pc"' + (dup ? ' aria-hidden="true"' : "") + '><a class="jh-pimg" href="' + esc(p.href) + '"' + (dup ? ' tabindex="-1"' : "") + ">" +
          (p.img ? '<img src="' + esc(p.img) + '" alt="' + (dup ? "" : esc(p.name)) + '" loading="lazy" decoding="async">' : "") + "</a>" +
          '<a class="jh-pn" href="' + esc(p.href) + '"' + (dup ? ' tabindex="-1"' : "") + ">" + esc(p.name) + "</a>" +
          (p.price ? '<span class="jh-pp">' + p.price + "<small>" + cur + "</small></span>" : "") +
          (p.btn ? '<button type="button" class="jh-pb" data-i="' + n + '"' + (dup ? ' tabindex="-1"' : "") + ">" + esc(p.btnText || (EN ? "Add to cart" : "أضف للسلة")) + "</button>" : "") + "</div>";
      }).join("");
    };
    var box = top.querySelector(".jh-pstrip");
    box.innerHTML = '<div class="jh-ps" dir="ltr"><div class="jh-pst">' + html(false) + html(true) + "</div></div>";
    box.hidden = false;
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".jh-pb");
      if (!b) return;
      e.preventDefault();
      var it = items[+b.getAttribute("data-i")];
      if (it && it.btn) it.btn.click(); else if (it) location.href = it.href;
    });
    prodSec.classList.add("jh-src-hidden");
    autoScroll(box.querySelector(".jh-ps"));
    return true;
  }
  function autoScroll(sc) {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var pos = 0, paused = false, vis = true, last = 0, hold = 0, SPEED = 34;
    var stop = function () { paused = true; clearTimeout(hold); };
    var resume = function (ms) { clearTimeout(hold); hold = setTimeout(function () { pos = sc.scrollLeft; paused = false; }, ms); };
    sc.addEventListener("mouseenter", stop);
    sc.addEventListener("mouseleave", function () { resume(300); });
    sc.addEventListener("touchstart", stop, { passive: true });
    sc.addEventListener("touchend", function () { resume(2500); }, { passive: true });
    sc.addEventListener("focusin", stop);
    sc.addEventListener("focusout", function () { resume(800); });
    sc.addEventListener("scroll", function () {
      if (!paused) return;
      var half = sc.scrollWidth / 2;
      if (sc.scrollLeft >= half) sc.scrollLeft -= half;
      else if (sc.scrollLeft <= 0) sc.scrollLeft += half;
    }, { passive: true });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; }).observe(sc);
    function tick(t) {
      var dt = last ? Math.min(64, t - last) : 16; last = t;
      if (!paused && vis && !document.hidden) {
        var half = sc.scrollWidth / 2;
        pos += SPEED * dt / 1000;
        if (pos >= half) pos -= half;
        sc.scrollLeft = pos;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  var done = false;
  function mount() {
    if (done || document.getElementById("jh-top")) return true;
    var hero = document.querySelector('[class*="aigc-garses-hero"]');
    var pa = firstProductLink();
    var main = document.querySelector("main");
    var parent = null, ref = null, prodSec = null;
    if (hero && pa) {
      var c = lca(hero, pa);
      if (c && c !== hero && c !== document.documentElement && c !== document.body) {
        parent = c; ref = childOf(c, hero).nextSibling; prodSec = childOf(c, pa);
      } else if (c === document.body) {
        parent = document.body; ref = childOf(document.body, hero).nextSibling; prodSec = childOf(document.body, pa);
      }
    }
    if (!parent && hero) {
      var n = hero;
      while (n.parentElement && n.parentElement !== document.body && n.parentElement.tagName !== "MAIN" && onlyChild(n)) n = n.parentElement;
      parent = n.parentElement; ref = n.nextSibling;
    }
    if (!parent && pa) {
      var host = main || document.body;
      prodSec = childOf(host, pa);
      if (prodSec) { parent = host; ref = prodSec; }
    }
    if (!parent) return false;
    done = true;

    var st = document.createElement("style");
    st.id = "jh-style"; st.textContent = CSS;
    document.head.appendChild(st);

    var dir = EN ? "ltr" : "rtl";
    var io = "IntersectionObserver" in window;
    var top = document.createElement("div");
    top.id = "jh-top"; top.className = "jh" + (io ? " jh-js" : ""); top.setAttribute("dir", dir); top.setAttribute("lang", EN ? "en" : "ar");
    top.innerHTML = topHTML();
    parent.insertBefore(top, ref);

    var bottom = document.createElement("div");
    bottom.id = "jh-bottom"; bottom.className = top.className; bottom.setAttribute("dir", dir); bottom.setAttribute("lang", EN ? "en" : "ar");
    bottom.innerHTML = bottomHTML();
    if (main && prodSec && main.contains(prodSec)) main.appendChild(bottom);
    else if (prodSec && prodSec.parentNode) prodSec.parentNode.insertBefore(bottom, prodSec.nextSibling);
    else {
      var f = document.querySelector("footer");
      if (f && f.parentNode) f.parentNode.insertBefore(bottom, f); else (main || parent).appendChild(bottom);
    }

    /* عنوان المنتجات: يظهر فقط إذا ما كان للقسم عنوان خاص */
    var strip = false;
    try { strip = pa && prodSec && top.nextElementSibling === prodSec && buildStrip(top, prodSec); } catch (e) { strip = false; }
    if (strip || (pa && prodSec && top.nextElementSibling === prodSec && !productHeadingExists(prodSec, pa))) {
      top.querySelector(".jh-ph").hidden = false;
    }

    reveal([top, bottom]);
    countUp(bottom.querySelector(".jh-stats"));
    dots(top);
    return true;
  }

  function reveal(roots) {
    var els = [];
    roots.forEach(function (r) { Array.prototype.push.apply(els, r.querySelectorAll(".jh-rv")); });
    if (!("IntersectionObserver" in window)) return;
    var ob = new IntersectionObserver(function (en) {
      en.forEach(function (e) {
        if (!e.isIntersecting) return;
        var t = e.target;
        if (t.classList.contains("jh-aud-row")) Array.prototype.forEach.call(t.querySelectorAll(".jh-rv"), function (c) { c.classList.add("in"); });
        else t.classList.add("in");
        ob.unobserve(t);
      });
    }, { threshold: 0, rootMargin: "0px 0px 8% 0px" });
    var groups = [];
    els.forEach(function (e) {
      var g = e.closest(".jh-aud-row");
      if (g) { if (groups.indexOf(g) < 0) { groups.push(g); ob.observe(g); } }
      else ob.observe(e);
    });
  }

  function countUp(box) {
    if (!box || !("IntersectionObserver" in window)) return;
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var nums = box.querySelectorAll("[data-n]");
    nums = Array.prototype.filter.call(nums, function (s) { return +s.getAttribute("data-n") >= 10; });
    if (!nums.length) return;
    nums.forEach(function (s) { s.textContent = "0"; });
    var ob = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      ob.disconnect();
      var t0 = null;
      function step(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / 1600), e = 1 - Math.pow(1 - k, 3);
        nums.forEach(function (s) { s.textContent = String(Math.round(+s.getAttribute("data-n") * e)); });
        if (k < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    ob.observe(box);
  }

  function dots(top) {
    var row = top.querySelector(".jh-aud-row"), ds = top.querySelectorAll(".jh-dots i");
    if (!row || !ds.length) return;
    var tick = false;
    row.addEventListener("scroll", function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        tick = false;
        var c = row.querySelector(".jh-card");
        if (!c) return;
        var i = Math.round(Math.abs(row.scrollLeft) / (c.offsetWidth + 10));
        for (var k = 0; k < ds.length; k++) ds[k].classList.toggle("on", k === Math.min(i, ds.length - 1));
      });
    }, { passive: true });
  }

  function go() {
    if (typeof waitHome !== "undefined" && waitHome && !document.querySelector('[class*="aigc-garses-hero"]')) return;
    if (mount()) return;
    var n = 0, t = setInterval(function () { if (mount() || ++n > 40) clearInterval(t); }, 250);
  }
  onReady(go);
} catch (e) {
  try { console.error("[JARSS home]", e); } catch (_) {}
}
})();
/* ===== الجزء 5: الملف التعريفي — تجربة مستقلة (صفحة مخفية: /pages/jarss-profile) ===== */
(function () {
  "use strict";
  var path = location.pathname.replace(/^\/[a-z]{2}(-[a-z]{2})?(?=\/)/, "");
  var BIZ = /^\/pages\/business-services\/?$/.test(path);
  if (!BIZ && !/^\/pages\/(jarss-)?profile\/?$/.test(path)) return;
  document.documentElement.classList.add("jp-on");
  if (BIZ) document.documentElement.classList.add("jp-biz");

  var M = "https://media.zid.store/a29fce74-bdef-4bca-8da6-1f15d7cca6a1/";
  var LOGO = M + "4469c90c-65ab-44c3-88af-a1920e751e25.svg";
  var HERO = M + "095b31af-d540-4162-ac13-621a48f323b8.webp";
  var W = ["877e611e-8df5-4ddb-90f1-2c64c3026fdd", "d109a840-f013-48fb-9f41-1f87c0cfc7c0", "19928dd3-d907-49b0-9515-f2880673302f",
    "6d2b811f-9359-4386-9e1c-6c80b882196f", "66a5c079-4baf-4a99-ad44-c2fb0b166d84", "b8879a97-ba67-4642-8ba3-067ed7335fca"]
    .map(function (id) { return M + id + ".jpg"; });
  var WT = ["تنسيق حدائق · الرياض", "تنسيق حدائق · الرياض", "تنسيق حدائق · الرياض", "تنسيق حدائق · الرياض", "تنسيق حدائق · الرياض", "تنسيق حدائق · الرياض"];

  var EN = {"إلهام": "Inspiration", "أفكار": "Ideas", "لمساحات استثنائية": "for exceptional spaces", "تنسيق حدائق · الرياض": "Landscaping · Riyadh", "من مشاريعنا في الرياض": "From our projects in Riyadh", "تواصل معنا": "Contact us", "حدائق جارسس": "JARSS Gardens", "عائلة": "Family", "ثقة": "Trust", "مستقبل": "Future", "اكتشف قصتنا": "Discover our story", "القصة": "Our Story", "الهوية": "Identity", "القيم": "Values", "نطاق الأعمال": "Scope", "الأرقام": "In Numbers", "الأعمال": "Portfolio", "الثقة": "Trust", "التواصل": "Contact", "همة السعوديين مثل جبل طويق، ولن تنكسر إلا إذا انهدّ هذا الجبل وتساوى بالأرض": "The ambition of Saudis is like Jabal Tuwaiq — it will only break if this mountain crumbles and is levelled to the ground.", "— صاحب السمو الملكي الأمير محمد بن سلمان": "— HRH Crown Prince Mohammed bin Salman", "جارسس علامة سعودية انطلقت في": "JARSS is a Saudi brand founded in", "منتصف عام 2026": "mid-2026", "، وتقدّم خدمات متخصصة في الزراعة وتنسيق الحدائق والتسويق العقاري.": ", offering specialised services in planting, landscaping and real-estate marketing.", "وتشكّل حدائق جارسس نقطة الانطلاق لأعمالنا؛ إذ تقدّم خدمات الزراعة وتنسيق الحدائق والمساحات الخضراء في الرياض، إلى جانب متجر متخصص يوفّر النباتات والأشجار والتربة الزراعية وأنظمة الري والمبيدات ومختلف مستلزمات العناية بالحدائق.": "JARSS Gardens is where our work begins: planting, landscaping and green-space services across Riyadh, alongside a dedicated store offering plants, trees, soil, irrigation systems, pest control and everything a garden needs.", "نحوّل المساحات إلى بيئات خضراء حية تجمع بين الجمال والاستدامة، ونخدم المشاريع السكنية والتجارية بفريق متخصص. وضمن استراتيجيتنا للنمو نتجه مستقبلاً إلى التوسع في إدارة المرافق لتقديم منظومة أعمال متكاملة.": "We turn spaces into living green environments that balance beauty and sustainability, serving residential and commercial projects with a specialised team. As part of our growth strategy, we plan to expand into facility management to offer a fully integrated service.", "عام التأسيس": "Founded", "الرياض، المملكة العربية السعودية": "Riyadh, Saudi Arabia", "من مشاريعنا: نافورة وحديقة دائرية": "From our projects: fountain and circular garden", "ليست مجرد علامة،": "More than a brand —", "بل": "", "قصة بدأت من العائلة": "a story that began with family", "نمت جارسس على ثلاث ركائز تشكّل طريقتنا في العمل والتعامل مع كل عميل ومشروع.": "JARSS grew on three pillars that shape how we work with every client and every project.", "العائلة": "Family", "من العائلة بدأنا، وبروحها نتعامل مع كل عميل ومشروع.": "We began as a family, and we bring that spirit to every client and project.", "نبنيها بالوضوح والالتزام وجودة التنفيذ في كل تفصيل.": "Earned through clarity, commitment and quality in every detail.", "المستقبل": "Future", "رؤية لبناء منظومة متكاملة تجمع بين الاحترافية والطموح.": "A vision to build an integrated company that pairs professionalism with ambition.", "القيم التي نعمل بها": "The values we work by", "الجودة": "Quality", "معايير عالية في كل تفصيل.": "High standards in every detail.", "الإخلاص": "Dedication", "نعمل في كل مشروع كأنه مشروعنا.": "We treat every project as our own.", "الالتزام": "Commitment", "بالمواعيد والاتفاق من أول يوم.": "To timelines and agreements, from day one.", "الابتكار": "Innovation", "حلول خضراء تناسب مناخنا.": "Green solutions suited to our climate.", "المصداقية": "Integrity", "وضوح في السعر والتنفيذ.": "Transparent pricing and delivery.", "من الفكرة": "From concept", "إلى العناية": "to lasting care", "ثمانية مجالات متكاملة تغطي احتياجات المساحات الخضراء من التنسيق حتى الصيانة.": "Eight integrated services covering every green-space need, from landscaping to maintenance.", "تسوّق أقسام المتجر": "Shop our store", "النباتات الخارجية": "Outdoor Plants", "النباتات الداخلية": "Indoor Plants", "الأحواض": "Planters", "جلسات الحدائق": "Garden Seating", "الإنارة الشمسية": "Solar Lighting", "الأسمدة والتربة": "Fertilisers & Soil", "الأدوات الزراعية": "Gardening Tools", "المبيدات": "Pest Control", "تنسيق الحدائق": "Landscaping", "ننسّق المساحة الخارجية ونرتّب نباتاتها وعناصرها بما يناسب طبيعة الموقع وذوق أصحابه.": "We landscape outdoor spaces and compose their planting and features to suit the site and its owners' taste.", "تنفيذ وتطوير المساحات الخضراء": "Green-Space Development", "ننفّذ أعمال الزراعة والتنسيق وفق المخططات ومتطلبات كل مشروع.": "We deliver planting and landscaping works to plan and to each project's requirements.", "صيانة الحدائق والمرافق الخارجية": "Garden & Outdoor Maintenance", "عناية دورية تحافظ على جمال المساحة وجودتها على مدار العام.": "Scheduled care that keeps every space beautiful all year round.", "أنظمة الري الذكية": "Smart Irrigation", "حلول ري مدروسة تضمن كفاءة توزيع المياه للحدائق والمساحات الزراعية.": "Well-planned irrigation that distributes water efficiently across gardens and planted areas.", "توريد الأشجار والشتلات والنباتات": "Trees & Plant Supply", "نباتات وأشجار مختارة بعناية للمشاريع والمواقع المختلفة.": "Carefully selected plants and trees for every project and setting.", "المنتجات ومستلزمات الحدائق": "Garden Products & Supplies", "تربة وأسمدة وأدوات ومبيدات، عبر متجر يضم أكثر من 120 منتجاً.": "Soil, fertilisers, tools and pest control, from a store of more than 120 products.", "حلول التشجير والاستدامة": "Greening & Sustainability", "مساحات خضراء تجمع بين الجمال والاستدامة البيئية.": "Green spaces that combine beauty with environmental sustainability.", "المتجر الإلكتروني": "Online Store", "تجربة تسوّق متكاملة على jarss.sa مع توصيل داخل الرياض.": "A complete shopping experience at jarss.sa, with delivery across Riyadh.", "عامنا الأول": "Our first year", "بلغة الأرقام": "in numbers", "مشروعاً منجزاً بعناية": "Projects delivered", "حدائق منازل خاصة": "Private home gardens", "مقاهٍ وكوفيهات": "Cafés", "حدائق قصور": "Palace gardens", "منتجاً في المتجر": "Products in store", "أقسام متخصصة": "Specialised categories", "من أعمالنا": "Portfolio", "مساحات": "Spaces", "نفّذناها بعناية": "crafted with care", "شجرة زيتون وأحواض مزهرة": "Olive tree and flowering planters", "واجهة مزهرة بالجهنمية": "Bougainvillea façade", "تنسيق جدار حجري": "Stone wall landscaping", "ركن زراعي بحصى أسود": "Planted corner with black gravel", "حوض أغاف وبتونيا": "Agave and petunia bed", "نافورة وحديقة دائرية": "Fountain and circular garden", "حديقة جدارية بالحصى": "Gravel wall garden", "اسحب لمشاهدة المزيد": "Swipe to see more", "جهات": "Trusted", "نعتز بثقتها": "by", "شكراً لكم": "Thank you", "لنصنع معاً": "Let's create", "مساحتك الخضراء": "your green space", "يسعدنا تواصلكم لمناقشة مشروعكم وتقديم عرض سعر يناسب احتياجاتكم.": "We'd be delighted to discuss your project and prepare a quotation tailored to your needs.", "تواصل عبر واتساب": "Chat on WhatsApp", "اطلب عرض سعر": "Request a quote", "حفظ كملف PDF": "Save as PDF", "الجوال وواتساب": "Mobile & WhatsApp", "الشكاوى والاقتراحات": "Feedback & complaints", "البريد الإلكتروني": "Email", "العنوان": "Address", "الرياض، حي العقيق، طريق الأمير محمد بن سلمان": "Prince Mohammed bin Salman Rd, Al Aqiq, Riyadh", "حساباتنا": "Social", "© 2026 حدائق جارسس — الرياض": "© 2026 JARSS Gardens — Riyadh", "من مشاريع حدائق جارسس": "A JARSS Gardens project", "أبانا ABANA": "ABANA", "التعمير المتقدمة": "Al Taameer Advanced", "حوسبة Hawsabah": "Hawsabah", "Travelage عصر السفر": "Travelage", "WHB دبليو إتش بي": "WHB", "المتجر الإلكتروني ": "Online Store"};
  var LQ = (location.search.match(/[?&]lang=(en|ar)/) || [])[1];
  if (LQ) { try { localStorage.setItem("jp-lang", LQ); } catch (e) {} }
  var LANG = LQ || (function () { try { return localStorage.getItem("jp-lang"); } catch (e) { return null; } })() || (/^\/en(-[a-z]{2})?\//.test(location.pathname) ? "en" : "ar");
  function tr(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (n) { var t = n.nodeValue.trim(); if (t && Object.prototype.hasOwnProperty.call(EN, t)) n.nodeValue = n.nodeValue.replace(t, EN[t]); });
    root.querySelectorAll("[alt],[aria-label]").forEach(function (e) { ["alt", "aria-label"].forEach(function (a) { var v = e.getAttribute(a); if (v && EN[v] !== undefined) e.setAttribute(a, EN[v]); }); });
  }
  function ic(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>"; }
  var I = {
    arrow: ic('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    down: ic('<path d="M12 5v14M6 13l6 6 6-6"/>'),
    wa: ic('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-2-1-1 .8a4 4 0 0 1-2.2-2.2l.8-1-1-2Z"/>'),
    phone: ic('<path d="M5 3.5h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.8 6.8l1.4-2.2 4.3 1.7V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5Z"/>'),
    mail: ic('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>'),
    pin: ic('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>'),
    globe: ic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 2.6 15.3 0 18M12 3c-2.6 2.7-2.6 15.3 0 18"/>'),
    print: ic('<path d="M7 8V3.5h10V8"/><rect x="3.5" y="8" width="17" height="8.5" rx="2"/><path d="M7 14h10v6.5H7Z"/>'),
    ig: ic('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/>'),
    seal: ic('<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6Z"/><path d="m8.8 12.2 2.2 2.2 4.3-4.4"/>')
  };

  var SCOPE = [
    ["تنسيق الحدائق", "ننسّق المساحة الخارجية ونرتّب نباتاتها وعناصرها بما يناسب طبيعة الموقع وذوق أصحابه."],
    ["تنفيذ وتطوير المساحات الخضراء", "ننفّذ أعمال الزراعة والتنسيق وفق المخططات ومتطلبات كل مشروع."],
    ["صيانة الحدائق والمرافق الخارجية", "عناية دورية تحافظ على جمال المساحة وجودتها على مدار العام."],
    ["أنظمة الري الذكية", "حلول ري مدروسة تضمن كفاءة توزيع المياه للحدائق والمساحات الزراعية."],
    ["توريد الأشجار والشتلات والنباتات", "نباتات وأشجار مختارة بعناية للمشاريع والمواقع المختلفة."],
    ["المنتجات ومستلزمات الحدائق", "تربة وأسمدة وأدوات ومبيدات، عبر متجر يضم أكثر من 120 منتجاً."],
    ["حلول التشجير والاستدامة", "مساحات خضراء تجمع بين الجمال والاستدامة البيئية."],
    ["المتجر الإلكتروني", "تجربة تسوّق متكاملة على jarss.sa مع توصيل داخل الرياض."]
  ];
  var CATS = [["النباتات الخارجية", "/categories/1691311/outdoor-plants"], ["النباتات الداخلية", "/categories/1691312/indoor-plants"], ["الأحواض", "/categories/1691316/planters"],
    ["جلسات الحدائق", "/categories/1720718/garden-seating"], ["الإنارة الشمسية", "/categories/1720703/solar-garden-lights"], ["الأسمدة والتربة", "/categories/1758715/fertilizers-and-soil"],
    ["الأدوات الزراعية", "/categories/1691313/gardening-tools"], ["المبيدات", "/categories/1691315/pesticides"]];
  var CERTS = [["توثيق التجارة الإلكترونية", "المركز السعودي للأعمال", "0000332760", "سارٍ حتى 01/10/2027"],
    ["وثيقة عمل حر", "وزارة الموارد البشرية والتنمية الاجتماعية", "FL-759144317", "سارية حتى 01/10/2027"],
    ["نطاق سعودي مسجّل", "المركز السعودي لمعلومات الشبكة", "jarss.sa", "مسجّل حتى 06/10/2027"]];
  var CH = [["01", "القصة"], ["02", "الهوية"], ["03", "القيم"], ["04", "نطاق الأعمال"], ["05", "الأرقام"], ["06", "إلهام"], ["07", "الثقة"], ["08", "التواصل"]];

  /* خلفية خطوط كنتور (تضاريس) هادئة */
  var TOPO = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600"><g fill="none" stroke="#C8A96A" stroke-opacity=".09" stroke-width="1">' +
    [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { var r = 40 + i * 34; return '<path d="M' + (300 - r) + ' 300c0-' + (r * .62) + ' ' + (r * .55) + '-' + (r * .95) + ' ' + r + '-' + (r * .9) + 's' + (r * 1.05) + ' ' + (r * .48) + ' ' + (r * .92) + ' ' + (r * 1.02) + '-' + (r * .41) + ' ' + (r * .86) + '-' + (r * .97) + ' ' + (r * .79) + '-' + (r * .95) + '-' + (r * .5) + '-' + (r * .95) + '-' + r + 'z"/>'; }).join("") +
    '</g></svg>');

  var CSS = [
    "html.jp-biz #jarss-biz>:not(.jb-keep){display:none!important}html.jp-biz #jarss-biz{width:auto!important;max-width:none!important;margin:0!important;padding:0!important;background:transparent!important;overflow:visible!important}html.jp-biz main>section.jp-host{display:block!important}#jp .jpq-h{margin-top:22px}html.jp-on #jh-nl{display:none!important}html.jp-biz #jp .ey{letter-spacing:0;font-size:13.5px;font-weight:600;gap:14px}html.jp-biz #jp .ey:after{display:none}html.jp-biz #jp .ey:before{content:'';flex:0 0 34px;height:1px;background:currentColor;opacity:.7}html.jp-biz #jp .tb .tk{letter-spacing:0;font-size:13px;font-weight:600}html.jp-biz #jp .vl .vg i.ic{display:grid;place-items:center;width:46px;height:46px;margin:0 auto 10px;border-radius:50%;border:1px solid rgba(176,138,69,.45);color:#B08A45}html.jp-biz #jp .vl .vg i.ic svg{width:22px;height:22px;stroke-width:1.4}html.jp-biz #jp .pil .n{font-family:'Montserrat',sans-serif;font-style:normal;font-weight:500;font-size:22px}html.jp-biz #jp .cv .in{grid-template-columns:1fr}#jp .qd{background:var(--ink);color:var(--pap)}#jp .qf{display:grid;gap:clamp(36px,6vw,80px);align-items:start}@media(min-width:960px){#jp .qf{grid-template-columns:.8fr 1.2fr}#jp .qf-in{position:sticky;top:120px}}#jp .qd .ey{color:var(--gold)}#jp .qd .tt{color:var(--pap)}#jp .qf-ld{color:var(--mist);font-size:15.5px;line-height:1.95;margin-top:18px;max-width:440px}#jp .qf-pts{margin-top:26px;display:grid;gap:12px}#jp .qf-pts li{position:relative;padding-inline-start:26px;font-size:14.5px;color:rgba(243,238,227,.86)}#jp .qf-pts li:before{content:'';position:absolute;inset-inline-start:0;top:.75em;width:14px;height:1px;background:var(--gold)}#jp .qf-wa{display:inline-flex;align-items:center;gap:10px;margin-top:30px;font-size:14px;color:var(--gold2)}#jp .qf-wa span{border-bottom:1px solid rgba(227,205,152,.45);padding-bottom:3px}#jp .qf-wa svg{width:18px;height:18px}#jp .qf-f{position:relative;background:linear-gradient(180deg,rgba(255,255,255,.035),rgba(255,255,255,.015));border:1px solid rgba(200,169,106,.22);border-radius:4px;padding:clamp(24px,4vw,48px);display:grid;gap:0}#jp .qf-f:before{content:'';position:absolute;inset:8px;border:1px solid rgba(200,169,106,.08);border-radius:2px;pointer-events:none}#jp .qf-h{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;font-family:'Noto Naskh Arabic',serif;font-size:21px;font-weight:700;color:var(--pap);margin:34px 0 16px}#jp .qf-h:first-child{margin-top:0}#jp .qf-h span{font-family:'Cormorant Garamond',serif;font-weight:500;font-size:17px;color:var(--gold);letter-spacing:.08em}#jp .qf-h em{font-family:'IBM Plex Sans Arabic',sans-serif;font-style:normal;font-weight:400;font-size:12.5px;color:rgba(243,238,227,.5)}#jp.en .qf-h{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:600}#jp .qf-f fieldset{border:0;margin:0;padding:0;min-width:0}#jp .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}#jp .qf-f input[type=radio],#jp .qf-f input[type=checkbox]{position:absolute;opacity:0;pointer-events:none}#jp .qf-t{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}@media(max-width:639px){#jp .qf-t label:last-of-type{grid-column:1/-1}#jp .qf-t label:last-of-type span{flex-direction:row;align-items:center}}@media(min-width:640px){#jp .qf-t{grid-template-columns:repeat(3,1fr)}}#jp .qf-t label{display:block;cursor:pointer}#jp .qf-t span{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:14px;height:100%;padding:18px 16px 16px;border:1px solid rgba(243,238,227,.14);border-radius:3px;background:rgba(255,255,255,.02);transition:border-color .25s,background .25s}#jp .qf-t svg{width:26px;height:26px;stroke:var(--gold);stroke-width:1.3}#jp .qf-t b{font-weight:500;font-size:14.5px;line-height:1.4;color:var(--pap)}#jp .qf-t span:after{content:'';position:absolute;top:12px;inset-inline-end:12px;width:16px;height:16px;border-radius:50%;border:1px solid rgba(243,238,227,.25);transition:all .25s}#jp .qf-t label:hover span{border-color:rgba(200,169,106,.45)}#jp .qf-t input:checked+span{border-color:var(--gold);background:rgba(200,169,106,.08)}#jp .qf-t input:checked+span:after{border-color:var(--gold);background:var(--gold) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4.5 8.2l2.3 2.3 4.7-4.9' fill='none' stroke='%230B1711' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/14px no-repeat}#jp .qf-t input:focus-visible+span{outline:2px solid var(--gold2);outline-offset:2px}#jp .qf-s{display:grid;grid-template-columns:1fr 1fr;gap:0;border-top:1px solid rgba(243,238,227,.12)}#jp .qf-s label{cursor:pointer;border-bottom:1px solid rgba(243,238,227,.12)}#jp .qf-s label:nth-child(odd){border-inline-end:1px solid rgba(243,238,227,.12)}#jp .qf-s span{display:flex;align-items:center;gap:12px;padding:15px 14px;font-size:14.5px;color:rgba(243,238,227,.82);transition:color .2s,background .2s}#jp .qf-s i{flex:none;width:18px;height:18px;border:1px solid rgba(243,238,227,.3);border-radius:2px;transition:all .2s}#jp .qf-s input:checked+span{color:var(--pap);background:rgba(200,169,106,.06)}#jp .qf-s input:checked+span i{border-color:var(--gold);background:var(--gold) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.2l2.6 2.6L12 5.4' fill='none' stroke='%230B1711' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/14px no-repeat}#jp .qf-s input:focus-visible+span{outline:2px solid var(--gold2);outline-offset:-2px}#jp .qf-g{display:grid;gap:6px 28px}@media(min-width:640px){#jp .qf-g{grid-template-columns:1fr 1fr}#jp .qf-w{grid-column:1/-1}}#jp .qf-x{position:relative;display:block;padding-top:18px}#jp .qf-x input,#jp .qf-x textarea{display:block;width:100%;font:inherit;font-size:16px;color:var(--pap);background:transparent;border:0;border-bottom:1px solid rgba(243,238,227,.22);border-radius:0;padding:12px 0 10px;outline:0;transition:border-color .25s;resize:none}#jp .qf-x textarea{min-height:46px;line-height:1.7}#jp .qf-x input:-webkit-autofill,#jp .qf-x input:-webkit-autofill:hover,#jp .qf-x input:-webkit-autofill:focus,#jp .qf-x textarea:-webkit-autofill{-webkit-text-fill-color:#F3EEE3!important;caret-color:#F3EEE3;-webkit-box-shadow:0 0 0 1000px #101C15 inset!important;box-shadow:0 0 0 1000px #101C15 inset!important;transition:background-color 99999s ease 0s;border-bottom-color:rgba(200,169,106,.55)}#jp .qf-x input:autofill{background:transparent!important;color:#F3EEE3!important}#jp .qf-x input:-webkit-autofill+span{top:6px;font-size:12px;color:var(--gold)}#jp .qf-x input{color-scheme:dark}#jp .qf-x span{position:absolute;inset-inline-start:0;top:30px;font-size:15px;color:rgba(243,238,227,.5);pointer-events:none;transition:all .25s cubic-bezier(.2,.7,.2,1)}#jp .qf-x input:focus,#jp .qf-x textarea:focus{border-bottom-color:var(--gold)}#jp .qf-x input:focus+span,#jp .qf-x input:not(:placeholder-shown)+span,#jp .qf-x textarea:focus+span,#jp .qf-x textarea:not(:placeholder-shown)+span{top:6px;font-size:12px;color:var(--gold)}#jp .qf-x input[dir=ltr]{text-align:right}#jp.en .qf-x input[dir=ltr]{text-align:left}#jp .qf-f .bad input,#jp .qf-f .bad textarea{border-bottom-color:#D07A62}#jp .qf-f .bad>span{color:#E59A84!important}#jp .qf-t.bad span{border-color:rgba(208,122,98,.6)}#jp .qf-ok{display:flex;align-items:flex-start;gap:12px;margin-top:28px;cursor:pointer}#jp .qf-ok span{position:relative;padding-inline-start:30px;font-size:13px;line-height:1.8;color:rgba(243,238,227,.62)}#jp .qf-ok span:before{content:'';position:absolute;inset-inline-start:0;top:3px;width:17px;height:17px;border:1px solid rgba(243,238,227,.35);border-radius:2px;transition:all .2s}#jp .qf-ok input:checked+span:before{border-color:var(--gold);background:var(--gold) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.2l2.6 2.6L12 5.4' fill='none' stroke='%230B1711' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/13px no-repeat}#jp .qf-ok a{color:var(--gold2);text-decoration:underline}#jp .qf-ok.bad span{color:#E59A84}#jp .qf-ok input:focus-visible+span:before{outline:2px solid var(--gold2);outline-offset:2px}#jp .qf-hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}#jp .qf-er{margin:16px 0 0;color:#E59A84;font-size:13.5px}#jp .qf-er:empty{display:none}#jp .qf-er a{color:var(--gold2);text-decoration:underline;font-weight:600}#jp .qf-f button{margin-top:26px;display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;font:inherit;font-size:16px;font-weight:600;padding:18px 26px;border:0;border-radius:2px;background:var(--gold2);color:var(--ink);cursor:pointer;transition:background .3s,transform .3s}#jp .qf-f button svg{width:20px;height:20px;transition:transform .3s}#jp.en .qf-f button svg{transform:scaleX(-1)}#jp .qf-f button:hover{background:#EDDCB0}#jp .qf-f button:hover svg{transform:translateX(-4px)}#jp.en .qf-f button:hover svg{transform:scaleX(-1) translateX(-4px)}#jp .qf-f button:disabled{opacity:.6;cursor:wait}#jp .qf-f.sent>*:not(.qf-dn){display:none}#jp .qf-dn{margin:0;padding:30px 0;text-align:center;font-size:15px;line-height:2;color:var(--mist)}#jp .qf-dn b{display:block;font-family:'Noto Naskh Arabic',serif;font-size:28px;color:var(--gold2);margin-bottom:8px}#jp.en .qf-dn b{font-family:'Cormorant Garamond',serif;font-size:32px}#jp .bq{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}#jp .bq a{display:inline-flex;align-items:center;gap:10px;padding:15px 26px;border-radius:999px;font-size:15px;font-weight:500}#jp .bq .p{background:var(--ink);color:var(--pap)}#jp .bq .s{border:1px solid rgba(140,106,47,.5);color:var(--txt)}html.jp-biz #jp.en .ey,html.jp-biz #jp.en .tb .tk{letter-spacing:.16em}#jz-quote[dir=ltr],#jz-quote[dir=ltr] *{text-align:left!important}#jz-quote[dir=ltr] select{background-position:right 14px center!important}html.jp-biz #jp .vl .vg{align-items:stretch}html.jp-biz #jp .vl .vg div{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:26px 16px 24px}html.jp-biz #jp .vl .vg h3{font-size:clamp(19px,1.7vw,23px);line-height:1.45;min-height:2.9em;display:flex;align-items:center;justify-content:center;margin:2px 0 8px}html.jp-biz #jp .vl .vg p{max-width:230px;line-height:1.75}#jp .tb{background:var(--ink);padding:clamp(40px,6vw,72px) 0}#jp .tbi{position:relative;display:flex;align-items:center;justify-content:space-between;gap:28px;flex-wrap:wrap;padding:clamp(28px,4vw,44px);border:1px solid rgba(200,169,106,.35);border-radius:6px;background:radial-gradient(120% 140% at 100% 0,rgba(200,169,106,.10),transparent 60%)}#jp .tbi>div{flex:1 1 380px}#jp .tb .tk{display:inline-block;font-size:12px;letter-spacing:.18em;color:var(--gold)}#jp .tb h2{font-family:'Noto Naskh Arabic',serif;font-weight:700;font-size:clamp(28px,4.4vw,44px);line-height:1.25;color:var(--pap);margin-top:10px}#jp .tb h2 i{font-style:normal;color:var(--gold2)}#jp .tb p{color:var(--mist);font-size:15px;line-height:1.9;margin-top:12px;max-width:620px}#jp .tbb{display:inline-flex;align-items:center;gap:10px;padding:15px 26px;border-radius:999px;background:var(--gold2);color:var(--ink)!important;font-size:15px;font-weight:600;white-space:nowrap;transition:transform .3s}#jp .tbb:hover{transform:translateY(-2px)}#jp .tbb svg{width:18px;height:18px}#jp .jpq-h #jz-quote{margin:0!important}",
    "@import url('https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap');",
    "html.jp-on body{background:#0B1711!important;padding-bottom:0!important}",
    "html.jp-on body>header,html.jp-on header.bg-secondary,html.jp-on body>footer,html.jp-on footer,html.jp-on #jarss-bottom-nav,html.jp-on #jarss-whatsapp-button,html.jp-on #jarss-business-contact,html.jp-on #jarss-contact-sheet,html.jp-on :not(html):not(body):has(+ header){display:none!important}",
    "html.jp-on main{padding:0!important;margin:0!important;max-width:none!important}",
    "html.jp-on main>section:not(.jp-host){display:none!important}",
    "html.jp-on main>section.jp-host{padding:0!important;margin:0!important}",
    "#jp{--ink:#0B1711;--ink2:#122219;--fog:#1A2E22;--pap:#F3EEE3;--pap2:#E9E2D3;--gold:#C8A96A;--gold2:#E3CD98;--sage:#9DB48A;--mist:rgba(243,238,227,.66);--txt:#1C2A21;",
    "font-family:'IBM Plex Sans Arabic',system-ui,sans-serif;direction:rtl;color:var(--pap);background:var(--ink);line-height:1.85;width:100vw;margin-inline:calc(50% - 50vw);overflow:hidden;-webkit-font-smoothing:antialiased}",
    "#jp *{box-sizing:border-box}#jp h1,#jp h2,#jp h3,#jp p,#jp ol,#jp ul,#jp figure{margin:0;padding:0}#jp a{text-decoration:none;color:inherit}#jp li{list-style:none}",
    "#jp svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;flex:none}",
    "#jp .nx{font-family:'Noto Naskh Arabic',serif}#jp .lt{font-family:'Cormorant Garamond',serif;letter-spacing:.02em}",
    "#jp .w{max-width:1160px;margin:0 auto;padding:0 22px}",
    "#jp .ey{display:flex;align-items:center;gap:12px;font-size:12px;font-weight:500;letter-spacing:.22em;color:var(--gold)}",
    "#jp .ey b{font-family:'Cormorant Garamond',serif;font-size:15px;font-weight:600;letter-spacing:.1em}",
    "#jp .ey:after{content:'';flex:0 0 46px;height:1px;background:currentColor;opacity:.55}",
    "#jp .tt{font-family:'Noto Naskh Arabic',serif;font-weight:700;font-size:clamp(32px,6.6vw,64px);line-height:1.35;margin-top:16px}",
    "#jp .tt i{font-style:normal;color:var(--gold)}",
    "#jp .pg{position:relative;padding:clamp(84px,12vw,150px) 0}",
    "#jp .pap{background:var(--pap);color:var(--txt)}#jp .pap .ey{color:#9A7A3E}#jp .pap .tt i{color:#8C6A2F}",
    "#jp .pap .mut{color:#5A6358}",
    "#jp .grain:before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.05;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}",
    /* الشريط العلوي الخاص */
    "#jp .bar{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;align-items:center;justify-content:space-between;padding:14px 18px;transition:background .4s,backdrop-filter .4s,padding .4s}",
    "#jp .bar.sc{background:rgba(11,23,17,.78);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);padding:10px 18px;border-bottom:1px solid rgba(200,169,106,.16)}",
    "#jp .bar .lg{display:flex;align-items:center;justify-content:center;width:64px;height:44px;border-radius:12px;background:var(--pap);padding:6px 10px}",
    "#jp .bar .lg img{width:100%;height:100%;object-fit:contain;display:block}",
    "#jp .bar .cta{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:500;padding:9px 16px;border-radius:999px;border:1px solid rgba(200,169,106,.5);color:var(--gold2)}",
    "#jp .prog{position:fixed;top:0;right:0;height:2px;width:0;z-index:51;background:linear-gradient(90deg,var(--gold),var(--gold2))}",
    /* الغلاف */
    "#jp .cv{position:relative;min-height:100svh;display:flex;flex-direction:column;justify-content:flex-end;padding:110px 0 46px;isolation:isolate;overflow:hidden}",
    "#jp .cv .ph{position:absolute;inset:0;z-index:-3}#jp .cv .ph img{width:100%;height:100%;object-fit:cover;filter:saturate(.75) contrast(1.05);transform:scale(1.08);animation:jpk 22s ease-out forwards}",
    "@keyframes jpk{to{transform:scale(1)}}",
    "#jp .cv:before{content:'';position:absolute;inset:0;z-index:-2;background:linear-gradient(180deg,rgba(11,23,17,.55) 0%,rgba(11,23,17,.2) 30%,rgba(11,23,17,.88) 72%,#0B1711 100%)}",
    "#jp .cv:after{content:'';position:absolute;inset:0;z-index:-1;background:url(\"" + TOPO + "\") center/700px;mix-blend-mode:screen;opacity:.8}",
    "#jp .cv .frame{position:absolute;inset:14px;border:1px solid rgba(200,169,106,.28);border-radius:4px;pointer-events:none}",
    "#jp .cv .yr{font-size:12px;letter-spacing:.32em;color:var(--gold2);display:flex;gap:14px;align-items:center}",
    "#jp .cv .yr:before{content:'';width:30px;height:1px;background:var(--gold)}",
    "#jp .cv h1{font-family:'Noto Naskh Arabic',serif;font-weight:700;font-size:clamp(50px,13vw,128px);line-height:1.1;margin-top:18px;letter-spacing:-.01em}",
    "#jp .cv .en{font-family:'Cormorant Garamond',serif;font-size:clamp(17px,3.2vw,28px);letter-spacing:.42em;color:var(--gold2);margin-top:6px;direction:ltr;text-align:right}",
    "#jp .cv .tri{display:flex;gap:0;margin-top:28px;border-top:1px solid rgba(200,169,106,.3);padding-top:18px;max-width:560px}",
    "#jp .cv .tri span{flex:1;font-family:'Noto Naskh Arabic',serif;font-size:clamp(17px,2.4vw,22px);color:var(--pap)}",
    "#jp .cv .tri span+span{border-inline-start:1px solid rgba(200,169,106,.3);padding-inline-start:16px}",
    "#jp .cv .tri small{display:block;font-family:'Cormorant Garamond',serif;font-size:13px;color:var(--gold);letter-spacing:.14em}",
    "#jp .cv .toc{display:none}",
    "#jp .cv .scr{display:flex;align-items:center;gap:10px;margin-top:34px;font-size:12px;letter-spacing:.2em;color:var(--mist)}",
    "#jp .cv .scr i{width:34px;height:34px;border-radius:50%;border:1px solid rgba(200,169,106,.45);display:grid;place-items:center;color:var(--gold);animation:jpb 2.2s ease-in-out infinite}",
    "#jp .cv .scr i svg{width:16px;height:16px}@keyframes jpb{50%{transform:translateY(6px)}}",
    /* القصة */
    "#jp .st .q{font-family:'Noto Naskh Arabic',serif;font-size:clamp(24px,4.6vw,42px);line-height:1.7;font-weight:600;color:var(--txt);position:relative;padding-top:54px}",
    "#jp .st .q:before{content:'\\201D';position:absolute;top:-24px;right:-6px;font-family:'Cormorant Garamond',serif;font-size:140px;line-height:1;color:#C8A96A;opacity:.55}",
    "#jp .st cite{display:block;margin-top:14px;font-style:normal;font-size:13px;letter-spacing:.06em;color:#8C6A2F}",
    "#jp .st .cols{display:grid;gap:26px;margin-top:clamp(50px,8vw,90px);padding-top:clamp(40px,6vw,64px);border-top:1px solid rgba(28,42,33,.14)}",
    "#jp .st .lead{font-family:'Noto Naskh Arabic',serif;font-size:clamp(20px,3vw,28px);line-height:1.75;color:var(--txt)}",
    "#jp .st .lead b{color:#2F5A3E}",
    "#jp .st p.b{font-size:15.5px;color:#4A564C;line-height:2}",
    "#jp .st p.b+p.b{margin-top:16px}",
    "#jp .st .ph2{position:relative;margin-top:44px;border-radius:2px;overflow:hidden;aspect-ratio:4/5}",
    "#jp .st .ph2 img{width:100%;height:100%;object-fit:cover;display:block}",
    "#jp .st .ph2 figcaption{position:absolute;inset-inline:0;bottom:0;padding:18px;background:linear-gradient(transparent,rgba(11,23,17,.75));color:var(--pap);font-size:12.5px;letter-spacing:.06em}",
    "#jp .st .ph2:after{content:'';position:absolute;inset:10px;border:1px solid rgba(243,238,227,.5)}",
    "#jp .st .facts{display:grid;grid-template-columns:1fr 1fr;gap:1px;background:rgba(28,42,33,.14);margin-top:34px}",
    "#jp .st .facts div{background:var(--pap);padding:18px 4px}",
    "#jp .st .facts b{display:block;font-family:'Cormorant Garamond',serif;font-size:38px;line-height:1;color:#2F5A3E;font-weight:600}",
    "#jp .st .facts span{font-size:12.5px;color:#5A6358}",
    /* الهوية */
    "#jp .id{background:var(--ink)}#jp .id:after{content:'';position:absolute;inset:0;background:url(\"" + TOPO + "\") 120% 0/820px no-repeat;opacity:.9;pointer-events:none}",
    "#jp .id .w{position:relative;z-index:1}",
    "#jp .id .sub{margin-top:18px;max-width:560px;color:var(--mist);font-size:15.5px}",
    "#jp .pil{margin-top:clamp(40px,7vw,80px);border-top:1px solid rgba(200,169,106,.25)}",
    "#jp .pil li{display:grid;grid-template-columns:54px 1fr;gap:6px 16px;align-items:baseline;padding:28px 0;border-bottom:1px solid rgba(200,169,106,.25);transition:padding .5s}",
    "#jp .pil .n{font-family:'Cormorant Garamond',serif;font-size:28px;color:var(--gold);font-style:italic}",
    "#jp .pil h3{font-family:'Noto Naskh Arabic',serif;font-size:clamp(34px,7vw,72px);font-weight:700;line-height:1.2;color:var(--pap)}",
    "#jp .pil p{grid-column:2;color:var(--mist);font-size:15px;max-width:520px}",
    /* القيم */
    "#jp .vl{background:var(--ink2);padding:clamp(56px,8vw,96px) 0;border-block:1px solid rgba(200,169,106,.14);overflow:hidden}",
    "#jp .vl .ey{justify-content:center}#jp .vl .ey:before{content:'';flex:0 0 46px;height:1px;background:currentColor;opacity:.55}",
    "#jp .mq{display:flex;width:max-content;margin-top:34px;animation:jpm 38s linear infinite}",
    "#jp .mq span{font-family:'Noto Naskh Arabic',serif;font-weight:700;font-size:clamp(46px,9vw,104px);line-height:1.3;padding:0 26px;color:transparent;-webkit-text-stroke:1px rgba(227,205,152,.6);white-space:nowrap}",
    "#jp .mq span:nth-child(even){color:var(--pap);-webkit-text-stroke:0}",
    "#jp .mq em{font-style:normal;color:var(--gold);font-size:28px;align-self:center}",
    "@keyframes jpm{to{transform:translateX(50%)}}",
    /* نطاق الأعمال */
    "#jp .sc2 .lst{margin-top:clamp(40px,7vw,70px);counter-reset:s}",
    "#jp .sc2 .lst li{position:relative;display:grid;grid-template-columns:46px 1fr;gap:4px 14px;padding:24px 0;border-top:1px solid rgba(28,42,33,.14);counter-increment:s}",
    "#jp .sc2 .lst li:last-child{border-bottom:1px solid rgba(28,42,33,.14)}",
    "#jp .sc2 .lst li:before{content:counter(s,decimal-leading-zero);font-family:'Cormorant Garamond',serif;font-size:20px;color:#9A7A3E;padding-top:4px}",
    "#jp .sc2 .lst h3{font-family:'Noto Naskh Arabic',serif;font-size:clamp(21px,3.4vw,30px);font-weight:700;color:var(--txt);line-height:1.45}",
    "#jp .sc2 .lst p{grid-column:2;font-size:14.5px;color:#5A6358}",
    "#jp .sc2 .lst li:after{content:'';position:absolute;top:-1px;right:0;height:1px;width:0;background:#8C6A2F;transition:width .8s ease}",
    "#jp .sc2 .lst li.on:after{width:100%}",
    "#jp .sc2 .cats{display:flex;flex-wrap:wrap;gap:8px;margin-top:40px}",
    "#jp .sc2 .cats a{font-size:13.5px;padding:9px 16px;border-radius:999px;border:1px solid rgba(28,42,33,.2);color:var(--txt);transition:background .3s,color .3s}",
    "#jp .sc2 .cats a:hover{background:var(--txt);color:var(--pap)}",
    "#jp .sc2 .cats span{width:100%;font-size:12px;letter-spacing:.16em;color:#9A7A3E;margin-bottom:4px}",
    /* الأرقام */
    "#jp .nm{background:var(--ink)}",
    "#jp .nms{display:grid;grid-template-columns:1fr 1fr;margin-top:clamp(40px,7vw,70px);border-top:1px solid rgba(200,169,106,.25)}",
    "#jp .nms div{padding:26px 0 24px;border-bottom:1px solid rgba(200,169,106,.25)}",
    "#jp .nms div:nth-child(odd){padding-inline-end:16px;border-inline-end:1px solid rgba(200,169,106,.25)}#jp .nms div:nth-child(even){padding-inline-start:16px}",
    "#jp .nms b{display:block;font-family:'Cormorant Garamond',serif;font-weight:500;font-size:clamp(64px,13vw,128px)!important;line-height:.95;color:var(--pap);direction:ltr;text-align:right;white-space:nowrap}#jp .nms b span{font:inherit!important;display:inline!important;margin:0!important;color:inherit!important}",
    "#jp .nms b sup{font-size:.36em;color:var(--gold);vertical-align:top;margin-left:2px}",
    "#jp .nms>div>span{display:block;margin-top:10px;font-size:13.5px;color:var(--mist)}",
    "#jp .nm .note{margin-top:22px;font-size:12.5px;color:rgba(243,238,227,.45)}",
    /* الأعمال */
    "#jp .wk{background:var(--pap2);color:var(--txt)}#jp .wk .ey{color:#9A7A3E}#jp .wk .tt i{color:#8C6A2F}",
    "#jp .rail{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;margin-top:40px;padding:0 22px 18px;scrollbar-width:none;-webkit-overflow-scrolling:touch}",
    "#jp .rail::-webkit-scrollbar{display:none}",
    "#jp .rail figure{flex:0 0 78%;scroll-snap-align:center;position:relative}",
    "#jp .rail .im{aspect-ratio:4/5;overflow:hidden;border-radius:2px;background:#d9d2c2}",
    "#jp .rail img{width:100%;height:100%;object-fit:cover;display:block;transition:transform 1.2s ease}",
    "#jp .rail figure:hover img{transform:scale(1.05)}",
    "#jp .rail figcaption{display:flex;justify-content:space-between;gap:12px;margin-top:12px;font-size:13.5px;color:var(--txt)}",
    "#jp .rail figcaption b{font-family:'Cormorant Garamond',serif;font-weight:600;color:#9A7A3E}",
    "#jp .rhint{display:flex;align-items:center;gap:10px;margin-top:14px;font-size:12px;color:#7A8173}",
    "#jp .rhint i{flex:1;height:1px;background:rgba(28,42,33,.15);position:relative}#jp .rhint i b{position:absolute;inset-block:0;right:0;width:14%;background:#8C6A2F;transition:right .2s}",
    /* الثقة */
    "#jp .tr{background:var(--pap);color:var(--txt)}",
    "#jp .lgs{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;background:rgba(28,42,33,.12);margin-top:40px;border:1px solid rgba(28,42,33,.12)}",
    "#jp .lgs div{background:var(--pap);height:118px;display:grid;place-items:center;padding:22px}",
    "#jp .lgs img{max-width:100%;max-height:58px;object-fit:contain;mix-blend-mode:multiply;filter:grayscale(.15)}",
    "#jp .crt{display:grid;gap:14px;margin-top:clamp(50px,8vw,80px)}",
    "#jp .crt li{position:relative;padding:26px 22px 22px;background:#FBF8F1;border:1px solid rgba(140,106,47,.3);outline:1px solid rgba(140,106,47,.18);outline-offset:-7px}",
    "#jp .crt .sl{position:absolute;top:18px;left:18px;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;color:#8C6A2F;border:1px dashed rgba(140,106,47,.6)}",
    "#jp .crt h3{font-family:'Noto Naskh Arabic',serif;font-size:21px;color:var(--txt);padding-left:56px}",
    "#jp .crt p{font-size:13px;color:#5A6358;margin-top:2px;padding-left:56px}",
    "#jp .crt code{display:block;margin-top:18px;font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:600;letter-spacing:.08em;color:#2F5A3E;direction:ltr;text-align:right}",
    "#jp .crt small{font-size:12px;color:#7A8173}",
    /* التواصل */
    "#jp .ct{background:var(--ink);text-align:center}",
    "#jp .ct:after{content:'';position:absolute;inset:0;background:url(\"" + TOPO + "\") center/900px;opacity:.8;pointer-events:none}",
    "#jp .ct .w{position:relative;z-index:1}",
    "#jp .ct .ey{justify-content:center}#jp .ct .ey:before{content:'';flex:0 0 46px;height:1px;background:currentColor;opacity:.55}",
    "#jp .ct .tt{font-size:clamp(40px,9vw,92px)}",
    "#jp .ct .lead{margin:18px auto 0;max-width:520px;color:var(--mist)}",
    "#jp .ct .bt{display:flex;flex-direction:column;gap:10px;align-items:center;margin-top:34px}",
    "#jp .ct .bt a,#jp .ct .bt button{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-width:250px;padding:15px 26px;border-radius:999px;font:inherit;font-size:15px;font-weight:500;cursor:pointer;border:0;transition:transform .3s}",
    "#jp .ct .bt a:hover,#jp .ct .bt button:hover{transform:translateY(-2px)}",
    "#jp .ct .p{background:linear-gradient(135deg,var(--gold2),var(--gold));color:var(--ink)!important}",
    "#jp .ct .s{background:transparent;color:var(--pap)!important;border:1px solid rgba(200,169,106,.45)!important}",
    "#jp .ct .rows{margin:56px auto 0;max-width:820px;display:grid;text-align:start;border-top:1px solid rgba(200,169,106,.25)}",
    "#jp .ct .rows a,#jp .ct .rows div{display:flex;align-items:center;gap:14px;padding:18px 4px;border-bottom:1px solid rgba(200,169,106,.25)}",
    "#jp .ct .rows i{color:var(--gold)}#jp .ct .rows small{display:block;font-size:11.5px;letter-spacing:.1em;color:rgba(243,238,227,.5)}",
    "#jp .ct .rows b{font-weight:500;font-size:15.5px;unicode-bidi:plaintext}",
    "#jp .ft{display:flex;flex-direction:column;align-items:center;gap:14px;padding:44px 22px 40px;background:#07100B;color:rgba(243,238,227,.5);font-size:12px;letter-spacing:.08em;text-align:center}",
    "#jp .ft .lg{width:92px;padding:10px 14px;border-radius:14px;background:var(--pap)}#jp .ft .lg img{width:100%;display:block}",
    /* الظهور */
    "#jp .rv{opacity:0;transform:translateY(26px);transition:opacity 1s cubic-bezier(.2,.7,.2,1),transform 1s cubic-bezier(.2,.7,.2,1)}#jp .rv.on{opacity:1;transform:none}",
    "#jp .rl{clip-path:inset(0 0 100% 0);transition:clip-path 1.2s cubic-bezier(.7,0,.2,1)}#jp .rl.on{clip-path:inset(0 0 0 0)}",
    "#jp .vl{background:linear-gradient(180deg,var(--pap2),#EFE8DA);color:var(--txt);padding:clamp(30px,4.5vw,52px) 0;border-block:1px solid rgba(140,106,47,.28)}",
    "#jp .vl .ey{color:#8C6A2F}#jp .vl .mq{margin-top:16px;animation-duration:46s}",
    "#jp .vl .mq span{font-size:clamp(24px,4.2vw,46px)!important;padding:0 18px;color:transparent;-webkit-text-stroke:1px rgba(140,106,47,.75)}",
    "#jp .vl .mq span:nth-child(4n+3){color:#1C2A21;-webkit-text-stroke:0}#jp .vl .mq em{color:#B08A45;font-size:16px}",
    "#jp .id{border-bottom:0}#jp .wk{padding-bottom:clamp(44px,6vw,70px)}#jp .tr{padding-top:clamp(56px,7vw,90px)}",
    "#jp .nms b{display:flex!important;justify-content:flex-end;align-items:flex-start;gap:2px}#jp .nms b sup{position:static;margin:.12em 0 0;line-height:1}",
    "#jp .bar .lg,#jp .bar.sc .lg{background:none;padding:0;width:84px;height:50px;border-radius:0}",
    "#jp .bar .lg img,#jp .ft .lg img{filter:brightness(0) invert(.94) sepia(.25)}",
    "#jp .ft .lg{background:none;padding:0;width:110px}",
    "#jp .vl .vg{display:grid;grid-template-columns:repeat(2,1fr);gap:0;margin-top:26px;border-top:1px solid rgba(140,106,47,.3)}",
    "#jp .vl .vg div{padding:22px 14px 20px;text-align:center;border-bottom:1px solid rgba(140,106,47,.3)}#jp .vl .vg div:nth-child(odd){border-inline-end:1px solid rgba(140,106,47,.3)}#jp .vl .vg div:last-child{grid-column:1/-1;border-inline-end:0}",
    "#jp .vl .vg i{display:block;font-family:'Cormorant Garamond',serif;font-style:italic;font-size:17px;color:#B08A45;letter-spacing:.08em}",
    "#jp .vl .vg h3{font-family:'Noto Naskh Arabic',serif;font-weight:700;font-size:clamp(21px,2.3vw,27px);color:#1C2A21;margin:4px 0 6px;line-height:1.5}",
    "#jp .vl .vg p{font-size:13px;color:#5E6A5F;margin:0;line-height:1.7}",
    "@media(min-width:900px){#jp .vl .vg{grid-template-columns:repeat(5,1fr);border-bottom:1px solid rgba(140,106,47,.3)}#jp .vl .vg div,#jp .vl .vg div:nth-child(odd),#jp .vl .vg div:last-child{grid-column:auto;border-bottom:0;border-inline-end:1px solid rgba(140,106,47,.3);padding:26px 18px}#jp .vl .vg div:last-child{border-inline-end:0}}",
    "@media(max-width:759px){#jp .pg{padding:58px 0}#jp .w{padding:0 20px}#jp .tt{font-size:27px;line-height:1.45;margin-top:10px}#jp .st .q{font-size:19px;line-height:1.85}#jp .st .lead{font-size:17px}#jp .st p{font-size:14.5px}#jp .pil h3{font-size:30px}#jp .sc2 .lst h3{font-size:18.5px}#jp .sc2 .lst p{font-size:13px}#jp .nms b{font-size:52px!important}#jp .nms div{padding:18px 0 16px}#jp .nms>div>span{font-size:12.5px}#jp .ct .tt{font-size:34px}#jp .vl .vg h3{font-size:19px}#jp .vl .vg div{padding:16px 10px}#jp .ey{font-size:11.5px}#jp .bar{padding:10px 14px}#jp .bar .lg,#jp .bar.sc .lg{width:68px;height:40px}#jp .bar .cta{font-size:12px;padding:7px 12px}}",
    "#jp .cv{min-height:100vh;min-height:100lvh}html.jp-on body,html.jp-on #app,html.jp-on .theme-wrapper{padding-top:0!important;margin-top:0!important}",
    "@media(max-width:759px){#jp .cv{min-height:100vh;min-height:100lvh;padding:96px 0 40px}#jp .cv .frame{inset:10px}}",
    "#jp .crt{display:none!important}",
    "#jp .bar .bx{display:flex;align-items:center;gap:8px}#jp .bar .lng{display:inline-grid;place-items:center;min-width:42px;height:36px;padding:0 12px;border-radius:999px;border:1px solid rgba(200,169,106,.5);color:var(--gold2);font-size:12.5px;font-weight:600;letter-spacing:.06em;font-family:'IBM Plex Sans Arabic',sans-serif}#jp .bar .lng:hover{background:rgba(200,169,106,.14)}",
    "#jp.en{direction:ltr!important;text-align:left}#jp.en .cv .en{display:none}#jp.en .cv h1{font-family:'Cormorant Garamond',serif!important;font-weight:600;letter-spacing:.01em;line-height:1}",
    "#jp.en .tt,#jp.en .st .q,#jp.en .st .lead,#jp.en .pil h3,#jp.en .sc2 .lst h3,#jp.en .vl .vg h3,#jp.en .cv .tri span{font-family:'Cormorant Garamond',serif!important;font-weight:600;letter-spacing:0}",
    "#jp.en .tt{font-size:clamp(36px,7vw,72px)}#jp.en .st .q{font-size:clamp(26px,4.8vw,44px);line-height:1.45;font-style:italic}#jp.en .st .lead{font-size:clamp(23px,3.2vw,31px);line-height:1.5}#jp.en .sc2 .lst h3{font-size:clamp(23px,3.6vw,33px)}#jp.en .vl .vg h3{font-size:clamp(23px,2.5vw,30px)}#jp.en .cv .tri span{font-size:clamp(19px,2.6vw,24px)}",
    "#jp.en .nms b{justify-content:flex-start;text-align:left}#jp.en .ey,#jp.en .nms>div>span,#jp.en .rhint,#jp.en .ct .rows small{letter-spacing:.04em}",
    "@media(max-width:759px){#jp.en .tt{font-size:31px}#jp.en .st .q{font-size:22px}#jp.en .st .lead{font-size:19px}#jp.en .sc2 .lst h3{font-size:21px}#jp.en .vl .vg h3{font-size:21px}#jp.en .pil h3{font-size:34px}#jp .bar .lng{height:32px;min-width:38px;padding:0 10px;font-size:12px}}",
    "#jp.en .st .q:before{content:'\\201C';right:auto;left:-6px}",
    "#jp .sc2 .cats{display:block!important;margin-top:36px;max-width:520px}#jp .sc2 .cats>span{display:block;width:auto;margin-bottom:14px}",
    "#jp .sc2 .cats .cg{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}",
    "#jp .sc2 .cats a{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 6px 12px;border-radius:16px;border:1px solid rgba(140,106,47,.22);background:rgba(255,255,255,.42);color:var(--txt);text-align:center;transition:background .3s,border-color .3s,transform .3s}",
    "#jp .sc2 .cats a:hover{background:rgba(255,255,255,.85);border-color:rgba(140,106,47,.5);color:var(--txt);transform:translateY(-2px)}",
    "#jp .sc2 .cats a i{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#FBF8F1,#EDE5D3)}",
    "#jp .sc2 .cats a svg{width:40px;height:40px;overflow:visible}#jp .sc2 .cats svg .l,#jp .sc2 .cats svg .g{fill:none;stroke:#1C2A21;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}#jp .sc2 .cats svg .v{fill:none;stroke:#1C2A21;stroke-width:1.1;stroke-linecap:round;opacity:.6}#jp .sc2 .cats svg .a{fill:#C8A96A;fill-opacity:.55;stroke:none}",
    "#jp .sc2 .cats a b{font-weight:600;font-size:12.5px;line-height:1.45}",
    "@media(max-width:759px){#jp .sc2 .cats{max-width:none}#jp .sc2 .cats .cg{gap:8px}#jp .sc2 .cats a{padding:12px 4px 10px;border-radius:14px}#jp .sc2 .cats a i{width:44px;height:44px}#jp .sc2 .cats a svg{width:34px;height:34px}#jp .sc2 .cats a b{font-size:11.5px}}",
    "@media(max-width:359px){#jp .sc2 .cats .cg{grid-template-columns:repeat(2,1fr)}}",
    "@media(min-width:760px){#jp .rail figure{flex-basis:30%}#jp .rail .im{aspect-ratio:3/4}}",
    "@media(min-width:1100px){#jp .rail{max-width:1240px;margin-inline:auto}#jp .rail figure{flex-basis:calc((100% - 42px)/4)}#jp .rail .im{aspect-ratio:3/4;max-height:380px}#jp .rail figcaption{font-size:13px}}",
    "@media(prefers-reduced-motion:reduce){#jp .rv,#jp .rl{opacity:1;transform:none;clip-path:none;transition:none}#jp .mq,#jp .cv .ph img{animation:none}}",
    /* شاشات أكبر */
    "@media(min-width:760px){#jp .w{padding:0 40px}#jp .st .cols{grid-template-columns:1.1fr .9fr;gap:60px}#jp .st .ph2{margin-top:0}#jp .rail{padding:0 40px 18px}#jp .rail figure{flex-basis:44%}#jp .lgs{grid-template-columns:repeat(3,1fr)}#jp .crt{grid-template-columns:repeat(3,1fr)}#jp .ct .bt{flex-direction:row;justify-content:center}#jp .ct .bt a,#jp .ct .bt button{min-width:0}#jp .ct .rows{grid-template-columns:1fr 1fr;column-gap:40px}#jp .bar{padding:18px 32px}#jp .bar.sc{padding:12px 32px}}",
    "@media(min-width:1024px){#jp .cv{padding:130px 0 60px}#jp .cv .in{display:grid;grid-template-columns:1.3fr .7fr;align-items:end;gap:60px}" +
      "#jp .cv .toc{display:block;border-inline-start:1px solid rgba(200,169,106,.3);padding-inline-start:28px}" +
      "#jp .cv .toc li{display:flex;gap:14px;align-items:baseline;padding:7px 0;font-size:14px;color:var(--mist)}#jp .cv .toc li b{font-family:'Cormorant Garamond',serif;color:var(--gold);font-size:15px;width:24px}" +
      "#jp .cv .toc a:hover{color:var(--pap)}#jp .cv .frame{inset:22px}" +
      "#jp .pil li{grid-template-columns:110px 1fr 1fr;align-items:center;padding:36px 0}#jp .pil p{grid-column:auto}#jp .pil li:hover{padding-inline-start:18px}" +
      "#jp .sc2 .grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:70px;align-items:start}#jp .sc2 .grid>div:first-child{position:sticky;top:110px}#jp .sc2 .lst{margin-top:0}" +
      "#jp .nms{grid-template-columns:repeat(3,1fr)}#jp .nms div,#jp .nms div:nth-child(odd),#jp .nms div:nth-child(even){padding:34px 26px;border-inline-end:1px solid rgba(200,169,106,.25);border-inline-start:0}#jp .nms div:nth-child(3n){border-inline-end:0}" +
      "#jp .rail figure{flex-basis:31%}#jp .lgs{grid-template-columns:repeat(6,1fr)}#jp .ct .rows{grid-template-columns:repeat(3,1fr)}}",
    /* الطباعة */
    "@media print{@page{size:A4;margin:0}html.jp-on body{background:#fff!important}#jp .bar,#jp .prog,#jp .ct .bt,#jp .cv .scr,#jp .rhint{display:none!important}#jp{width:100%;margin:0}#jp .rv,#jp .rl{opacity:1!important;transform:none!important;clip-path:none!important}#jp *{-webkit-print-color-adjust:exact;print-color-adjust:exact}#jp section{break-inside:avoid}#jp .cv{min-height:100vh}#jp .mq{animation:none}#jp .rail{flex-wrap:wrap;overflow:visible}#jp .rail figure{flex-basis:31%}}"
  ].join("");



  var QEN = {"نرد على طلبك خلال 3 أيام، وسيصلك بريد تأكيد برقم الطلب.": "We reply within 3 days, and you will receive a confirmation email with your request number.", "سيفتح الإرسال محادثة واتساب جاهزة بتفاصيل طلبك، ثم تضغط إرسال هناك.": "Sending opens a WhatsApp chat with your request details ready; just tap send there.", "أرسل الطلب عبر واتساب": "Send request via WhatsApp", "أخبرنا عن مشروعك": "Tell us about your project", "أخرى": "Other", "أدخل بريداً إلكترونياً صحيحاً": "Enter a valid email address", "أدخل رابطاً صحيحاً": "Enter a valid link", "أدخل رقم جوال سعودي صحيح": "Enter a valid Saudi mobile number", "أرسل الطلب": "Send request", "أرض فضاء": "Empty land", "أفضل وقت للتواصل": "Best time to contact", "أقل من 10,000 ر.س": "Under SAR 10,000", "أقل من 100 م²": "Under 100 m²", "أكثر من 500,000 ر.س": "Over SAR 500,000", "أكثر من 5000 م²": "Over 5,000 m²", "100 إلى 300 م²": "100 – 300 m²", "300 إلى 1000 م²": "300 – 1,000 m²", "1000 إلى 5000 م²": "1,000 – 5,000 m²", "أنظمة ري": "Irrigation", "أوافق على استخدام بياناتي للتواصل معي بخصوص هذا الطلب، وفق": "I agree to be contacted about this request, in line with the", "أي وقت": "Any time", "إنستغرام أو تيك توك": "Instagram or TikTok", "اتصال هاتفي": "Phone call", "اختر": "Select", "اختر نوع المشروع": "Select a project type", "استراحة أو مزرعة": "Rest house or farm", "الاسم": "Name", "الاسم مطلوب": "Name is required", "البريد الإلكتروني": "Email", "الحي أو الموقع (اختياري)": "District or location (optional)", "الخدمات المطلوبة": "Services needed", "الشركة أو الجهة (اختياري)": "Company or organisation (optional)", "المدينة": "City", "المدينة مطلوبة": "City is required", "المساحة التقريبية": "Approximate area", "المشروع والموقع": "Project & site", "الموافقة مطلوبة لإرسال الطلب": "Consent is required to send the request", "الميزانية التقريبية (اختياري)": "Approximate budget (optional)", "بحث في Google": "Google search", "بريد إلكتروني": "Email", "بعد الظهر": "Afternoon", "بيانات التواصل": "Contact details", "ترشيح من صديق أو عميل": "Referral from a friend or client", "تنسيق": "Landscaping", "تفاصيل إضافية": "More details", "تنفيذ": "Execution", "توريد": "Supply", "حالة الموقع": "Site status", "حديقة قائمة تحتاج تطويراً": "Existing garden needing an upgrade", "خلال 3 أشهر": "Within 3 months", "خلال شهر": "Within a month", "رابط صور أو مخطط (اختياري)": "Link to photos or plans (optional)", "رسوم المعاينة 300 ريال، وتُخصم من قيمة العقد إذا تم التعاقد معنا. نوضح طريقة السداد بعد التواصل معك.": "The site visit fee is SAR 300, deducted from the contract value if you work with us. We explain payment after we get in touch.", "رقم الجوال": "Mobile number", "زرت المتجر أو مشروعاً لنا": "Visited our store or a project", "سياسة الخصوصية": "privacy policy", "صباحاً": "Morning", "صيانة": "Maintenance", "طلب عرض سعر": "Request a quote", "غير محدد": "Not decided", "غير محدد بعد": "Not decided yet", "فندق أو منتجع": "Hotel or resort", "في أقرب وقت": "As soon as possible", "فيلا أو منزل": "Villa or house", "قصر": "Palace", "كلما كانت التفاصيل أوضح، كان عرض السعر أدق. نراجع كل طلب بأنفسنا، ونتواصل معك خلال 3 أيام عمل.": "The clearer the details, the more accurate the quote. We review every request ourselves and reply within 3 working days.", "كيف عرفتنا؟ (اختياري)": "How did you hear about us? (optional)", "لا أحتاج معاينة": "No visit needed", "لا أعرف": "Not sure", "لا تملأ هذا الحقل": "Leave this field empty", "لاحقاً": "Later", "مؤسسة أو جهة حكومية": "Institution or government body", "مبنى قائم، حديقة جديدة": "Existing building, new garden", "مبنى قيد الإنشاء": "Building under construction", "مجمع سكني أو تجاري": "Residential or commercial compound", "مرحلة تخطيط فقط": "Planning stage only", "مساءً": "Evening", "مستلزمات": "Supplies", "مشروع تطوير عقاري": "Real estate development", "مقاول (توريد أو تنفيذ من الباطن)": "Contractor (supply or subcontracting)", "مقهى أو مطعم": "Café or restaurant", "من 10,000 إلى 30,000 ر.س": "SAR 10,000 – 30,000", "من 100,000 إلى 500,000 ر.س": "SAR 100,000 – 500,000", "من 30,000 إلى 100,000 ر.س": "SAR 30,000 – 100,000", "موعد البدء المتوقع": "Expected start", "نطاق العمل والتوقيت": "Scope & timing", "نعم، أحتاج معاينة": "Yes, I need a site visit", "نوع المشروع": "Project type", "هل تحتاج معاينة للموقع؟": "Do you need a site visit?", "واتساب": "WhatsApp", "وسيلة التواصل المفضلة": "Preferred contact method", "وصف المشروع": "Project description", "الرياض": "Riyadh", "جارٍ الإرسال...": "Sending...", "فتحنا لك واتساب برسالة جاهزة. اضغط إرسال هناك لإكمال الطلب.": "We opened WhatsApp with a ready message. Tap send there to complete your request.", "اضغط الرابط التالي لإكمال الطلب عبر واتساب.": "Tap the link below to complete your request on WhatsApp.", "تعذر إرسال الطلب. تواصل معنا عبر واتساب:": "We couldn't send the request. Contact us on WhatsApp:", "فتح واتساب": "Open WhatsApp", "ما الذي تتخيله للمكان؟ الأسلوب المفضل، عناصر خاصة، أي ملاحظات...": "What do you have in mind? Preferred style, special features, any notes..."};
  function qTr(root) {
    function t(v) { var k = v.trim(); return Object.prototype.hasOwnProperty.call(QEN, k) ? v.replace(k, QEN[k]) : null; }
    root.querySelectorAll("option").forEach(function (o) { if (!o.hasAttribute("value")) o.value = o.textContent; });
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, L = [];
    while ((n = w.nextNode())) L.push(n);
    L.forEach(function (n) { var r = t(n.nodeValue); if (r !== null) n.nodeValue = r; });
    root.querySelectorAll("[placeholder]").forEach(function (e) { var r = t(e.getAttribute("placeholder")); if (r !== null) e.setAttribute("placeholder", r); });
  }
  function qWatch(root) {
    var busy = false;
    new MutationObserver(function () {
      if (busy) return; busy = true;
      var ok = document.getElementById("jz-ok");
      if (ok && /وصلنا طلبك رقم/.test(ok.textContent)) {
        var id = (ok.textContent.match(/رقم\s*(\S+?)\./) || [])[1] || "";
        ok.firstChild && (ok.firstChild.nodeValue = "We received your request " + id + ". We will contact you within 3 days and have sent you a confirmation email.");
      }
      qTr(root); busy = false;
    }).observe(root, { childList: true, subtree: true, characterData: true });
  }

  function qfInit() {
    var f = document.getElementById("jp-qf"); if (!f) return;
    var E = LANG === "en", t0 = Date.now(), er = document.getElementById("jp-qer"), bt = document.getElementById("jp-qs"), dn = document.getElementById("jp-qdn");
    var EP = "https://script.google.com/macros/s/AKfycbyhAkv3J2J5y52ocJUT1OUxr9fqzUBqhNqy3wHOfEGuK4MnR776RDotLqqFumBXWbTz/exec";
    function T(a, e) { return E ? e : a; }
    function wa(m) { return "https://wa.me/966555680472?text=" + encodeURIComponent(m); }
    f.addEventListener("change", function (e) { var l = e.target.closest("fieldset") || e.target.closest("label"); if (l) l.classList.remove("bad"); er.textContent = ""; });
    f.addEventListener("input", function (e) { var l = e.target.closest("label"); if (l) l.classList.remove("bad"); er.textContent = ""; });
    f.addEventListener("submit", function (e) {
      e.preventDefault(); er.textContent = "";
      if (f.website.value) return;
      var v = function (n) { return (f[n] && f[n].value || "").trim(); };
      var ph = v("phone").replace(/[\s-]/g, "").replace(/^\+?966/, "0").replace(/^5/, "05");
      var type = (f.querySelector('[name="type"]:checked') || {}).value || "";
      var bad = [];
      if (!v("name")) bad.push(["name", T("اكتب الاسم", "Enter your name")]);
      if (!/^05\d{8}$/.test(ph)) bad.push(["phone", T("رقم الجوال غير صحيح", "Enter a valid Saudi mobile")]);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) bad.push(["email", T("البريد الإلكتروني غير صحيح", "Enter a valid email")]);
      if (!type) bad.push(["type", T("اختر نوع المشروع", "Choose a project type")]);
      if (!v("city")) bad.push(["city", T("اكتب موقع المشروع", "Enter the project location")]);
      if (!f.consent.checked) bad.push(["consent", T("وافق على التواصل لإرسال الطلب", "Please agree to be contacted")]);
      if (bad.length) {
        bad.forEach(function (b) { var el = f.querySelector('[name="' + b[0] + '"]'); var l = el && (el.closest("fieldset") || el.closest("label")); if (l) l.classList.add("bad"); });
        er.textContent = bad[0][1]; var fe = f.querySelector('[name="' + bad[0][0] + '"]'); if (fe) fe.focus(); return;
      }
      var svc = [].map.call(f.querySelectorAll('[name="svc"]:checked'), function (x) { return x.value; }).join("، ");
      var msg = "طلب عرض سعر من صفحة الشركات\nالاسم: " + v("name") + (v("company") ? "\nالجهة: " + v("company") : "") + "\nالجوال: " + ph + "\nالبريد: " + v("email") + "\nنوع المشروع: " + type + "\nالموقع: " + v("city") + (svc ? "\nالخدمات: " + svc : "") + (v("message") ? "\nنبذة: " + v("message") : "");
      var city = v("city").split(/[،,]/), body = new URLSearchParams();
      [["name", v("name")], ["company", v("company")], ["phone", ph], ["email", v("email")], ["type", type], ["city", city[0].trim()], ["district", city.slice(1).join("،").trim()], ["services", svc], ["message", v("message")], ["contact_method", "واتساب"], ["consent", "نعم"], ["elapsed", String(Date.now() - t0)], ["page", location.href.split("#")[0]], ["source", E ? "صفحة الشركات (EN)" : "صفحة الشركات"]].forEach(function (p) { body.append(p[0], p[1]); });
      bt.disabled = true; bt.firstChild.textContent = T("جارٍ الإرسال...", "Sending...");
      fetch(EP, { method: "POST", body: body }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
        if (!j || !j.ok) throw 0;
        f.classList.add("sent"); dn.hidden = false;
        dn.innerHTML = "<b>" + T("وصلنا طلبك، شكرًا لك", "Thank you, we received your request") + "</b>" + T("رقم الطلب ", "Request number ") + j.id + T(". نتواصل معك خلال 3 أيام عمل، وأرسلنا لك بريد تأكيد.", ". We will contact you within 3 working days and have emailed you a confirmation.");
        dn.scrollIntoView({ behavior: "smooth", block: "center" });
      }).catch(function () {
        er.innerHTML = T("تعذر الإرسال الآن. ", "We couldn't send it right now. ") + '<a href="' + wa(msg) + '" target="_blank" rel="noopener">' + T("أرسل الطلب عبر واتساب", "Send it on WhatsApp") + "</a>";
        bt.disabled = false; bt.firstChild.textContent = T("أرسل الطلب", "Send request");
      });
    });
  }
  var CHB = [["01", "لمن نعمل"], ["02", "القطاعات"], ["03", "الخدمات"], ["04", "منهجية العمل"], ["05", "الأرقام"], ["06", "من أعمالنا"], ["07", "طلب عرض سعر"], ["08", "التواصل"]];
  function htmlBiz() {
    var E = LANG === "en";
    function L(a, e) { return E ? e : a; }
    var SIC = ['<path d="M4 21V8l6-4 6 4v13M16 21V11h4v10M2 21h20M8 10h4M8 14h4M8 18h4"/>', '<path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 6v4M9 7.5l1 3M15 7.5l-1 3M4 17v2h16v-2"/>', '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3"/>', '<path d="M12 21v-7M12 14c-4 0-7-3-7-8 4 0 7 3 7 8zM12 14c4 0 7-3 7-8-4 0-7 3-7 8zM7 21h10"/>', '<path d="M3 21h18M5 21V5h10v16M15 9h4v12M8 8h2M8 12h2M8 16h2M11 8h1M11 12h1M11 16h1"/>'];
    var SEC = E ? [["Real estate developers","We prepare the green spaces of residential and commercial projects and hand them over ready with the units."],["Contractors","We supply trees, plants and turf, and carry out planting works within your project scope."],["Hotels, restaurants & cafés","Outdoor seating and indoor plants that suit the place and stay with your guests."],["Compounds & facilities","Scheduled maintenance contracts that keep gardens in great shape every season."],["Offices & institutions","Greenery that suits workplaces, schools and public buildings."]]
      : [["المطورون العقاريون","نجهّز المساحات الخضراء في المشاريع السكنية والتجارية، ونسلّمها جاهزة مع الوحدات."],["المقاولون","نورّد الأشجار والنباتات والثيل، وننفّذ أعمال التشجير ضمن نطاق مشروعكم."],["الفنادق والمطاعم والمقاهي","جلسات خارجية ونباتات داخلية تليق بالمكان، ويتذكرها الضيف."],["المجمعات والمرافق","عقود صيانة دورية تبقي الحدائق بحالة ممتازة في كل المواسم."],["المكاتب والمنشآت","تشجير يناسب بيئة العمل والمنشآت التعليمية والمباني العامة."]];
    var SRV = E ? [["Garden & green space landscaping","Planting and arranging outdoor spaces to suit the site and how it is used."],["Planting & greening works","Executing planting and landscaping works according to each project's plans and requirements."],["Supply of trees, plants & turf","Selected plants and trees in the sizes and quantities your project needs."],["Irrigation systems","Well-planned irrigation that distributes water efficiently across the site."],["Maintenance & regular care","Periodic care that keeps the space healthy and beautiful all year."],["Garden supplies","Soil, fertilisers, tools and pesticides from our own store."]]
      : [["تنسيق الحدائق والمساحات الخضراء","زراعة المساحة الخارجية وترتيب عناصرها بما يناسب طبيعة الموقع واستخدامه."],["تنفيذ أعمال الزراعة والتشجير","ننفّذ أعمال الزراعة والتنسيق وفق مخططات المشروع ومتطلباته."],["توريد الأشجار والنباتات والثيل","نباتات وأشجار مختارة بالأحجام والكميات التي يحتاجها مشروعكم."],["أنظمة الري","شبكات ري مدروسة توزّع المياه بكفاءة على كامل الموقع."],["الصيانة والعناية الدورية","عناية منتظمة تحافظ على صحة المساحة وجمالها طوال العام."],["مستلزمات الحدائق","تربة وأسمدة وأدوات ومبيدات من متجرنا مباشرة."]];
    var STEPS = E ? [["Site visit","We inspect the site and agree with you on the need and the scope."],["Detailed quotation","Items, quantities, specifications and timeline, so you know the cost before we start."],["Execution & handover","Our team works to the agreed schedule, then we hand over and follow up on care."]]
      : [["زيارة الموقع","نعاين المكان على الطبيعة، ونحدد معكم الاحتياج ونطاق العمل."],["عرض سعر مفصّل","بالبنود والكميات والمواصفات ومدة التنفيذ، فتعرفون التكلفة قبل أن نبدأ."],["التنفيذ والتسليم","ينفّذ فريقنا حسب الجدول المتفق عليه، ثم نسلّم ونتابع العناية."]];
    var WA = "https://wa.me/966555680472";
    var treesMsg = L("السلام عليكم، أرغب في عرض سعر لأشجار كبيرة أو مثمرة لمشروع لدينا.", "Hello, we would like a quotation for large or fruit trees for our project.");
    var qMsg = "Hello, we would like a quotation for a landscaping project.";
    return '' +
      '<div class="prog" id="jp-prog"></div>' +
      '<div class="bar" id="jp-bar"><a class="lg" href="' + (E ? "/en/" : "/") + '" aria-label="' + L("حدائق جارسس", "JARSS Gardens") + '"><img src="' + LOGO + '" alt="' + L("حدائق جارسس", "JARSS Gardens") + '"></a>' +
        '<span class="bx"><a class="lng" href="?lang=' + (E ? "ar" : "en") + '" lang="' + (E ? "ar" : "en") + '">' + (E ? "عربي" : "EN") + '</a><a class="cta" href="#jp-07">' + I.mail + L("اطلب عرض سعر", "Request a quote") + '</a></span></div>' +

      '<section class="cv" id="jp-top"><div class="ph"><img src="' + HERO + '" alt="" fetchpriority="high"></div><div class="frame"></div>' +
        '<div class="w in"><div><div class="yr lt">BUSINESS &amp; PROJECTS · MMXXVI</div>' +
          '<h1 class="rv">' + L("حدائق جارسس", "JARSS Gardens") + '</h1><div class="en rv">FOR BUSINESS</div>' +
          '<div class="tri rv"><span><small>I</small>' + L("تنسيق", "Landscaping") + '</span><span><small>II</small>' + L("تنفيذ", "Execution") + '</span><span><small>III</small>' + L("عناية", "Care") + '</span></div>' +
          '<a class="scr" href="#jp-01"><i>' + I.down + '</i>' + L("اكتشف خدماتنا", "Discover our services") + '</a></div>' +
        "</div></section>" +

      '<section class="pg pap st grain" id="jp-01"><div class="w">' +
        '<div class="ey rv">' + L("لمن نعمل", "Who we work with") + '</div>' +
        '<div class="cols"><div>' +
          '<h2 class="tt rv">' + L("نصنع مساحات خضراء<br><i>تصنع الفرق</i>", "Green spaces<br><i>that make a difference</i>") + '</h2>' +
          '<p class="lead rv" style="margin-top:22px">' + L("نتولى المساحات الخضراء في مشاريع الشركات من أول زيارة للموقع حتى ما بعد التسليم: تنسيقًا وتنفيذًا وتوريدًا وصيانة.", "We take care of the green spaces in business projects from the first site visit to after handover: landscaping, execution, supply and maintenance.") + '</p>' +
          '<p class="b rv" style="margin-top:18px">' + L("نختار نباتات وأشجارًا تتحمّل مناخ الرياض وتدوم، وننفّذ بفريقنا وفق جدول متفق عليه، ونبقى قريبين منكم بعد التسليم. هدفنا أن تعيش الحديقة سنوات، لا أن تبدو جميلة يوم الافتتاح فقط.", "We choose plants and trees that thrive in Riyadh's climate, execute with our own team on an agreed schedule, and stay close after handover. Our aim is a garden that lasts for years, not one that only looks good on opening day.") + '</p>' +
          '<div class="facts rv"><div><b>B2B</b><span>' + L("للمطورين والمقاولين والمنشآت", "For developers, contractors and institutions") + '</span></div><div><b>RUH</b><span>' + L("الرياض، المملكة العربية السعودية", "Riyadh, Saudi Arabia") + '</span></div></div>' +
        '</div><figure class="ph2 rl"><img src="' + W[1] + '" alt="' + L("إلهام لمساحة خضراء", "Green space inspiration") + '" loading="lazy"><figcaption>' + L("صورة استرشادية", "For inspiration") + '</figcaption></figure></div>' +
      "</div></section>" +

      '<section class="vl" id="jp-02"><div class="w"><div class="ey rv">' + L("القطاعات التي نخدمها", "Sectors we serve") + '</div><div class="vg">' + SEC.map(function (v, i) { return '<div class="rv"><i class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">' + SIC[i] + '</svg></i><h3>' + v[0] + '</h3><p>' + v[1] + '</p></div>'; }).join("") + '</div></div></section>' +

      '<section class="pg pap sc2 grain" id="jp-03"><div class="w grid">' +
        '<div><div class="ey rv">' + L("الخدمات", "Services") + '</div><h2 class="tt rv">' + L("من الفكرة<br><i>إلى العناية</i>", "From the idea<br><i>to ongoing care</i>") + '</h2>' +
          '<p class="mut rv" style="margin-top:18px;max-width:420px">' + L("كل ما تحتاجه المساحة الخضراء في مشروعكم عند جهة واحدة، فلا تتعاملون مع أكثر من مقاول.", "Everything your project's green space needs, from one partner, so you never juggle several contractors.") + '</p></div>' +
        '<ol class="lst">' + SRV.map(function (s) { return '<li class="rv"><h3>' + s[0] + "</h3><p>" + s[1] + "</p></li>"; }).join("") + "</ol>" +
      "</div></section>" +

      '<section class="tb" id="jp-trees"><div class="w"><div class="tbi rv">' +
        '<div><span class="tk">' + L("طلبات خاصة", "Special requests") + '</span><h2>' + L("الأشجار الكبيرة <i>والمثمرة</i>", "Large <i>&amp; fruit trees</i>") + '</h2>' +
        '<p>' + L("نوفّر الأشجار الكبيرة والمثمرة بالأحجام التي يحتاجها مشروعكم. ولأن أسعارها تختلف حسب النوع والحجم والكمية وموعد التوريد، نسعّرها لكل طلب على حدة.", "We source large and fruit trees in the sizes your project needs. Since prices depend on species, size, quantity and delivery date, we quote each request individually.") + '</p></div>' +
        '<a class="tbb" href="' + WA + '?text=' + encodeURIComponent(treesMsg) + '" target="_blank" rel="noopener">' + I.wa + L("اطلب عرض سعر عبر واتساب", "Request a quote on WhatsApp") + '</a>' +
      "</div></div></section>" +

      '<section class="pg id" id="jp-04"><div class="w">' +
        '<div class="ey rv">' + L("منهجية العمل", "How we work") + '</div>' +
        '<h2 class="tt rv">' + L("منهجية واضحة<br><i>من الزيارة إلى التسليم</i>", "A clear process<br><i>from site visit to handover</i>") + '</h2>' +
        '<p class="sub rv">' + L("قبل بدء العمل، يكون نطاق المشروع وتكلفته وجدوله الزمني واضحًا ومعتمدًا منكم.", "Before work begins, the scope, cost and timeline are clearly defined and approved by you.") + '</p>' +
        '<ol class="pil">' + STEPS.map(function (v, i) { return '<li class="rv"><span class="n">' + (i + 1) + '</span><h3>' + v[0] + '</h3><p>' + v[1] + '</p></li>'; }).join("") + "</ol>" +
      "</div></section>" +

      '<section class="pg nm grain" id="jp-05"><div class="w">' +
        '<div class="ey rv">' + L("الأرقام", "In numbers") + '</div><h2 class="tt rv">' + L("عامنا الأول<br><i>بلغة الأرقام</i>", "Our first year<br><i>in numbers</i>") + '</h2>' +
        '<div class="nms">' +
          [["14", "+", L("مشروعًا منجزًا", "Completed projects")], ["8", "", L("حدائق منازل خاصة", "Private home gardens")], ["4", "", L("مقاهٍ وكوفيهات", "Cafés")], ["2", "", L("حدائق قصور", "Palace gardens")]]
            .map(function (n) { return '<div class="rv"><b><span data-n="' + n[0] + '">' + n[0] + "</span>" + (n[1] ? "<sup>" + n[1] + "</sup>" : "") + "</b><span>" + n[2] + "</span></div>"; }).join("") +
        "</div></div></section>" +

      '<section class="pg wk" id="jp-06"><div class="w"><div class="ey rv">' + L("إلهام", "Inspiration") + '</div><h2 class="tt rv">' + L("أفكار <i>نستطيع تنفيذها لكم</i>", "Ideas <i>we can bring to life</i>") + '</h2>' +
        '<p class="mut rv" style="margin-top:14px">' + L("صور استرشادية لأفكار يمكن تنفيذها في مشروعكم بما يناسب الموقع والميزانية.", "Reference images of ideas we can adapt to your site and budget.") + '</p></div>' +
        '<div class="rail" id="jp-rail">' + W.map(function (u, i) { return '<figure><div class="im"><img src="' + u + '" alt="' + L("فكرة لتنسيق مساحة خضراء", "Landscaping idea") + '" loading="lazy"></div><figcaption><span>' + L("فكرة قابلة للتنفيذ", "An idea we can build") + "</span><b>" + (i < 9 ? "0" : "") + (i + 1) + "</b></figcaption></figure>"; }).join("") + "</div>" +
        '<div class="w"><div class="rhint">' + L("اسحب لمشاهدة المزيد", "Swipe to see more") + '<i><b id="jp-rb"></b></i></div></div></section>' +

      '<section class="pg qd grain" id="jp-07"><div class="w">' +
        '<div class="qf">' +
          '<div class="qf-in rv"><div class="ey">' + L("طلب عرض سعر", "Request a quote") + '</div>' +
            '<h2 class="tt">' + L("لنبدأ<br><i>مشروعكم</i>", "Let\u2019s start<br><i>your project</i>") + '</h2>' +
            '<p class="qf-ld">' + L("شاركونا الأساسيات فقط، والتفاصيل نتفق عليها معًا. نراجع كل طلب بأنفسنا ونتواصل معكم خلال 3 أيام عمل.", "Share the essentials; we work out the details together. Every request is reviewed by our team, and we reply within 3 working days.") + '</p>' +
            '<ul class="qf-pts"><li>' + L("عرض سعر مفصّل بالبنود والمواصفات", "An itemised quotation with specifications") + '</li><li>' + L("زيارة للموقع عند الحاجة", "A site visit when needed") + '</li><li>' + L("مسؤول واحد يتابع مشروعكم", "One point of contact for your project") + '</li></ul>' +
            '<a class="qf-wa" href="' + WA + '?text=' + encodeURIComponent(L("السلام عليكم، أرغب في عرض سعر لمشروع.", "Hello, we would like a quotation for a project.")) + '" target="_blank" rel="noopener">' + I.wa + '<span>' + L("أو تواصلوا معنا مباشرة عبر واتساب", "Or reach us directly on WhatsApp") + '</span></a></div>' +
          '<form class="qf-f rv" id="jp-qf" novalidate>' +
            '<div class="qf-h"><span>01</span>' + L("نوع المشروع", "Project type") + '</div>' +
            '<fieldset class="qf-t" data-n="type"><legend class="sr">' + L("نوع المشروع", "Project type") + '</legend>' +
              [["فيلا أو منزل","Villa or residence",'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>'],["مشروع تجاري","Commercial",'<path d="M3 9l2-5h14l2 5M3 9h18M3 9v11h18V9M8 20v-6h8v6"/>'],["مطور عقاري","Real estate developer",'<path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M9 17h1M14 17h1"/>'],["مقاول (توريد أو تنفيذ من الباطن)","Contractor",'<path d="M4 17h16M6 17a6 6 0 0 1 12 0M12 7v4M4 17v2h16v-2"/>'],["أخرى","Other",'<path d="M5 12h.01M12 12h.01M19 12h.01"/>']]
                .map(function (o) { return '<label><input type="radio" name="type" value="' + o[0] + '"><span><svg viewBox="0 0 24 24" aria-hidden="true">' + o[2] + '</svg><b>' + L(o[0].replace(" (توريد أو تنفيذ من الباطن)", ""), o[1]) + '</b></span></label>'; }).join("") +
            '</fieldset>' +
            '<div class="qf-h"><span>02</span>' + L("ما الذي تحتاجونه؟", "What do you need?") + '<em>' + L("يمكن اختيار أكثر من خيار", "Select all that apply") + '</em></div>' +
            '<fieldset class="qf-s"><legend class="sr">' + L("الخدمات", "Services") + '</legend>' +
              [["تنسيق","Landscaping"],["توريد نباتات وأشجار","Plant & tree supply"],["أنظمة ري","Irrigation"],["صيانة","Maintenance"]]
                .map(function (o) { return '<label><input type="checkbox" name="svc" value="' + o[0] + '"><span><i></i>' + L(o[0], o[1]) + '</span></label>'; }).join("") +
            '</fieldset>' +
            '<div class="qf-h"><span>03</span>' + L("بيانات التواصل", "Your details") + '</div>' +
            '<div class="qf-g">' +
              '<label class="qf-x"><input name="name" autocomplete="name" placeholder=" " required><span>' + L("الاسم", "Full name") + '</span></label>' +
              '<label class="qf-x"><input name="company" autocomplete="organization" placeholder=" "><span>' + L("الشركة أو الجهة (اختياري)", "Company (optional)") + '</span></label>' +
              '<label class="qf-x"><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder=" " dir="ltr" required><span>' + L("رقم الجوال", "Mobile number") + '</span></label>' +
              '<label class="qf-x"><input name="email" type="email" inputmode="email" autocomplete="email" placeholder=" " dir="ltr" required><span>' + L("البريد الإلكتروني", "Email") + '</span></label>' +
              '<label class="qf-x qf-w"><input name="city" placeholder=" " required><span>' + L("موقع المشروع (المدينة والحي)", "Project location (city, district)") + '</span></label>' +
              '<label class="qf-x qf-w"><textarea name="message" rows="2" placeholder=" "></textarea><span>' + L("نبذة عن المشروع (اختياري)", "About the project (optional)") + '</span></label>' +
            '</div>' +
            '<input class="qf-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
            '<label class="qf-ok"><input type="checkbox" name="consent"><span>' + L('أوافق على التواصل معي بخصوص هذا الطلب وفق <a href="/pages/privacy-policy" target="_blank">سياسة الخصوصية</a>', 'I agree to be contacted about this request under the <a href="/pages/privacy-policy" target="_blank">privacy policy</a>') + '</span></label>' +
            '<p class="qf-er" id="jp-qer" role="alert"></p>' +
            '<button type="submit" id="jp-qs"><span>' + L("أرسل الطلب", "Send request") + '</span>' + I.arrow + '</button>' +
            '<p class="qf-dn" id="jp-qdn" role="status" hidden></p>' +
          '</form>' +
        '</div>' +
      "</div></section>" +

      '<section class="pg ct" id="jp-08"><div class="w">' +
        '<div class="ey rv">' + L("التواصل", "Contact") + '</div><h2 class="tt rv">' + L("لنصنع معاً<br><i>مساحتك الخضراء</i>", "Let\u2019s create<br><i>your green space</i>") + '</h2>' +
        '<p class="lead rv">' + L("عندكم مشروع قادم؟ كلمونا مباشرة، ونرتب زيارة للموقع في أقرب وقت يناسبكم.", "Have an upcoming project? Talk to us directly and we will arrange a site visit at a time that suits you.") + '</p>' +
        '<div class="bt rv"><a class="p" href="' + WA + '" target="_blank" rel="noopener">' + I.wa + L("تواصل عبر واتساب", "Chat on WhatsApp") + '</a>' +
          '<a class="s" href="/pages/profile' + (E ? "?lang=en" : "") + '">' + L("اطّلع على الملف التعريفي", "View our company profile") + '</a></div>' +
        '<div class="rows rv">' +
          '<a href="tel:+966555680472"><i>' + I.phone + '</i><span><small>' + L("الجوال وواتساب", "Mobile & WhatsApp") + '</small><b dir="ltr">+966 55 568 0472</b></span></a>' +
          '<a href="mailto:info@jarss.sa"><i>' + I.mail + '</i><span><small>' + L("البريد الإلكتروني", "Email") + '</small><b>info@jarss.sa</b></span></a>' +
          '<div><i>' + I.pin + '</i><span><small>' + L("العنوان", "Address") + '</small><b>' + L("الرياض، المملكة العربية السعودية", "Riyadh, Saudi Arabia") + '</b></span></div>' +
          '<a href="/"><i>' + I.globe + '</i><span><small>' + L("المتجر الإلكتروني", "Online store") + '</small><b>www.jarss.sa</b></span></a>' +
          '<a href="https://www.instagram.com/jarss_sa" target="_blank" rel="noopener"><i>' + I.ig + '</i><span><small>' + L("حساباتنا", "Social") + '</small><b>@JARSS_sa</b></span></a>' +
        "</div></div></section>" +
      '<div class="ft"><span class="lg"><img src="' + LOGO + '" alt="JARSS Gardens"></span><span class="lt">JARSS · LANDSCAPING · EXECUTION · CARE</span><span>' + L("© 2026 حدائق جارسس — الرياض", "© 2026 JARSS Gardens — Riyadh") + '</span></div>';
  }
  function html() {
    if (BIZ) return htmlBiz();
    var logos = (window.__JZ && window.__JZ.LOGOS) || [];
    var VD = [["الجودة","معايير عالية في كل تفصيل."],["الإخلاص","نعمل في كل مشروع كأنه مشروعنا."],["الالتزام","بالمواعيد والاتفاق من أول يوم."],["الابتكار","حلول خضراء تناسب مناخنا."],["المصداقية","وضوح في السعر والتنفيذ."]];
    var vals = ["الجودة", "الإخلاص", "الالتزام", "الابتكار", "المصداقية"];
    var mq = vals.concat(vals).map(function (v) { return "<span>" + v + "</span><em>✦</em>"; }).join("");
    return '' +
      '<div class="prog" id="jp-prog"></div>' +
      '<div class="bar" id="jp-bar"><a class="lg" href="/" aria-label="حدائق جارسس"><img src="' + LOGO + '" alt="حدائق جارسس"></a>' +
        '<span class="bx"><a class="lng" href="?lang=' + (LANG === "en" ? "ar" : "en") + '" lang="' + (LANG === "en" ? "ar" : "en") + '">' + (LANG === "en" ? "عربي" : "EN") + '</a><a class="cta" href="https://wa.me/966555680472" target="_blank" rel="noopener">' + I.wa + 'تواصل معنا</a></span></div>' +

      '<section class="cv" id="jp-top"><div class="ph"><img src="' + HERO + '" alt="" fetchpriority="high"></div><div class="frame"></div>' +
        '<div class="w in"><div><div class="yr lt">COMPANY PROFILE · MMXXVI</div>' +
          '<h1 class="rv">حدائق جارسس</h1><div class="en rv">JARSS GARDENS</div>' +
          '<div class="tri rv"><span><small>I</small>عائلة</span><span><small>II</small>ثقة</span><span><small>III</small>مستقبل</span></div>' +
          '<a class="scr" href="#jp-01"><i>' + I.down + '</i>اكتشف قصتنا</a></div>' +
          '<ol class="toc">' + CH.map(function (c) { return '<li><b>' + c[0] + '</b><a href="#jp-' + c[0] + '">' + c[1] + "</a></li>"; }).join("") + "</ol>" +
        "</div></section>" +

      '<section class="pg pap st grain" id="jp-01"><div class="w">' +
        '<div class="ey rv"><b>01</b>القصة</div>' +
        '<p class="q rv">همة السعوديين مثل جبل طويق، ولن تنكسر إلا إذا انهدّ هذا الجبل وتساوى بالأرض</p><cite class="rv">— صاحب السمو الملكي الأمير محمد بن سلمان</cite>' +
        '<div class="cols"><div>' +
          '<p class="lead rv">جارسس علامة سعودية انطلقت في <b>منتصف عام 2026</b>، وتقدّم خدمات متخصصة في الزراعة وتنسيق الحدائق والتسويق العقاري.</p>' +
          '<p class="b rv" style="margin-top:22px">وتشكّل حدائق جارسس نقطة الانطلاق لأعمالنا؛ إذ تقدّم خدمات الزراعة وتنسيق الحدائق والمساحات الخضراء في الرياض، إلى جانب متجر متخصص يوفّر النباتات والأشجار والتربة الزراعية وأنظمة الري والمبيدات ومختلف مستلزمات العناية بالحدائق.</p>' +
          '<p class="b rv">نحوّل المساحات إلى بيئات خضراء حية تجمع بين الجمال والاستدامة، ونخدم المشاريع السكنية والتجارية بفريق متخصص. وضمن استراتيجيتنا للنمو نتجه مستقبلاً إلى التوسع في إدارة المرافق لتقديم منظومة أعمال متكاملة.</p>' +
          '<div class="facts rv"><div><b>2026</b><span>عام التأسيس</span></div><div><b>RUH</b><span>الرياض، المملكة العربية السعودية</span></div></div>' +
        '</div><figure class="ph2 rl"><img src="' + W[0] + '" alt="من مشاريع حدائق جارسس" loading="lazy"><figcaption>من مشاريعنا في الرياض</figcaption></figure></div>' +
      "</div></section>" +

      '<section class="pg id" id="jp-02"><div class="w">' +
        '<div class="ey rv"><b>02</b>الهوية</div>' +
        '<h2 class="tt rv">ليست مجرد علامة،<br>بل <i>قصة بدأت من العائلة</i></h2>' +
        '<p class="sub rv">نمت جارسس على ثلاث ركائز تشكّل طريقتنا في العمل والتعامل مع كل عميل ومشروع.</p>' +
        '<ol class="pil">' +
          '<li class="rv"><span class="n">i.</span><h3>العائلة</h3><p>من العائلة بدأنا، وبروحها نتعامل مع كل عميل ومشروع.</p></li>' +
          '<li class="rv"><span class="n">ii.</span><h3>الثقة</h3><p>نبنيها بالوضوح والالتزام وجودة التنفيذ في كل تفصيل.</p></li>' +
          '<li class="rv"><span class="n">iii.</span><h3>المستقبل</h3><p>رؤية لبناء منظومة متكاملة تجمع بين الاحترافية والطموح.</p></li>' +
        "</ol></div></section>" +

      '<section class="vl" id="jp-03"><div class="w"><div class="ey rv"><b>03</b>القيم التي نعمل بها</div><div class="vg">' + VD.map(function (v, i) { return '<div class="rv"><i>' + ["I","II","III","IV","V"][i] + '</i><h3>' + v[0] + '</h3><p>' + v[1] + '</p></div>'; }).join("") + '</div></div></section>' +

      '<section class="pg pap sc2 grain" id="jp-04"><div class="w grid">' +
        '<div><div class="ey rv"><b>04</b>نطاق الأعمال</div><h2 class="tt rv">من الفكرة<br><i>إلى العناية</i></h2>' +
          '<p class="mut rv" style="margin-top:18px;max-width:420px">ثمانية مجالات متكاملة تغطي احتياجات المساحات الخضراء من التنسيق حتى الصيانة.</p>' +
          '<div class="cats rv"><span>تسوّق أقسام المتجر</span><div class="cg">' + CATS.map(function (c, i) { var A = window.__JARSS_ART || {}, k = ["outdoor", "indoor", "pots", "seating", "solar", "soil", "tools", "pesticide"][i], g = A[k] || A.leaf || ""; return '<a href="' + c[1] + '"><i>' + (g ? '<svg viewBox="0 0 96 96" aria-hidden="true">' + g + "</svg>" : "") + "</i><b>" + c[0] + "</b></a>"; }).join("") + "</div></div></div>" +
        '<ol class="lst">' + SCOPE.map(function (s) { return '<li class="rv"><h3>' + s[0] + "</h3><p>" + s[1] + "</p></li>"; }).join("") + "</ol>" +
      "</div></section>" +

      '<section class="pg nm grain" id="jp-05"><div class="w">' +
        '<div class="ey rv"><b>05</b>الأرقام</div><h2 class="tt rv">عامنا الأول<br><i>بلغة الأرقام</i></h2>' +
        '<div class="nms">' +
          [["14", "+", "مشروعاً منجزاً بعناية"], ["8", "", "حدائق منازل خاصة"], ["4", "", "مقاهٍ وكوفيهات"], ["2", "", "حدائق قصور"], ["120", "+", "منتجاً في المتجر"], ["9", "", "أقسام متخصصة"]]
            .map(function (n) { return '<div class="rv"><b><span data-n="' + n[0] + '">' + n[0] + "</span>" + (n[1] ? "<sup>" + n[1] + "</sup>" : "") + "</b><span>" + n[2] + "</span></div>"; }).join("") +
        "</div></div></section>" +

      '<section class="pg wk" id="jp-06"><div class="w"><div class="ey rv"><b>06</b>إلهام</div><h2 class="tt rv">أفكار <i>لمساحات استثنائية</i></h2></div>' +
        '<div class="rail" id="jp-rail">' + W.map(function (u, i) { return '<figure><div class="im"><img src="' + u + '" alt="' + WT[i] + '" loading="lazy"></div><figcaption><span>' + WT[i] + "</span><b>" + (i < 9 ? "0" : "") + (i + 1) + "</b></figcaption></figure>"; }).join("") + "</div>" +
        '<div class="w"><div class="rhint">اسحب لمشاهدة المزيد<i><b id="jp-rb"></b></i></div></div></section>' +

      '<section class="pg tr grain" id="jp-07"><div class="w">' +
        '<div class="ey rv"><b>07</b>الثقة</div><h2 class="tt rv">جهات <i>نعتز بثقتها</i></h2>' +
        (logos.length ? '<div class="lgs rv">' + logos.map(function (l) { return '<div><img src="' + l.src + '" alt="' + String(l.name || "").replace(/"/g, "") + '" loading="lazy"></div>'; }).join("") + "</div>" : "") +
        '<ul class="crt">' + CERTS.map(function (c) { return '<li class="rv"><span class="sl">' + I.seal + "</span><h3>" + c[0] + "</h3><p>" + c[1] + "</p><code>" + c[2] + "</code><small>" + c[3] + "</small></li>"; }).join("") + "</ul>" +
      "</div></section>" +

      '<section class="pg ct" id="jp-08"><div class="w">' +
        '<div class="ey rv"><b>08</b>شكراً لكم</div><h2 class="tt rv">لنصنع معاً<br><i>مساحتك الخضراء</i></h2>' +
        '<p class="lead rv">يسعدنا تواصلكم لمناقشة مشروعكم وتقديم عرض سعر يناسب احتياجاتكم.</p>' +
        '<div class="bt rv"><a class="p" href="https://wa.me/966555680472" target="_blank" rel="noopener">' + I.wa + 'تواصل عبر واتساب</a>' +
          '<a class="s" href="/pages/business-services#jz-quote">اطلب عرض سعر</a>' +
          '<button class="s" type="button" id="jp-print">' + I.print + "حفظ كملف PDF</button></div>" +
        '<div class="rows rv">' +
          '<a href="tel:+966555680472"><i>' + I.phone + '</i><span><small>الجوال وواتساب</small><b>+966 55 568 0472</b></span></a>' +
          '<a href="mailto:info@jarss.sa"><i>' + I.mail + '</i><span><small>البريد الإلكتروني</small><b>info@jarss.sa</b></span></a>' +
          '<div><i>' + I.pin + '</i><span><small>العنوان</small><b>الرياض، المملكة العربية السعودية</b></span></div>' +
          '<a href="/"><i>' + I.globe + '</i><span><small>المتجر الإلكتروني</small><b>www.jarss.sa</b></span></a>' +
          '<a href="https://www.instagram.com/jarss_sa" target="_blank" rel="noopener"><i>' + I.ig + '</i><span><small>حساباتنا</small><b>@JARSS_sa</b></span></a>' +
        "</div></div></section>" +
      '<div class="ft"><span class="lg"><img src="' + LOGO + '" alt="JARSS Gardens"></span><span class="lt">JARSS · FAMILY · TRUST · FUTURE</span><span>© 2026 حدائق جارسس — الرياض</span></div>';
  }

  function mount() {
    if (document.getElementById("jp")) return true;
    var main = document.querySelector("main");
    if (!main || !document.head) return false;
    var bizEl = BIZ ? document.getElementById("jarss-biz") : null;

    var st = document.createElement("style"); st.id = "jp-css"; st.textContent = CSS; document.head.appendChild(st);
    var sec = document.createElement("section"); sec.className = "jp-host";
    var root = document.createElement("div"); root.id = "jp"; root.innerHTML = html();
    if (LANG === "en") { if (!BIZ) tr(root); root.classList.add("en"); root.setAttribute("dir", "ltr"); root.setAttribute("lang", "en"); }
    sec.appendChild(root); main.insertBefore(sec, main.firstChild);
    if (BIZ) {
      document.documentElement.classList.remove("jb-on");
      ["jb-bar", "jb-prog"].forEach(function (id) { var e = document.getElementById(id); if (e) e.parentNode.removeChild(e); });
      ["jz-quote", "jz-modal"].forEach(function (id) { var k = document.getElementById(id); if (!k || !bizEl) return; while (k.parentElement && k.parentElement !== bizEl) k = k.parentElement; if (k.parentElement === bizEl) k.classList.add("jb-keep"); });
      qfInit();
      document.title = LANG === "en" ? "Business & Projects | JARSS Gardens" : "خدمات الشركات والمشاريع | حدائق جارسس";
      if (location.hash === "#jz-quote") setTimeout(function () { var q = document.getElementById("jp-07"); if (q) q.scrollIntoView(); }, 300);
    }
    var mr = BIZ ? null : document.querySelector('meta[name="robots"]');
    if (!BIZ) {
    if (!mr) { mr = document.createElement("meta"); mr.name = "robots"; document.head.appendChild(mr); }
    mr.content = "noindex, nofollow";
    document.title = LANG === "en" ? "Company Profile | JARSS Gardens" : "الملف التعريفي | حدائق جارسس";
    }
    var tc = document.querySelector('meta[name="theme-color"]');
    if (!tc) { tc = document.createElement("meta"); tc.name = "theme-color"; document.head.appendChild(tc); }
    tc.content = "#0B1711";

    root.querySelectorAll('a[href^="#jp-"]').forEach(function (a) {
      a.addEventListener("click", function (e) { var t = document.getElementById(a.getAttribute("href").slice(1)); if (t) { e.preventDefault(); t.scrollIntoView({ behavior: "smooth" }); } });
    });
    var pb = document.getElementById("jp-print");
    if (pb) pb.addEventListener("click", function () {
      root.querySelectorAll(".rv,.rl").forEach(function (e) { e.classList.add("on"); });
      root.querySelectorAll("img[loading=lazy]").forEach(function (i) { i.loading = "eager"; });
      setTimeout(function () { window.print(); }, 500);
    });
    var bar = document.getElementById("jp-bar"), prog = document.getElementById("jp-prog"), tick = false;
    function onScroll() {
      tick = false;
      var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
      bar.classList.toggle("sc", y > 40);
      prog.style.width = (h > 0 ? Math.min(100, y / h * 100) : 0) + "%";
    }
    window.addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
    var rail = document.getElementById("jp-rail"), rb = document.getElementById("jp-rb");
    if (rail && rb) rail.addEventListener("scroll", function () {
      var m = rail.scrollWidth - rail.clientWidth; var p = m > 0 ? Math.abs(rail.scrollLeft) / m : 0;
      rb.style.right = (p * 86) + "%";
    }, { passive: true });
    var els = root.querySelectorAll(".rv,.rl,.sc2 .lst li");
    if ("IntersectionObserver" in window) {
      var ob = new IntersectionObserver(function (en) {
        en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("on"); ob.unobserve(x.target); } });
      }, { rootMargin: "0px 0px -8% 0px" });
      els.forEach(function (e) { ob.observe(e); });
      var nums = root.querySelectorAll(".nms [data-n]");
      var ob2 = new IntersectionObserver(function (en) {
        en.forEach(function (x) {
          if (!x.isIntersecting) return; ob2.unobserve(x.target);
          var t = +x.target.getAttribute("data-n"), s = performance.now(), d = 1400;
          (function f(n) { var k = Math.min(1, (n - s) / d); x.target.textContent = Math.round(t * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(s);
        });
      }, { threshold: .5 });
      nums.forEach(function (n) { if (+n.getAttribute("data-n") >= 10) ob2.observe(n); });
    } else els.forEach(function (e) { e.classList.add("on"); });
    return true;
  }
  function go() { if (!mount()) setTimeout(go, 120); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
/* ===== جارسس: المدونة، التقييمات، بيانات السيو المنظمة ===== */
(function () {
  "use strict";
  if (window.__jarssBlog) return; window.__jarssBlog = 1;
  var D = document, H = D.documentElement;
  var PATH = location.pathname.replace(/\/+$/, "") || "/";
  var EN = /^\/en(-[a-z]{2})?(\/|$)/i.test(PATH) || H.lang === "en";
  var P = PATH.replace(/^\/(ar|en)(-[a-z]{2})?(?=\/|$)/i, "") || "/";
  var ORIGIN = "https://jarss.sa";
  var WA = "966555680472", GBP = "https://maps.google.com/maps?cid=3360242626102560529", GREV = "https://g.page/r/CREH-Hfd-qEuECA/review";
  var SRC = (function () { var s = D.querySelector('script[src*="jarss-cdn"]'); return s ? s.src : ""; })();
  var DATA = SRC ? SRC.replace(/jarss-app(\.min)?\.js.*$/, "") + "data/" : "https://cdn.jsdelivr.net/gh/jarssGardens/jarss-cdn@main/data/";
  var LOGO_PNG = "https://cdn.jsdelivr.net/gh/jarssGardens/jarss-cdn@main/data/logo.png";
  function L(a, e) { return EN ? e : a; }
  function onReady(fn) { if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", fn); else fn(); }
  function get(u) { return fetch(u, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ld(obj, id) { if (D.getElementById(id)) return; var s = D.createElement("script"); s.type = "application/ld+json"; s.id = id; s.textContent = JSON.stringify(obj); D.head.appendChild(s); }
  function hasLd(re) { return [].some.call(D.querySelectorAll('script[type="application/ld+json"]'), function (s) { return re.test(s.textContent); }); }
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString(EN ? "en-GB" : "ar-SA-u-ca-gregory-nu-latn", { day: "numeric", month: "long", year: "numeric" }); } catch (e) { return iso.slice(0, 10); } }
  function css(t, id) { if (D.getElementById(id)) return; var s = D.createElement("style"); s.id = id; s.textContent = t; D.head.appendChild(s); }

  var F = "inherit";
  var BASE_CSS =
    "html.jbg-on main>*:not(.jbg-host){display:none!important}" +
    ".jbg-host{color:#12261A;padding:0 16px clamp(40px,6vw,72px)}.jbg-host *{box-sizing:border-box}" +
    ".jbg-w{max-width:1160px;margin:0 auto}.jbg-r{max-width:760px;margin:0 auto}" +
    ".jbg-ey{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;color:#8C6A2F;letter-spacing:.04em}.jbg-ey:before{content:'';width:22px;height:1px;background:#B49A70}" +
    ".jbg-hd{padding:clamp(26px,5vw,48px) 0 clamp(18px,3vw,28px)}.jbg-hd h1{margin:8px 0 6px;font-size:clamp(26px,3.4vw,38px);line-height:1.4;font-weight:800;color:#12261A}.jbg-hd p{margin:0;font-size:15px;line-height:1.9;color:#4B5D50;max-width:560px}" +
    ".jbg-g{display:grid;gap:18px;grid-template-columns:1fr}@media(min-width:640px){.jbg-g{grid-template-columns:repeat(2,1fr)}}@media(min-width:1000px){.jbg-g{grid-template-columns:repeat(3,1fr)}}" +
    ".jbg-c{display:flex;flex-direction:column;background:#fff;border:1px solid rgba(19,80,41,.12);border-radius:22px;overflow:hidden;text-decoration:none!important;color:inherit;transition:transform .25s,box-shadow .25s,border-color .25s}.jbg-c:hover{transform:translateY(-3px);box-shadow:0 16px 40px rgba(13,56,32,.10);border-color:rgba(19,80,41,.22)}" +
    ".jbg-c figure{margin:0;aspect-ratio:4/3;overflow:hidden;background:#fff;border-bottom:1px solid rgba(19,80,41,.08)}.jbg-c img{width:100%;height:100%;object-fit:contain;display:block}" +
    ".jbg-c div{padding:16px 18px 20px;display:flex;flex-direction:column;gap:8px;flex:1}.jbg-c time{font-size:12.5px;color:#6E7F72}.jbg-c h2,.jbg-c h3{margin:0;font-size:17.5px;line-height:1.6;font-weight:800;color:#12261A}.jbg-c p{margin:0;font-size:14px;line-height:1.85;color:#4B5D50;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}.jbg-c span{margin-top:auto;padding-top:4px;font-size:14px;font-weight:700;color:#135029}" +
    ".jbg-g.one{grid-template-columns:1fr}@media(min-width:900px){.jbg-g.one .jbg-c{flex-direction:row}.jbg-g.one figure{flex:0 0 56%;aspect-ratio:16/10}.jbg-g.one .jbg-c div{padding:32px;justify-content:center}.jbg-g.one h2,.jbg-g.one h3{font-size:24px}.jbg-g.one p{font-size:15.5px}}" +
    ".jbg-ah{padding:clamp(22px,4vw,40px) 0 18px}.jbg-ah a.bk{font-size:14px;font-weight:600;color:#135029;text-decoration:none}.jbg-ah h1{margin:12px 0 0;font-size:clamp(26px,3.6vw,40px);line-height:1.45;font-weight:800;color:#12261A}.jbg-meta{margin-top:10px;font-size:13.5px;color:#6E7F72;display:flex;gap:8px;flex-wrap:wrap}" +
    ".jbg-cv{margin:0 0 8px;border-radius:24px;overflow:hidden;background:#EEF3EC;border:1px solid rgba(19,80,41,.10)}.jbg-cv img{width:100%;height:auto;display:block}" +
    ".jbg-lead{margin:18px 0 0;font-size:18px;line-height:1.9;color:#2E4034;font-weight:500}" +
    ".jbg-b{padding-top:14px;font-size:17.5px;line-height:1.95;color:#24372B}.jbg-b p{margin:0 0 1.2em}.jbg-b h2{margin:1.7em 0 .55em;font-size:clamp(21px,2.4vw,25px);line-height:1.5;font-weight:800;color:#0D3820}.jbg-b h3{margin:1.4em 0 .5em;font-size:19px;font-weight:800;color:#0D3820}.jbg-b ul,.jbg-b ol{margin:0 0 1.2em;padding-inline-start:1.3em}" +
    ".jbg-b a{color:#135029;font-weight:600;text-decoration:underline;text-underline-offset:3px;text-decoration-color:#B49A70}.jbg-b small{display:block;margin-top:2em;padding-top:1.1em;border-top:1px solid rgba(19,80,41,.12);font-size:13px;line-height:1.9;color:#6E7F72}.jbg-b small a{font-weight:400}.jbg-b img{max-width:100%;height:auto;border-radius:16px}" +
    ".jbg-cta{position:relative;margin:36px 0 0;padding:clamp(22px,4vw,36px);border-radius:28px;overflow:hidden;background:linear-gradient(135deg,rgba(255,255,255,.85),rgba(232,241,229,.7));border:1px solid rgba(19,80,41,.12);box-shadow:0 18px 50px rgba(13,56,32,.08)}.jbg-cta:before{content:'';position:absolute;inset:0 0 auto;height:3px;background:linear-gradient(90deg,transparent,#B49A70,#135029,#B49A70,transparent);opacity:.7}" +
    ".jbg-cta h2{margin:8px 0 8px;font-size:clamp(20px,2.4vw,26px);line-height:1.5;font-weight:800;color:#12261A}.jbg-cta p{margin:0;font-size:15px;line-height:1.9;color:#4B5D50}" +
    ".jbg-cta a,.jbg-btn{display:inline-flex;align-items:center;gap:10px;margin-top:18px;height:50px;padding:0 24px;border-radius:14px;background:linear-gradient(135deg,#135029,#0D3820);color:#fff!important;font-weight:700;font-size:15px;text-decoration:none!important;box-shadow:0 10px 24px rgba(19,80,41,.22);transition:transform .2s}.jbg-cta a:hover,.jbg-btn:hover{transform:translateY(-1px)}.jbg-cta svg,.jbg-btn svg{width:18px;height:18px}" +
    ".jbg-btn.o{background:#fff;color:#135029!important;border:1px solid rgba(19,80,41,.25);box-shadow:none}" +
    ".jbg-more{margin-top:44px}.jbg-more h2{font-size:20px;font-weight:800;color:#12261A;margin:0 0 16px}" +
    ".jbg-sec .jbg-hc{text-align:center;max-width:620px;margin:0 auto 26px}.jbg-sec .jbg-hc .jbg-ey{justify-content:center}.jbg-sec .jbg-hc .jbg-ey:after{content:'';width:22px;height:1px;background:#B49A70}.jbg-sec .jbg-hc p{margin:8px 0 0;font-size:15px;line-height:1.9;color:#4B5D50}.jbg-sec .jbg-ft{text-align:center;margin-top:22px}" +
    ".jbg-pan{position:relative;max-width:1160px;margin:0 auto;display:grid;grid-template-columns:1fr;gap:26px;align-items:center;padding:clamp(24px,4vw,48px);border-radius:28px;overflow:hidden;background:linear-gradient(135deg,rgba(255,255,255,.82),rgba(232,241,229,.66));border:1px solid rgba(19,80,41,.12);box-shadow:0 18px 50px rgba(13,56,32,.08)}.jbg-pan:before{content:'';position:absolute;inset:0 0 auto;height:3px;background:linear-gradient(90deg,transparent,#B49A70,#135029,#B49A70,transparent);opacity:.7}@media(min-width:900px){.jbg-pan{grid-template-columns:1.15fr .85fr;gap:48px}}" +
    ".jbg-gv{display:flex;flex-direction:column;align-items:center;gap:12px;padding:28px 20px;border-radius:22px;background:#fff;border:1px solid rgba(19,80,41,.10);text-align:center}.jbg-gv .gl{width:46px;height:46px}#jbg-rv .jbg-gv .st{color:#C8A96A;font-size:28px;letter-spacing:6px;line-height:1}@media(max-width:599px){#jbg-rv .gb .jbg-btn{flex:1 1 100%;justify-content:center;margin-top:0}#jbg-rv .gb{gap:10px;margin-top:16px}}#jbg-rv{padding-bottom:clamp(28px,5vw,56px)}.jbg-gv b{font-size:16px;font-weight:800;color:#12261A}.jbg-gv small{font-size:13px;color:#6E7F72}" +
    ".jbg-sec{padding:clamp(28px,5vw,56px) 16px 0}.jbg-sec .jbg-top{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin-bottom:18px;flex-wrap:wrap}.jbg-sec h2.t{margin:8px 0 0;font-size:clamp(21px,2.6vw,30px);line-height:1.45;font-weight:800;color:#12261A}.jbg-sec .all{font-size:14px;font-weight:700;color:#135029;text-decoration:none}";

  var ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"' + (EN ? "" : ' style="transform:scaleX(-1)"') + '><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function host() {
    var main = D.querySelector("main"); if (!main) return null;
    var h = main.querySelector(".jbg-host"); if (h) return h;
    h = D.createElement("section"); h.className = "jbg-host"; main.insertBefore(h, main.firstChild);
    css(BASE_CSS, "jbg-css"); H.classList.add("jbg-on");
    return h;
  }
  function t(o) { return o ? (EN ? (o.en || o.ar) : (o.ar || o.en)) : ""; }
  function card(p) {
    return '<a class="jbg-c" href="' + (EN ? "/en" : "") + "/blogs/" + p.slug + '"><figure><img src="' + esc(p.cover_medium || p.cover) + '" alt="' + esc(t(p.alt)) + '" loading="lazy"></figure><div><time datetime="' + p.published + '">' + fmtDate(p.published) + "</time><h2>" + esc(t(p.title)) + "</h2><p>" + esc(t(p.snippet)) + "</p><span>" + L("اقرأ المقال", "Read article") + "</span></div></a>";
  }
  function cta() {
    return '<aside class="jbg-cta"><div class="jbg-ey">' + L("للشركات والمشاريع", "For companies & projects") + "</div><h2>" + L("خدمات الشركات والمشاريع", "Business & project services") + "</h2><p>" +
      L("توريد الأشجار والنباتات والثيل، وتنفيذ أعمال التشجير والري، وعقود الصيانة للمطورين والمقاولين والمنشآت في الرياض.", "Tree, plant and turf supply, planting and irrigation works, and maintenance contracts for developers, contractors and institutions in Riyadh.") +
      '</p><a href="' + ORIGIN + "/pages/business-services" + (EN ? "?lang=en" : "") + '">' + L("اطلع على خدماتنا", "View our services") + ARR + "</a></aside>";
  }
  function articleLd(p) {
    if (hasLd(/"(BlogPosting|Article|NewsArticle)"/)) return;
    var url = ORIGIN + (EN ? "/en" : "") + "/blogs/" + p.slug;
    ld({ "@context": "https://schema.org", "@type": "BlogPosting", mainEntityOfPage: { "@type": "WebPage", "@id": url }, headline: t(p.title), description: t(p.snippet), image: [p.cover], datePublished: p.published, dateModified: p.updated || p.published, inLanguage: EN ? "en" : "ar",
      author: { "@type": "Organization", name: "حدائق جارسس | JARSS Gardens", url: ORIGIN },
      publisher: { "@type": "Organization", name: "حدائق جارسس | JARSS Gardens", url: ORIGIN, logo: { "@type": "ImageObject", url: LOGO_PNG } } }, "jbg-ld-article");
  }
  function blogList(data) {
    var h = host(); if (!h) return;
    var posts = (data.posts || []).slice().sort(function (a, b) { return a.published < b.published ? 1 : -1; });
    h.innerHTML = '<div class="jbg-w"><div class="jbg-hd"><div class="jbg-ey">' + L("مدونة جارسس", "JARSS Journal") + "</div><h1>" + L("المدونة", "Blog") + "</h1><p>" +
      L("مقالات عملية عن الأشجار والنباتات وتنسيق الحدائق في مناخ الرياض.", "Practical articles on trees, plants and landscaping in Riyadh's climate.") + '</p></div><div class="jbg-g' + (posts.length === 1 ? " one" : "") + '">' + posts.map(card).join("") + "</div></div>";
    D.title = L("المدونة | حدائق جارسس", "Blog | JARSS Gardens");
  }
  function article(data, slug) {
    var p = (data.posts || []).filter(function (x) { return x.slug === slug; })[0];
    if (!p || !t(p.content)) { genericArticle(); return; }
    articleLd(p);
    var h = host(); if (!h) return;
    var body = t(p.content), words = body.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length, mins = Math.max(1, Math.round(words / 200));
    var others = (data.posts || []).filter(function (x) { return x.slug !== slug; }).slice(0, 3);
    h.innerHTML = '<article class="jbg-r"><div class="jbg-ah"><a class="bk" href="' + (EN ? "/en" : "") + '/blogs">' + L("→ المدونة", "← Blog") + "</a><h1>" + esc(t(p.title)) + '</h1><div class="jbg-meta"><time datetime="' + p.published + '">' + fmtDate(p.published) + "</time><span>·</span><span>" + L(mins + " دقائق قراءة", mins + " min read") + '</span></div></div><figure class="jbg-cv"><img src="' + esc(p.cover) + '" alt="' + esc(t(p.alt)) + '" fetchpriority="high"></figure><p class="jbg-lead">' + esc(t(p.snippet)) + '</p><div class="jbg-b">' + body + "</div>" + cta() +
      (others.length ? '<section class="jbg-more"><h2>' + L("مقالات أخرى", "More articles") + '</h2><div class="jbg-g">' + others.map(card).join("") + "</div></section>" : "") + "</article>";
  }
  function genericArticle() {
    var main = D.querySelector("main"); if (!main || main.querySelector(".jbg-cta")) return;
    css(BASE_CSS, "jbg-css");
    var w = D.createElement("div"); w.className = "jbg-host"; w.style.padding = "0 0 40px"; w.innerHTML = '<div class="jbg-r">' + cta() + "</div>"; main.appendChild(w);
    var og = D.querySelector('meta[property="og:image"]'), h1 = D.querySelector("main h1");
    if (h1 && !hasLd(/"(BlogPosting|Article)"/)) ld({ "@context": "https://schema.org", "@type": "BlogPosting", headline: h1.textContent.trim(), image: og ? [og.content] : undefined, mainEntityOfPage: location.href.split("?")[0],
      publisher: { "@type": "Organization", name: "حدائق جارسس | JARSS Gardens", logo: { "@type": "ImageObject", url: LOGO_PNG } } }, "jbg-ld-article");
  }

  /* ===== رابط المدونة في الهيدر والفوتر (يُنسخ من رابط موجود) ===== */
  function navLinks() {
    var href = (EN ? "/en" : "") + "/blogs", label = L("المدونة", "Blog");
    [["header", /\/pages\/(contact-us|about-us|services)|\/categories/], ["footer", /\/pages\/(about-us|contact-us|services)/]].forEach(function (z) {
      var root = D.querySelector(z[0]); if (!root || root.querySelector('a[href$="/blogs"],a[href*="/blogs?"],.jbg-nav')) return;
      var refs = [].filter.call(root.querySelectorAll("a[href]"), function (a) { return z[1].test(a.getAttribute("href")) && a.textContent.trim().length < 40; });
      var ref = refs[refs.length - 1]; if (!ref) return;
      var item = ref.closest("li") || ref, clone = item.cloneNode(true), a = clone.tagName === "A" ? clone : clone.querySelector("a");
      if (!a) return; a.setAttribute("href", href); a.classList.add("jbg-nav"); a.removeAttribute("aria-current");
      var tn = null, w = D.createTreeWalker(a, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) { if (n.nodeValue.trim()) { tn = n; break; } }
      if (tn) tn.nodeValue = label; else a.textContent = label;
      item.parentNode.insertBefore(clone, item.nextSibling);
    });
  }

  /* ===== LocalBusiness في الرئيسية ===== */
  function localBusiness() {
    if (P !== "/") return;
    ld({ "@context": "https://schema.org", "@type": ["LocalBusiness", "GardenStore"], "@id": ORIGIN + "/#business", hasMap: GBP, identifier: { "@type": "PropertyValue", propertyID: "Google Place ID", value: "ChIJ3YuBY8lsRI4REQf4d936oS4" }, name: "حدائق جارسس | JARSS Gardens", url: ORIGIN, logo: LOGO_PNG, image: LOGO_PNG,
      telephone: "+966555680472", email: "Info@jarss.sa",
      address: { "@type": "PostalAddress", addressLocality: "الرياض", addressRegion: "منطقة الرياض", addressCountry: "SA" }, areaServed: { "@type": "City", name: "الرياض" },
      openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"], opens: "09:00", closes: "23:00" }],
      sameAs: [GBP, "https://www.instagram.com/jarss_sa"] }, "jbg-ld-local");
  }

  /* ===== الرئيسية: «من المدونة» + «آراء عملائنا» (بدون أي Schema للتقييمات) ===== */
  function homeAnchor() { return D.getElementById("jh-nl") || D.querySelector("footer"); }
  function homeBlog(data) {
    if (P !== "/" || D.getElementById("jbg-hb")) return;
    var posts = (data.posts || []).slice().sort(function (a, b) { return a.published < b.published ? 1 : -1; }).slice(0, 3);
    var an = homeAnchor(); if (!posts.length || !an) return;
    css(BASE_CSS.replace(/^"html\.jbg-on[^"]*"\s*\+\s*/, ""), "jbg-css-home");
    var s = D.createElement("section"); s.id = "jbg-hb"; s.className = "jbg-sec";
    s.innerHTML = '<div class="jbg-w"><div class="jbg-hc"><span class="jbg-ey">' + L("مدونة جارسس", "JARSS Journal") + '</span><h2 class="t">' + L("من المدونة", "From the blog") + "</h2><p>" + L("خبرة الميدان في زراعة الأشجار والعناية بها في مناخ الرياض.", "Field know-how on planting and caring for trees in Riyadh's climate.") + '</p></div><div class="jbg-g' + (posts.length === 1 ? " one" : "") + '">' + posts.map(card).join("").replace(/<h2>/g, "<h3>").replace(/<\/h2>/g, "</h3>") + '</div><div class="jbg-ft"><a class="jbg-btn o" href="' + (EN ? "/en" : "") + '/blogs">' + L("كل المقالات", "All articles") + ARR + "</a></div></div>";
    an.parentNode.insertBefore(s, D.getElementById("jbg-rv") || an);
  }
  function testimonials(data) {
    if (P !== "/" || D.getElementById("jbg-rv")) return;
    var an = homeAnchor(); if (!an) return;
    css(BASE_CSS.replace(/^"html\.jbg-on[^"]*"\s*\+\s*/, ""), "jbg-css-home");
    css("#jbg-rv .rg{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:2px 2px 14px;margin-inline:-2px}#jbg-rv .rg::-webkit-scrollbar{display:none}#jbg-rv .rg>blockquote{flex:0 0 84%;scroll-snap-align:center}#jbg-rv .dots{display:flex;justify-content:center;gap:7px;margin:2px 0 6px}#jbg-rv .dots i{width:7px;height:7px;border-radius:99px;background:rgba(19,80,41,.18);transition:all .3s}#jbg-rv .dots i.on{width:20px;background:#135029}@media(min-width:760px){#jbg-rv .rg{display:grid;overflow:visible;padding:0;margin:0}#jbg-rv .rg>blockquote{flex:none}#jbg-rv .dots{display:none}}@media(min-width:760px){#jbg-rv .rg{grid-template-columns:repeat(var(--n,3),minmax(0,1fr));max-width:calc(var(--n,3) * 380px);margin-inline:auto}}#jbg-rv blockquote{margin:0;padding:22px;background:#fff;border:1px solid rgba(19,80,41,.12);border-radius:22px;display:flex;flex-direction:column;gap:12px}#jbg-rv .st{color:#B49A70;letter-spacing:2px;font-size:16px}#jbg-rv blockquote p{margin:0;font-size:15px;line-height:1.9;color:#2E4034}#jbg-rv cite{font-style:normal;font-size:14px;font-weight:800;color:#12261A;margin-top:auto}#jbg-rv .gb{margin-top:6px;display:flex;gap:10px;flex-wrap:wrap}#jbg-rv .jbg-ft.gb{display:flex}#jbg-rv .note{margin:6px 0 0;font-size:15px;line-height:1.9;color:#4B5D50;max-width:560px}", "jbg-rv-css");
    var list = (data.reviews || []).filter(function (r) { return r && r.text && r.name && r.rating >= 4; });
    var s = D.createElement("section"); s.id = "jbg-rv"; s.className = "jbg-sec";
    var cards = list.length >= 1 ? '<div class="rg" style="--n:' + Math.min(list.length, 3) + '">' + list.slice(0, 6).map(function (r) { var nm = String(r.name).trim().split(/\s+/)[0]; return '<blockquote><span class="st" aria-label="' + r.rating + '/5">' + "★★★★★".slice(0, Math.round(r.rating)) + "</span><p>" + esc(r.text) + "</p><cite>" + esc(nm) + "</cite></blockquote>"; }).join("") + "</div>" + (list.length > 1 ? '<div class="dots" aria-hidden="true">' + list.slice(0, 6).map(function (r, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") + "</div>" : "") :'<p class="note">' + L("تجربتك تهمنا، وتقييمك يساعد غيرك يختار بثقة.", "Your experience matters, and your review helps others choose with confidence.") + "</p>";
    var G = '<svg class="gl" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.8 2.3-8.5 2.3-6.3 0-11.6-4.2-13.5-10l-7.9 6.1C6.6 42.6 14.6 48 24 48z"/></svg>';
    s.innerHTML = (list.length >= 1 ? '<div class="jbg-w"><div class="jbg-hc"><span class="jbg-ey">' + L("تقييمات قوقل", "Google reviews") + '</span><h2 class="t">' + L("آراء عملائنا", "What our clients say") + "</h2></div>" + cards + '<div class="jbg-ft gb" style="justify-content:center">' :
      '<div class="jbg-pan"><div><span class="jbg-ey">' + L("تقييمات قوقل", "Google reviews") + '</span><h2 class="t">' + L("آراء عملائنا", "What our clients say") + "</h2>" + cards + '<div class="gb">') +
      '<a class="jbg-btn" href="' + GBP + '" target="_blank" rel="noopener">' + L("اقرأ تقييماتنا في قوقل", "Read our Google reviews") + '</a><a class="jbg-btn o" href="' + GREV + '" target="_blank" rel="noopener">' + L("قيّمنا في قوقل", "Rate us on Google") + "</a></div>" +
      (list.length >= 1 ? "</div>" : '</div><div class="jbg-gv">' + G + '<span class="st">★★★★★</span><b>' + L("حدائق جارسس على خرائط قوقل", "JARSS Gardens on Google Maps") + "</b><small>" + L("الرياض", "Riyadh") + "</small></div></div>");
    an.parentNode.insertBefore(s, an);
    var rg = s.querySelector(".rg"), dots = s.querySelectorAll(".dots i");
    if (rg && dots.length) rg.addEventListener("scroll", function () {
      var kids = rg.children, best = 0, bd = 1e9, mid = rg.getBoundingClientRect().left + rg.clientWidth / 2;
      for (var i = 0; i < kids.length; i++) { var b = kids[i].getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid); if (d < bd) { bd = d; best = i; } }
      for (var j = 0; j < dots.length; j++) dots[j].className = j === best ? "on" : "";
    }, { passive: true });
  }

  /* ===== «قيّمنا في قوقل» في صفحة تواصل معنا ===== */
  function contactRate() {
    if (!/^\/pages\/(contact-us|business-services)$/.test(P) || D.getElementById("jbg-rate")) return;
    var main = D.querySelector("main"); if (!main) return;
    css("#jbg-rate{width:min(760px,100% - 32px);margin:28px auto 48px;padding:20px 22px;border:1px solid rgba(19,80,41,.12);border-radius:22px;background:#fff;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;}#jbg-rate p{margin:0;font-size:15.5px;color:#33433A}#jbg-rate a{padding:12px 22px;border-radius:14px;background:linear-gradient(135deg,#135029,#0D3820);color:#fff!important;font-size:14.5px;font-weight:700;text-decoration:none!important}", "jbg-rate-css");
    var d = D.createElement("div"); d.id = "jbg-rate";
    d.innerHTML = "<p>" + L("تجربتك معنا تهمنا.", "Your experience matters to us.") + '</p><a href="' + GREV + '" target="_blank" rel="noopener">' + L("قيّمنا في قوقل", "Rate us on Google") + "</a>";
    main.appendChild(d);
  }


  /* ===== تطبيق ويب: أيقونة الشاشة الرئيسية + بطاقة «أضف التطبيق» للآيفون ===== */
  function pwa() {
    // وضع تجربة خاص بالمالك: يتفعّل فقط بفتح jarss.sa/?jarss_app=1 مرة من جوالك (ويتوقف بـ ?jarss_app=0). باقي العملاء ما يشوفون أي شي.
    try {
      var q = location.search.match(/[?&]jarss_app=([01])/);
      if (q) { localStorage.setItem("jarss_app_test", q[1]); localStorage.removeItem("jarss_app_hint"); }
      if (localStorage.getItem("jarss_app_test") !== "1") return;
    } catch (e) { return; }
    var base = DATA, hd = D.head;
    function meta(n, c) { if (D.querySelector('meta[name="' + n + '"]')) return; var m = D.createElement("meta"); m.name = n; m.content = c; hd.appendChild(m); }
    meta("apple-mobile-web-app-capable", "yes"); meta("mobile-web-app-capable", "yes");
    meta("apple-mobile-web-app-title", L("جارسس", "JARSS")); meta("apple-mobile-web-app-status-bar-style", "default"); meta("application-name", L("حدائق جارسس", "JARSS Gardens"));
    if (!D.querySelector('meta[name="theme-color"]')) meta("theme-color", "#ffffff");
    [].forEach.call(D.querySelectorAll('link[rel="apple-touch-icon"]'), function (l) { l.parentNode.removeChild(l); });
    var ic = D.createElement("link"); ic.rel = "apple-touch-icon"; ic.sizes = "180x180"; ic.href = base + "icon-180.png"; hd.appendChild(ic);
    if (!D.querySelector('link[rel="manifest"]')) {
      var mf = { name: "حدائق جارسس | JARSS Gardens", short_name: L("جارسس", "JARSS"), start_url: ORIGIN + (EN ? "/en/" : "/") + "?source=app", scope: ORIGIN + "/", display: "standalone", background_color: "#ffffff", theme_color: "#ffffff", lang: EN ? "en" : "ar", dir: EN ? "ltr" : "rtl",
        icons: [{ src: base + "icon-192.png", sizes: "192x192", type: "image/png" }, { src: base + "icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" }] };
      var lm = D.createElement("link"); lm.rel = "manifest"; lm.href = "data:application/manifest+json," + encodeURIComponent(JSON.stringify(mf)); hd.appendChild(lm);
    }
    // بطاقة الإرشاد: آيفون + سفاري فقط، مو داخل التطبيق، من ثاني زيارة، مرة كل 30 يوم، وما تطلع في السلة والدفع
    var ua = navigator.userAgent, ios = /iPhone|iPod/.test(ua), safari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|Instagram|FBAN|FBAV|Snapchat|TikTok|Twitter|LinkedIn|GSA/.test(ua);
    var stand = navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches);
    if (!ios || !safari || stand || /\/(cart|checkout|account|auth|login|orders)/.test(P)) return;
    var k = "jarss_app_hint", now = Date.now(), st = {};
    try { st = JSON.parse(localStorage.getItem(k) || "{}"); } catch (e) {}
    st.v = (st.v || 0) + 1; try { localStorage.setItem(k, JSON.stringify(st)); } catch (e) {}
    if (st.t && now - st.t < 864e5) return;
    setTimeout(function () {
      if (D.getElementById("jbg-app")) return;
      css("#jbg-app{position:fixed;inset-inline:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:99999;background:#fff;border:1px solid rgba(19,80,41,.14);border-radius:22px;box-shadow:0 18px 50px rgba(13,56,32,.18);padding:16px 16px 14px;display:flex;gap:14px;align-items:flex-start;color:#12261A;animation:jbgUp .45s ease}@keyframes jbgUp{from{transform:translateY(30px);opacity:0}}" +
        "#jbg-app img{width:54px;height:54px;border-radius:14px;border:1px solid rgba(19,80,41,.12);flex:none}#jbg-app b{display:block;font-size:15px;font-weight:800;margin-bottom:4px}#jbg-app p{margin:0;font-size:13.5px;line-height:1.8;color:#4B5D50}#jbg-app svg{width:17px;height:17px;vertical-align:-3px;color:#135029}" +
        "#jbg-app .x{position:absolute;inset-inline-end:8px;top:6px;border:0;background:none;font-size:22px;line-height:1;color:#6E7F72;padding:6px;cursor:pointer}", "jbg-app-css");
      var SH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
      var d = D.createElement("div"); d.id = "jbg-app"; d.setAttribute("role", "dialog");
      d.innerHTML = '<img src="' + base + 'icon-180.png" alt=""><div><b>' + L("أضف جارسس إلى شاشة جوالك", "Add JARSS to your Home Screen") + "</b><p>" +
        L("اضغط " + SH + " «مشاركة» في الأسفل، ثم «إضافة إلى الشاشة الرئيسية».", "Tap " + SH + " Share below, then “Add to Home Screen”.") + '</p></div><button class="x" aria-label="' + L("إغلاق", "Close") + '">×</button>';
      D.body.appendChild(d);
      function close() { st.t = Date.now(); try { localStorage.setItem(k, JSON.stringify(st)); } catch (e) {} if (d.parentNode) d.parentNode.removeChild(d); }
      d.querySelector(".x").onclick = close; setTimeout(close, 15000);
    }, 6000);
  }

  onReady(function () {
    try { pwa(); } catch (e) {}
    /* صفحات فاضية أو خدمية ما تنفع في البحث: noindex (Soft 404 في Search Console) */
    try { if (/^\/(brands|pages\/newsletter)$/.test(P)) { var mr = D.querySelector('meta[name="robots"]'); if (!mr) { mr = D.createElement("meta"); mr.name = "robots"; D.head.appendChild(mr); } mr.content = "noindex, follow"; } } catch (e) {}
    try { navLinks(); setTimeout(navLinks, 1500); } catch (e) {}
    try { localBusiness(); } catch (e) {}
    var m = P.match(/^\/blogs(?:\/([^\/?#]+))?$/);
    if (m) {
      get(DATA + "blog.json").then(function (d) { if (m[1]) article(d, decodeURIComponent(m[1])); else blogList(d); }).catch(function () { if (m[1]) genericArticle(); });
    }
    if (P === "/") {
      var hb = function () { get(DATA + "blog.json").then(homeBlog).catch(function () {}); };
      var rv = function () { get("https://cdn.jsdelivr.net/gh/jarssGardens/jarss-cdn@main/data/reviews.json?t=" + Math.floor(Date.now() / 36e5)).then(testimonials).catch(function () { testimonials({}); }); };
      setTimeout(function () { rv(); hb(); }, 900);
    }
  });
})();

/* ===== v57: تحسين أقسام الرئيسية: آراء العملاء، المدونة، كيف نعمل (مسافات أقل، جوال وكمبيوتر) ===== */
(function () {
  if (document.getElementById("jx-v57")) return;
  var c =
    /* المسافات بين الأقسام */
    "#jbg-hb.jbg-sec,#jbg-rv.jbg-sec{padding:clamp(22px,3.6vw,40px) 16px 0!important}" +
    "#jbg-rv{padding-bottom:clamp(22px,3.6vw,40px)!important}" +
    "#jbg-hb .jbg-hc,#jbg-rv .jbg-hc{margin-bottom:18px!important}" +
    ".jh-sec.jh-steps{padding-top:clamp(18px,3vw,34px)!important;padding-bottom:clamp(18px,3vw,34px)!important}" +

    /* آراء العملاء: شريط أخضر بهوية جارسس */
    "#jbg-rv .jbg-w{position:relative;max-width:1160px;margin:0 auto;padding:clamp(26px,4vw,44px) clamp(16px,3.4vw,40px);border-radius:28px;background:radial-gradient(120% 140% at 100% 0,#1B6234 0,#135029 45%,#0D3820 100%);color:#F3EEDF;overflow:hidden}" +
    "#jbg-rv .jbg-w:after{content:'';position:absolute;inset:auto -60px -80px auto;width:260px;height:260px;border-radius:50%;border:1px solid rgba(208,178,120,.22);pointer-events:none}" +
    "#jbg-rv .jbg-hc .jbg-ey{color:#D8BE86}#jbg-rv .jbg-hc .jbg-ey:before,#jbg-rv .jbg-hc .jbg-ey:after{background:#B08A45}" +
    "#jbg-rv h2.t{color:#FFFDF6!important}" +
    "#jbg-rv blockquote{position:relative;background:rgba(255,255,255,.06)!important;border:1px solid rgba(216,190,134,.28)!important;border-radius:20px!important;padding:22px 22px 18px!important;gap:10px!important;backdrop-filter:blur(2px)}" +
    "#jbg-rv blockquote:before{content:'\\201D';position:absolute;inset-inline-end:16px;top:4px;font:700 64px/1 Georgia,serif;color:rgba(216,190,134,.35)}" +
    "#jbg-rv blockquote p{color:#F3EEDF!important;font-size:15.5px!important;line-height:1.95!important}" +
    "#jbg-rv .st{color:#D8BE86!important;font-size:15px!important}" +
    "#jbg-rv cite{color:#FFFDF6!important;font-weight:700!important;padding-top:10px;border-top:1px solid rgba(216,190,134,.2)}" +
    "#jbg-rv .dots i{background:rgba(243,238,223,.3)!important}#jbg-rv .dots i.on{background:#D8BE86!important}" +
    "#jbg-rv .jbg-btn{background:#F3EEDF!important;color:#0D3820!important;box-shadow:none!important;height:46px!important}" +
    "#jbg-rv .jbg-btn.o{background:transparent!important;color:#F3EEDF!important;border:1px solid rgba(243,238,223,.45)!important}" +
    "@media(max-width:759px){#jbg-rv .rg>blockquote{flex-basis:86%!important}#jbg-rv .jbg-w{border-radius:22px}}" +

    /* المدونة: بطاقات أخف وصورة تملأ الإطار */
    "#jbg-hb .jbg-c{border-radius:20px!important}" +
    "#jbg-hb .jbg-c figure{aspect-ratio:16/10!important;background:#EEF3EC!important}" +
    "#jbg-hb .jbg-c img{object-fit:cover!important}" +
    "#jbg-hb .jbg-c div{padding:16px 18px 18px!important;gap:6px!important}" +
    "#jbg-hb .jbg-c h3{font-size:17px!important}" +
    "#jbg-hb .jbg-c span{display:inline-flex;align-items:center;gap:6px}" +
    "@media(min-width:900px){#jbg-hb .jbg-g.one .jbg-c{max-height:340px}#jbg-hb .jbg-g.one figure{flex:0 0 46%!important;aspect-ratio:auto!important}#jbg-hb .jbg-g.one .jbg-c div{padding:28px 32px!important}}" +
    "#jbg-hb .jbg-ft{margin-top:16px!important}" +

    /* كيف نعمل: خط زمني مضغوط */
    ".jh-steps .jh-sgrid{gap:12px!important}" +
    ".jh-steps .jh-step{padding:20px 18px!important;border-radius:20px!important;text-align:start!important;display:grid!important;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:12px;row-gap:6px;align-items:center}" +
    ".jh-steps .jh-step .jh-sic{grid-row:1;grid-column:1;width:44px!important;height:44px!important;margin:0!important}" +
    ".jh-steps .jh-step h3{grid-row:1;grid-column:2;margin:0!important;font-size:16.5px!important}" +
    ".jh-steps .jh-step p{grid-row:2;grid-column:1/-1;margin:0!important;font-size:14px!important;line-height:1.85!important}" +
    ".jh-steps .jh-step .jh-sn{position:absolute;inset-inline-end:16px;top:14px;font-size:12px!important;color:#B08A45!important;margin:0!important}" +
    ".jh-steps .jh-step{position:relative}" +
    ".jh-steps .jh-hd{margin-bottom:18px!important}" +
    "@media(max-width:759px){.jh-steps .jh-sgrid{grid-template-columns:1fr!important}.jh-steps .jh-step{padding:16px!important}}";
  var s = document.createElement("style");
  s.id = "jx-v57";
  s.textContent = c;
  (document.head || document.documentElement).appendChild(s);
})();

/* v57b: مقالين في الرئيسية = عمودين في الوسط */
(function () {
  if (document.getElementById("jx-v57b")) return;
  var s = document.createElement("style"); s.id = "jx-v57b";
  s.textContent = "@media(min-width:640px){#jbg-hb .jbg-g:has(>a:nth-child(2):last-child){grid-template-columns:repeat(2,minmax(0,1fr))!important;max-width:800px;margin-inline:auto}}";
  (document.head || document.documentElement).appendChild(s);
})();

/* ===== v58: بطاقات المدونة: الصورة كاملة بدون قص، وبطاقة أفقية مدمجة في الجوال ===== */
(function () {
  if (document.getElementById("jx-v58")) return;
  var c =
    "#jbg-hb .jbg-c figure{background:linear-gradient(160deg,#F4F7F1,#E6EEE2)!important;display:flex;align-items:center;justify-content:center}" +
    "#jbg-hb .jbg-c img{object-fit:contain!important;padding:10px;mix-blend-mode:multiply}" +
    "#jbg-hb .jbg-c time{color:#8C6A2F!important;font-weight:600}" +
    "@media(max-width:639px){" +
      "#jbg-hb .jbg-g{gap:12px!important}" +
      "#jbg-hb .jbg-c{flex-direction:row!important;align-items:stretch;min-height:150px;border-radius:18px!important}" +
      "#jbg-hb .jbg-c figure{flex:0 0 38%!important;aspect-ratio:auto!important;border-bottom:0!important;border-inline-start:1px solid rgba(19,80,41,.08)}" +
      "#jbg-hb .jbg-c img{padding:0!important;object-fit:cover!important}" +
      "#jbg-hb .jbg-c div{padding:14px 14px 12px!important;gap:4px!important}" +
      "#jbg-hb .jbg-c time{font-size:11.5px!important}" +
      "#jbg-hb .jbg-c h3{font-size:15px!important;line-height:1.55!important;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}" +
      "#jbg-hb .jbg-c p{display:none!important}" +
      "#jbg-hb .jbg-c span{font-size:13px!important}" +
    "}";
  var s = document.createElement("style");
  s.id = "jx-v58";
  s.textContent = c;
  (document.head || document.documentElement).appendChild(s);
})();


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

/* v60: شريط عرض التوصيل الفاخر في الرئيسية (كود JARSS، سلة 199 ريال فأكثر) */
(function () {
  var path = location.pathname;
  if (!window.__JD60T && !/^\/([a-z]{2}(-[a-z]{2})?\/?)?$/i.test(path)) return;
  var EN = document.documentElement.lang === "en" || /^\/en(-[a-z]{2})?\//.test(path);
  if (!document.getElementById("jx-v60")) {
    var st = document.createElement("style"); st.id = "jx-v60";
    st.textContent =
      ".jd60{position:relative;margin:18px auto 4px;border-radius:20px;color:#1E2A22;background:#fff;border:1px solid rgba(19,80,41,.08);box-shadow:0 14px 34px -24px rgba(13,56,32,.28)}" +
      ".jd60:before{content:'';position:absolute;top:-1px;right:12%;left:12%;height:1px;background:linear-gradient(90deg,transparent,#C9A15A,transparent)}" +
      ".jd60-in{display:flex;align-items:center;gap:22px;padding:16px 26px}" +
      ".jd60-ic{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(176,138,69,.55)}" +
      ".jd60-ic svg{width:20px;height:20px;fill:none;stroke:#9A7636;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}" +
      ".jd60-tx{flex:1;min-width:0;display:flex;align-items:baseline;gap:14px;flex-wrap:wrap}" +
      ".jd60-eb{margin:0;font-size:12px;font-weight:600;letter-spacing:.06em;color:#9A7636}" +
      ".jd60 h2{margin:0;font-size:clamp(16px,1.35vw,19px);line-height:1.5;font-weight:700;color:#1B2A20;letter-spacing:0}" +
      ".jd60 h2 em{font-style:normal;color:#9A7636}" +
      ".jd60-tx p:not(.jd60-eb){margin:0;font-size:13.5px;color:#6B6A5E;width:100%}" +
      ".jd60-cd{flex:none;display:flex;align-items:center;gap:12px}" +
      ".jd60-code{display:flex;align-items:center;gap:12px;padding:6px 6px 6px 16px;border-radius:12px;border:1px dashed rgba(176,138,69,.7);background:#fff}" +
      ".jd60[dir=rtl] .jd60-code{padding:6px 16px 6px 6px}" +
      ".jd60-code b{font-size:19px;font-weight:800;letter-spacing:.12em;color:#8C6A2F;direction:ltr}" +
      ".jd60-cp{font:inherit;font-size:12.5px;font-weight:700;color:#2A1F0C;background:linear-gradient(135deg,#F1E2B8,#C9A15A);border:0;border-radius:9px;padding:8px 14px;cursor:pointer;white-space:nowrap}" +
      ".jd60-cp:focus-visible{outline:2px solid #8C6A2F;outline-offset:2px}" +
      ".jd60-nt{display:none}" +
      ".jd60-tk{display:none;align-items:center;height:46px}" +
      ".jd60-mq{flex:1;min-width:0;overflow:hidden;height:100%;display:flex;align-items:center;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}" +
      ".jd60-tr{display:flex;flex:none;white-space:nowrap;animation:jd60mq 24s linear infinite}.jd60[dir=ltr] .jd60-tr{animation-name:jd60mqL}" +
      ".jd60-it{display:inline-flex;align-items:center;gap:10px;padding-inline:14px;font-size:13px;font-weight:600;color:#1F3A2A}" +
      ".jd60-it b{font-size:14px;font-weight:800;letter-spacing:.1em;color:#8C6A2F;direction:ltr}" +
      ".jd60-it i{width:4px;height:4px;transform:rotate(45deg);background:#C9A15A;flex:none}.jd60-it em{font-style:normal;color:#9A7636;font-weight:700}" +
      ".jd60-tk .jd60-cp{flex:none;margin-inline:6px;padding:7px 12px;font-size:12px}" +
      "@keyframes jd60mq{from{transform:translateX(0)}to{transform:translateX(50%)}}@keyframes jd60mqL{from{transform:translateX(0)}to{transform:translateX(-50%)}}" +
      ".jd60-tk:hover .jd60-tr,.jd60-tk:focus-within .jd60-tr{animation-play-state:paused}" +
      "@media(max-width:760px){.jd60{border-radius:14px;margin:12px auto 2px}.jd60-in{display:none}.jd60-tk{display:flex}}" +
      "@media(prefers-reduced-motion:reduce){.jd60-tr{animation:none}.jd60-mq{overflow-x:auto}}" +
      /* آراء العملاء: عاجي فاخر بدل الأخضر */
      "#jbg-rv .jbg-w{background:linear-gradient(180deg,#FFFDF8,#F7F2E6)!important;color:#1E2A22!important;border:1px solid rgba(176,138,69,.32)!important;box-shadow:0 22px 50px -36px rgba(60,45,20,.5)!important}" +
      "#jbg-rv .jbg-w:after{border-color:rgba(176,138,69,.18)!important}" +
      "#jbg-rv h2.t{color:#1B2A20!important}#jbg-rv .jbg-hc .jbg-ey{color:#9A7636!important}" +
      "#jbg-rv blockquote{background:#fff!important;border:1px solid rgba(176,138,69,.22)!important;box-shadow:0 12px 30px -26px rgba(60,45,20,.5)!important}" +
      "#jbg-rv blockquote p{color:#34403A!important}#jbg-rv cite{color:#1B2A20!important}#jbg-rv cite:before,#jbg-rv blockquote:before{color:rgba(176,138,69,.35)!important;border-color:rgba(176,138,69,.2)!important}" +
      "#jbg-rv .st{color:#B08A45!important}" +
      "#jbg-rv .jbg-btn{background:#1F2621!important;color:#FBF6EA!important;border:1px solid #1F2621!important}" +
      "#jbg-rv .jbg-btn.o{background:transparent!important;color:#1F2621!important;border:1px solid rgba(31,38,33,.28)!important}" +
      "#jbg-rv .jd60-rs{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin:12px 0 20px}" +
      "#jbg-rv .jd60-pl{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;border:1px solid rgba(176,138,69,.4);background:#fff;font-size:13px;color:#3A4238}" +
      "#jbg-rv .jd60-pl b{color:#8C6A2F;font-size:14px;font-weight:800}#jbg-rv .jd60-pl i{font-style:normal;color:#B08A45}" +
      "#jbg-rv .jd60-rs{flex-wrap:nowrap!important}#jbg-rv .jd60-pl{white-space:nowrap}" +
      "@media(max-width:639px){#jbg-rv .jd60-pl{padding:5px 10px;font-size:11.5px;gap:5px}#jbg-rv .jd60-pl i{display:none}#jbg-rv .jd60-rs{gap:6px!important}" +
      "#jbg-hb .jbg-g{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;gap:12px!important;padding:2px 16px 16px!important;margin-inline:-16px!important;scrollbar-width:none}" +
      "#jbg-hb .jbg-g::-webkit-scrollbar{display:none}" +
      "#jbg-hb .jbg-c{flex:0 0 76%!important;flex-direction:column!important;scroll-snap-align:center;min-height:0!important;border-radius:22px!important}" +
      "#jbg-hb .jbg-c figure{flex:none!important;aspect-ratio:4/3!important;border-inline-start:0!important;border-bottom:1px solid rgba(19,80,41,.06)!important;overflow:hidden}" +
      "#jbg-hb .jbg-c img{object-fit:cover!important;width:100%!important;height:100%!important;padding:0!important}" +
      "#jbg-hb .jbg-c div{padding:14px 16px 14px!important}#jbg-hb .jbg-c h3{-webkit-line-clamp:2!important;min-height:3.1em}}" +
      "#jbg-rv .jd60-src{display:block;margin-top:4px;font-size:11.5px;font-weight:500;color:#9A7636}";

    (document.head || document.documentElement).appendChild(st);
  }
  var T = EN ? {
    eb: "Delivery offer", h: "Delivery is <em>on us</em> for orders of SAR 199 or more",
    p: "Enter the code at checkout and the full delivery fee (SAR 40) is taken off your order.",
    cp: "Copy code", ok: "Copied", tk: ["Free delivery from <em>SAR 199</em>", "Code <b>JARSS</b>", "Within Riyadh"], tc: "Copy", nt: "Delivery within Riyadh only", lbl: "Delivery offer"
  } : {
    eb: "عرض التوصيل", h: "التوصيل <em>علينا</em> لطلبك من 199 ريال",
    p: "اكتب الكود عند إتمام الطلب، وتنخصم رسوم التوصيل كاملة (40 ريال) من طلبك.",
    cp: "انسخ الكود", ok: "تم النسخ", tk: ["التوصيل علينا من <em>199 ريال</em>", "الكود <b>JARSS</b>", "داخل الرياض"], tc: "انسخ", nt: "التوصيل داخل الرياض فقط", lbl: "عرض التوصيل"
  };
  function tick() {
    var one = T.tk.map(function (t) { return '<span class="jd60-it">' + t + '<i aria-hidden="true"></i></span>'; }).join("");
    var group = one + one + one;
    return '<div class="jd60-tk"><div class="jd60-mq"><div class="jd60-tr"><span>' + group + '</span><span aria-hidden="true">' + group + '</span></div></div>' +
      '<button type="button" class="jd60-cp jd60-cp2">' + T.tc + '</button></div>';
  }
  function html() {
    return '<div class="jd60-in"><span class="jd60-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/></svg></span>' +
      '<div class="jd60-tx"><p class="jd60-eb">' + T.eb + '</p><h2>' + T.h + '</h2><p>' + T.p + '</p></div>' +
      '<div class="jd60-cd"><div class="jd60-code"><b>JARSS</b><button type="button" class="jd60-cp">' + T.cp + '</button></div><span class="jd60-nt">' + T.nt + '</span></div></div>' + tick();
  }
  function mount() {
    if (document.getElementById("jd60")) return true;
    var top = document.getElementById("jh-top");
    if (!top || !top.parentNode) return false;
    var s = document.createElement("section");
    s.id = "jd60"; s.className = "jd60"; s.setAttribute("dir", EN ? "ltr" : "rtl"); s.setAttribute("aria-label", T.lbl);
    s.innerHTML = html();
    top.parentNode.insertBefore(s, top);
    var fit = function () {
      var hero = document.querySelector('[class*="aigc-garses-hero"]'); var host = s.parentNode; if (!hero || !host) return;
      var hr = hero.getBoundingClientRect(), pr = host.getBoundingClientRect(); if (!hr.width) return;
      s.style.marginLeft = Math.max(8, hr.left - pr.left) + "px"; s.style.marginRight = Math.max(8, pr.right - hr.right) + "px";
    };
    fit(); setTimeout(fit, 800); window.addEventListener("resize", fit);
    [].forEach.call(s.querySelectorAll(".jd60-cp"), function (b) { var lab = b.textContent;
    b.addEventListener("click", function () {
      var ok = function () { b.textContent = T.ok; setTimeout(function () { b.textContent = lab; }, 1800); };
      try { navigator.clipboard.writeText("JARSS").then(ok, ok); } catch (e) {
        var t = document.createElement("textarea"); t.value = "JARSS"; document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); } catch (x) {} t.remove(); ok();
      }
    }); });
    return true;
  }

  /* آراء العملاء: قوقل + المتجر */
  function reviewsTweak() {
    var rv = document.getElementById("jbg-rv"); if (!rv) return false;
    if (rv.getAttribute("data-v60")) return true;
    rv.setAttribute("data-v60", "1");
    var ey = rv.querySelector(".jbg-ey"); if (ey) ey.textContent = EN ? "Google & store reviews" : "تقييمات قوقل والمتجر";
    var h = rv.querySelector("h2.t");
    if (h) {
      var d = document.createElement("div"); d.className = "jd60-rs";
      d.innerHTML = EN ? '<span class="jd60-pl">Google <b>5.0</b><i>★★★★★</i> 3 reviews</span><span class="jd60-pl">JARSS store <b>5.0</b><i>★★★★★</i> 4 reviews</span>'
                       : '<span class="jd60-pl">قوقل <b>5.0</b><i>★★★★★</i> 3 تقييمات</span><span class="jd60-pl">متجر جارسس <b>5.0</b><i>★★★★★</i> 4 تقييمات</span>';
      h.insertAdjacentElement("afterend", d);
    }
    var NM = {mohammed: ["محمد", "Mohammed", "قوقل والمتجر", "Google & store"], abdulrahman: ["عبدالرحمن", "Abdulrahman", "قوقل", "Google"], waleed: ["وليد", "Waleed", "قوقل", "Google"], "محمد": ["محمد", "Mohammed", "قوقل والمتجر", "Google & store"], "عبدالرحمن": ["عبدالرحمن", "Abdulrahman", "قوقل", "Google"], "وليد": ["وليد", "Waleed", "قوقل", "Google"]};
    [].forEach.call(rv.querySelectorAll("blockquote"), function (q) {
      var p = q.querySelector("p"); if (p) p.textContent = p.textContent.replace(/^\s*ء\s*الله[،,]?\s*/, "");
      var c = q.querySelector("cite"); if (!c) return;
      var m = NM[c.textContent.trim().toLowerCase()] || NM[c.textContent.trim()];
      if (m) { c.textContent = EN ? m[1] : m[0]; var sp = document.createElement("span"); sp.className = "jd60-src"; sp.textContent = EN ? m[3] : m[2]; c.appendChild(sp); }
    });
    return true;
  }
  var k = 0;
  (function tryRv() { if (reviewsTweak() || ++k > 40) return; setTimeout(tryRv, 300); })();
  var n = 0;
  (function tryMount() { if (mount() || ++n > 40) return; setTimeout(tryMount, 250); })();
})();
