/* =====================================================================
 * 크로스플랜 제주점 홈페이지 스크립트 (app.js)
 *  - site-config.js 값을 읽어 화면을 그립니다.
 *  - 평소에는 이 파일을 수정할 일이 거의 없습니다.
 * ===================================================================== */
(function () {
  "use strict";

  var CFG = window.CROSSPLAN_SITE;
  if (!CFG) {
    console.error("[crossplan] site-config.js를 먼저 불러주세요.");
    return;
  }

  /* ---------------------------------------------------------------
   * 아이콘 (인라인 SVG — 외부 아이콘 라이브러리 불필요)
   * ------------------------------------------------------------- */
  var ICONS = {
    ruler:
      '<svg viewBox="0 0 24 24"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>',
    frame:
      '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18"/><path d="M12 3v18"/></svg>',
    truck:
      '<svg viewBox="0 0 24 24"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.3a4 4 0 0 0-1.2-2.9L19 9h-5v8h3"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>',
    building:
      '<svg viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M12 6h.01"/><path d="M16 6h.01"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/></svg>',
    glass:
      '<svg viewBox="0 0 24 24"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/><path d="M19 3v4"/><path d="M17 5h4"/></svg>',
    door:
      '<svg viewBox="0 0 24 24"><path d="M13 4h3a2 2 0 0 1 2 2v14"/><path d="M2 20h3"/><path d="M13 20h9"/><path d="M10 12v.01"/><path d="M13 4.6v16.1a1 1 0 0 1-1.2 1L5 20V5.6a2 2 0 0 1 1.5-1.9l4-1A2 2 0 0 1 13 4.6Z"/></svg>',
    option:
      '<svg viewBox="0 0 24 24"><path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M1 14h6"/><path d="M9 8h6"/><path d="M17 16h6"/></svg>',
    hammer:
      '<svg viewBox="0 0 24 24"><path d="m15 12-8.5 8.5a2.12 2.12 0 0 1-3-3L12 9"/><path d="M17.64 15 22 10.64"/><path d="m20.91 11.7-1.25-1.25a2 2 0 0 1-.58-1.38V7.7L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/></svg>',
    bolt:
      '<svg viewBox="0 0 24 24"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>',
    roller:
      '<svg viewBox="0 0 24 24"><rect width="16" height="6" x="2" y="2" rx="2"/><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect width="4" height="6" x="8" y="16" rx="1"/></svg>',
    desk:
      '<svg viewBox="0 0 24 24"><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3"/><path d="M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0Z"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>',
    check:
      '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    chat:
      '<svg viewBox="0 0 24 24"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
    message:
      '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    clock:
      '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    info:
      '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>',
    tag:
      '<svg viewBox="0 0 24 24"><path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4Z"/><circle cx="7.5" cy="7.5" r="1.2"/></svg>',
    camera:
      '<svg viewBox="0 0 24 24"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
    expand:
      '<svg viewBox="0 0 24 24"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>',
    arrow:
      '<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    menu:
      '<svg viewBox="0 0 24 24"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg>',
    close:
      '<svg viewBox="0 0 24 24"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
  };

  var LOGO =
    '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="5" width="30" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M20 5v30M5 20h30" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  function ic(name, extraClass) {
    return (
      '<span class="ic' + (extraClass ? " " + extraClass : "") + '" aria-hidden="true">' +
      (ICONS[name] || "") +
      "</span>"
    );
  }

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  /* ---------------------------------------------------------------
   * 1) 헤더
   * ------------------------------------------------------------- */
  function renderHeader() {
    var c = CFG.contact;
    var navHtml = CFG.nav
      .map(function (n) {
        return '<a class="nav-link" href="' + esc(n.href) + '">' + esc(n.label) + "</a>";
      })
      .join("");

    qs("#header-root").innerHTML =
      '<header class="site-header" id="top">' +
      '  <div class="container header-inner">' +
      '    <a class="brand" href="#top" aria-label="' + esc(CFG.brand.name) + ' 홈으로">' +
      '      <span class="brand-mark" aria-hidden="true">' + LOGO + "</span>" +
      '      <span class="brand-text">' +
      '        <span class="brand-en">' + esc(CFG.brand.nameEn) + "</span>" +
      '        <span class="brand-ko">' + esc(CFG.brand.name) + "</span>" +
      "      </span>" +
      "    </a>" +
      '    <nav class="main-nav" id="mainNav" aria-label="주요 메뉴">' +
      navHtml +
      '      <a class="nav-phone" href="' + esc(c.phoneHref) + '">' + ic("phone") + "<span>" + esc(c.phone) + "</span></a>" +
      "    </nav>" +
      '    <div class="header-actions">' +
      '      <a class="btn btn-phone" href="' + esc(c.phoneHref) + '">' + ic("phone") + "<span>" + esc(c.phone) + "</span></a>" +
      '      <button class="nav-toggle" type="button" id="navToggle" aria-label="메뉴 열기" aria-controls="mainNav" aria-expanded="false">' + ic("menu") + "</button>" +
      "    </div>" +
      "  </div>" +
      "</header>";
  }

  /* ---------------------------------------------------------------
   * 2) 히어로
   * ------------------------------------------------------------- */
  function renderHero() {
    var h = CFG.hero;
    var lines = h.titleLines
      .map(function (line, i) {
        return '<span class="line' + (i === h.titleLines.length - 1 ? " accent" : "") + '">' + esc(line) + "</span>";
      })
      .join("");

    qs("#hero-root").innerHTML =
      '<div class="hero-bg"><img src="' + esc(h.image) + '" alt="' + esc(h.imageAlt) + '" fetchpriority="high"></div>' +
      '<div class="hero-shade" aria-hidden="true"></div>' +
      '<div class="container hero-inner">' +
      '  <div class="hero-copy">' +
      '    <p class="hero-eyebrow"><span class="dot" aria-hidden="true"></span>' + esc(h.eyebrow) + "</p>" +
      '    <h1 class="hero-title">' + lines + "</h1>" +
      '    <p class="hero-desc">' + esc(h.description) + "</p>" +
      '    <div class="hero-ctas">' +
      '      <a class="btn btn-primary btn-lg" href="' + esc(h.primaryCta.href) + '">' + esc(h.primaryCta.label) + ic("arrow") + "</a>" +
      '      <a class="btn btn-ghost btn-lg" href="' + esc(h.secondaryCta.href) + '">' + esc(h.secondaryCta.label) + "</a>" +
      "    </div>" +
      '    <ul class="hero-chips" aria-label="핵심 사양">' +
      h.chips
        .map(function (chip) {
          return "<li>" + ic("check") + "<span>" + esc(chip) + "</span></li>";
        })
        .join("") +
      "    </ul>" +
      "  </div>" +
      "</div>" +
      '<p class="hero-caption">' + ic("camera") + "<span>" + esc(h.imageCaption) + "</span></p>";
  }

  /* ---------------------------------------------------------------
   * 3) 왜 크로스플랜 제주점인가
   * ------------------------------------------------------------- */
  function renderStrengths() {
    var s = CFG.strengths;
    qs("#why").innerHTML =
      '<div class="container">' +
      '  <header class="section-head">' +
      '    <p class="kicker">WHY CROSSPLAN JEJU</p>' +
      '    <h2 class="section-title">' + esc(s.title) + "</h2>" +
      '    <p class="section-sub">' + esc(s.subtitle) + "</p>" +
      "  </header>" +
      '  <div class="strengths-grid">' +
      s.items
        .map(function (it, i) {
          return (
            '<article class="strength-card">' +
            '  <div class="strength-top">' + ic(it.icon) + '<span class="strength-no" aria-hidden="true">0' + (i + 1) + "</span></div>" +
            "  <h3>" + esc(it.title) + "</h3>" +
            "  <p>" + esc(it.text) + "</p>" +
            (it.tag ? '<span class="tag">' + esc(it.tag) + "</span>" : "") +
            "</article>"
          );
        })
        .join("") +
      "  </div>" +
      '  <p class="note">' + ic("info") + "<span>" + esc(s.note) + "</span></p>" +
      "</div>";
  }

  /* ---------------------------------------------------------------
   * 3-2) 원스톱 공간 구축
   * ------------------------------------------------------------- */
  function renderOnestop() {
    var o = CFG.onestop;
    var root = qs("#onestop");
    if (!root || !o) return;

    var flowHtml = (o.flow || [])
      .map(function (f, i) {
        return '<li><span class="os-no">0' + (i + 1) + "</span>" + esc(f) + "</li>";
      })
      .join("");

    var itemHtml = o.items
      .map(function (it, i) {
        return (
          '<article class="strength-card">' +
          '  <div class="strength-top">' + ic(it.icon) + '<span class="strength-no" aria-hidden="true">0' + (i + 1) + "</span></div>" +
          "  <h3>" + esc(it.title) + "</h3>" +
          "  <p>" + esc(it.text) + "</p>" +
          (it.tag ? '<span class="tag">' + esc(it.tag) + "</span>" : "") +
          "</article>"
        );
      })
      .join("");

    root.innerHTML =
      '<div class="container">' +
      '  <header class="section-head">' +
      '    <p class="kicker">ONE-STOP SPACE</p>' +
      '    <h2 class="section-title">' + esc(o.title) + "</h2>" +
      '    <p class="section-sub">' + esc(o.subtitle) + "</p>" +
      "  </header>" +
      '  <ol class="onestop-flow" aria-label="원스톱 시공 순서">' + flowHtml + "</ol>" +
      '  <div class="strengths-grid onestop-grid">' + itemHtml + "</div>" +
      '  <p class="note">' + ic("info") + "<span>" + esc(o.note) + "</span></p>" +
      (o.cta
        ? '  <div class="onestop-cta"><a class="btn btn-primary btn-lg" href="' + esc(o.cta.href) + '">' + esc(o.cta.label) + ic("arrow") + "</a></div>"
        : "") +
      "</div>";
  }

  /* ---------------------------------------------------------------
   * 4) 시공 포트폴리오
   * ------------------------------------------------------------- */
  function renderPortfolio() {
    var p = CFG.portfolio;
    var f = p.featured;

    var photoHtml = f.images
      .map(function (im, i) {
        return (
          '<button type="button" class="photo-btn photo-' + (i + 1) + '" data-lightbox' +
          ' data-src="' + esc(im.src) + '" data-caption="' + esc(im.caption) + '"' +
          ' aria-label="' + esc(im.caption) + ' 사진 크게 보기">' +
          '<img src="' + esc(im.src) + '" alt="' + esc(im.alt) + '"' +
          (im.pos ? ' style="object-position:' + esc(im.pos) + '"' : "") + ">" +
          ic("expand", "photo-expand") +
          "</button>"
        );
      })
      .join("");

    var galleryHtml = p.gallery
      .map(function (g) {
        return (
          '<button type="button" class="gallery-card" data-lightbox' +
          ' data-src="' + esc(g.image) + '" data-caption="' + esc("크로스플랜 본사 시공 사례 — " + g.title + " / " + g.spec) + '"' +
          ' aria-label="' + esc("크로스플랜 본사 시공 사례 " + g.title) + ' 사진 크게 보기">' +
          '  <span class="gallery-img">' +
          '    <img src="' + esc(g.image) + '" alt="' + esc("크로스플랜 본사 시공 사례 — " + g.title + " (" + g.spec + ")") + '"' +
          (g.pos ? ' style="object-position:' + esc(g.pos) + '"' : "") + ">" +
          ic("expand", "photo-expand") +
          "  </span>" +
          '  <span class="gallery-body">' +
          '    <span class="gallery-meta">' + esc(g.meta) + "</span>" +
          "    <strong>" + esc(g.title) + "</strong>" +
          '    <span class="gallery-spec">' + esc(g.spec) + "</span>" +
          "  </span>" +
          "</button>"
        );
      })
      .join("");

    qs("#portfolio").innerHTML =
      '<div class="container">' +
      '  <header class="section-head">' +
      '    <p class="kicker">PROJECTS</p>' +
      '    <h2 class="section-title">' + esc(p.title) + "</h2>" +
      '    <p class="section-sub">' + esc(p.subtitle) + "</p>" +
      "  </header>" +
      '  <article class="featured">' +
      '    <div class="featured-copy">' +
      '      <p class="badge">' + esc(f.badge) + "</p>" +
      '      <h3 class="featured-title">' + esc(f.title) + "</h3>" +
      '      <p class="featured-sub">' + esc(f.subtitle) + "</p>" +
      '      <p class="featured-desc">' + esc(f.description) + "</p>" +
      '      <dl class="featured-specs">' +
      f.specs
        .map(function (sp) {
          return "<div><dt>" + esc(sp.label) + "</dt><dd>" + esc(sp.value) + "</dd></div>";
        })
        .join("") +
      "      </dl>" +
      "    </div>" +
      '    <div class="featured-photos">' + photoHtml + "</div>" +
      "  </article>" +
      '  <div class="gallery-head">' +
      "    <h3>" + esc(p.galleryTitle) + "</h3>" +
      "    <p>" + esc(p.galleryNote) + "</p>" +
      "  </div>" +
      '  <div class="gallery-grid">' + galleryHtml + "</div>" +
      "</div>";
  }

  /* ---------------------------------------------------------------
   * 5) 주요 제품 / 사양
   * ------------------------------------------------------------- */
  function renderProducts() {
    var pr = CFG.products;
    qs("#products").innerHTML =
      '<div class="container">' +
      '  <header class="section-head">' +
      '    <p class="kicker">PRODUCTS &amp; SPECS</p>' +
      '    <h2 class="section-title">' + esc(pr.title) + "</h2>" +
      '    <p class="section-sub">' + esc(pr.subtitle) + "</p>" +
      "  </header>" +
      '  <p class="price-notice">' + ic("tag") + "<span>" + esc(pr.priceNotice) + "</span></p>" +
      '  <div class="product-grid">' +
      pr.items
        .map(function (it) {
          return (
            '<article class="product-card">' +
            '  <div class="product-top">' + ic(it.icon) + "<h3>" + esc(it.name) + "</h3></div>" +
            '  <p class="product-summary">' + esc(it.summary) + "</p>" +
            '  <ul class="feature-list">' +
            it.features
              .map(function (ft) {
                return "<li>" + ic("check") + "<span>" + esc(ft) + "</span></li>";
              })
              .join("") +
            "  </ul>" +
            '  <div class="product-price"><span>가격</span><strong>' + esc(it.price) + "</strong></div>" +
            "</article>"
          );
        })
        .join("") +
      "  </div>" +
      '  <div class="spec-table" role="table" aria-label="대표 사양">' +
      pr.specs
        .map(function (sp) {
          return (
            '<div class="spec-row" role="row">' +
            '<div class="spec-label" role="rowheader">' + esc(sp.label) + "</div>" +
            '<div class="spec-value" role="cell">' + esc(sp.value) + "</div>" +
            "</div>"
          );
        })
        .join("") +
      "  </div>" +
      "</div>";
  }

  /* ---------------------------------------------------------------
   * 6) 진행 절차
   * ------------------------------------------------------------- */
  function renderProcess() {
    var p = CFG.process;
    qs("#process").innerHTML =
      '<div class="container">' +
      '  <header class="section-head">' +
      '    <p class="kicker">HOW IT WORKS</p>' +
      '    <h2 class="section-title">' + esc(p.title) + "</h2>" +
      '    <p class="section-sub">' + esc(p.subtitle) + "</p>" +
      "  </header>" +
      '  <ol class="process-grid">' +
      p.steps
        .map(function (st) {
          return (
            '<li class="process-step">' +
            '  <span class="step-no">' + esc(st.no) + "</span>" +
            "  <h3>" + esc(st.title) + "</h3>" +
            "  <p>" + esc(st.text) + "</p>" +
            "</li>"
          );
        })
        .join("") +
      "  </ol>" +
      "</div>";
  }

  /* ---------------------------------------------------------------
   * 7) 상담 연락처
   * ------------------------------------------------------------- */
  function renderContact() {
    var c = CFG.contact;
    var cs = CFG.contactSection;

    qs("#contact").innerHTML =
      '<div class="container contact-inner">' +
      '  <p class="kicker kicker-light">CONTACT</p>' +
      '  <h2 class="section-title">' + esc(cs.title) + "</h2>" +
      '  <p class="section-sub">' + esc(cs.subtitle) + "</p>" +
      '  <div class="contact-actions">' +
      '    <a class="btn btn-call btn-xl" href="' + esc(c.phoneHref) + '">' + ic("phone") +
      "      <span><small>전화 상담</small><strong>" + esc(c.phone) + "</strong></span></a>" +
      '    <a class="btn btn-kakao btn-xl" href="' + esc(c.kakaoUrl) + '" target="_blank" rel="noopener">' + ic("chat") +
      "      <span><small>" + esc(c.kakaoLabel) + "</small><strong>채널로 문의하기</strong></span></a>" +
      '    <a class="btn btn-sms btn-xl" href="' + esc(c.smsHref) + '">' + ic("message") +
      "      <span><small>문자 상담</small><strong>문자 보내기</strong></span></a>" +
      "  </div>" +
      '  <ul class="contact-info">' +
      '    <li>' + ic("clock") + "<span><strong>상담 시간</strong>" + esc(c.hours) + "</span></li>" +
      '    <li>' + ic("pin") + "<span><strong>시공 지역</strong>" + esc(c.area) + "</span></li>" +
      "  </ul>" +
      "</div>";
  }

  /* ---------------------------------------------------------------
   * 8) 푸터 · 모바일 하단 고정 버튼
   * ------------------------------------------------------------- */
  function renderFooter() {
    var b = CFG.brand;
    var c = CFG.contact;
    var year = new Date().getFullYear();
    var copyright = b.copyright ? b.copyright : "© " + year + " " + b.name;

    qs("#footer-root").innerHTML =
      '<footer class="site-footer">' +
      '  <div class="container footer-inner">' +
      '    <div class="footer-brand">' +
      '      <span class="brand-mark brand-mark-sm" aria-hidden="true">' + LOGO + "</span>" +
      "      <div><strong>" + esc(b.name) + "</strong>" +
      (b.operatorNote ? "<span>" + esc(b.operatorNote) + "</span>" : "") +
      "</div>" +
      "    </div>" +
      '    <div class="footer-meta">' +
      (b.footerNote ? "<p>" + esc(b.footerNote) + "</p>" : "") +
      "<p>" + esc(copyright) + "</p>" +
      "    </div>" +
      "  </div>" +
      "</footer>";

    qs("#mobile-bar-root").innerHTML =
      '<div class="mobile-bar" role="navigation" aria-label="빠른 상담">' +
      '  <a class="m-btn m-call" href="' + esc(c.phoneHref) + '">' + ic("phone") + "<span>전화 상담</span></a>" +
      '  <a class="m-btn m-kakao" href="' + esc(c.kakaoUrl) + '" target="_blank" rel="noopener">' + ic("chat") + "<span>" + esc(c.kakaoLabel) + "</span></a>" +
      "</div>";
  }

  /* ---------------------------------------------------------------
   * 9) 동작: 모바일 메뉴 · 헤더 그림자 · 라이트박스
   * ------------------------------------------------------------- */
  function bindHeader() {
    var header = qs(".site-header");
    var toggle = qs("#navToggle");
    if (!header || !toggle) return;

    function setMenu(open) {
      header.classList.toggle("nav-open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      toggle.innerHTML = ic(open ? "close" : "menu");
    }

    toggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("nav-open"));
    });

    Array.prototype.forEach.call(document.querySelectorAll(".main-nav a"), function (a) {
      a.addEventListener("click", function () {
        setMenu(false);
      });
    });

    function onScroll() {
      header.classList.toggle("scrolled", window.scrollY > 8);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function bindLightbox() {
    var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
    var lb = qs("#lightbox");
    var lbImg = qs("#lb-img");
    var lbCap = qs("#lb-caption");
    if (!lb || !triggers.length) return;

    var items = triggers.map(function (t) {
      return { src: t.getAttribute("data-src"), caption: t.getAttribute("data-caption") || "" };
    });
    var idx = 0;

    function show(i) {
      idx = (i + items.length) % items.length;
      var it = items[idx];
      lbImg.src = it.src;
      lbImg.alt = it.caption;
      lbCap.textContent = it.caption + "  ·  " + (idx + 1) + " / " + items.length;
      lb.hidden = false;
      document.body.classList.add("lb-open");
    }

    function close() {
      lb.hidden = true;
      document.body.classList.remove("lb-open");
    }

    triggers.forEach(function (t, i) {
      t.addEventListener("click", function () {
        show(i);
      });
    });

    qs("[data-lb-close]", lb).addEventListener("click", close);
    qs("[data-lb-prev]", lb).addEventListener("click", function () {
      show(idx - 1);
    });
    qs("[data-lb-next]", lb).addEventListener("click", function () {
      show(idx + 1);
    });
    lb.addEventListener("click", function (e) {
      if (e.target === lb) close();
    });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(idx - 1);
      else if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ---------------------------------------------------------------
   * 실행
   * ------------------------------------------------------------- */
  renderHeader();
  renderHero();
  renderStrengths();
  renderPortfolio();
  renderProducts();
  renderOnestop();
  renderProcess();
  renderContact();
  renderFooter();
  bindHeader();
  bindLightbox();
})();
