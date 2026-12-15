/* 个人网站共享脚本：滚动入场动画 + 导航高亮（无依赖，原生 JS） */
(function () {
  "use strict";

  // 1. 滚动进入视口时加 .in
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  // 2. 导航高亮：首页高亮「首页」，作品详情页高亮「作品集」
  var path = location.pathname.split("/").pop() || "index.html";
  var navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach(function (a) { a.classList.remove("active"); });
  var targetHref = /^index0[1-4]\.html$/.test(path) ? "index.html#works" : "index.html";
  navLinks.forEach(function (a) {
    if (a.getAttribute("href") === targetHref) a.classList.add("active");
  });

  // 3. 场景物件 / 微缩纸牌：点击放大为可读大卡（灯箱）
  //    3D 场景里的卡片与小物件很小，这里把源内容克隆到模态层放大展示。
  var zoomModal = document.getElementById('zoom-modal');
  var zoomContent = document.getElementById('zoom-content');
  var zoomPanel = zoomModal ? zoomModal.querySelector('.zoom-panel') : null;
  var zoomTitle = zoomModal ? zoomModal.querySelector('.zoom-bar-title') : null;
  var lastFocus = null;
  var ZOOM_META = {
    'c3d-hero': { title: '✦ 自我介绍' },
    'c3d-stats': { title: '✦ 我的数据' },
    'c3d-note': { title: '✦ 关于我' },
    'c3d-work1': { title: '✦ 宝箱 01 · 《西游记》名著鉴赏网页' },
    'c3d-work2': { title: '✦ 宝箱 02 · 个人博客：记录学习与生活' },
    'c3d-work3': { title: '✦ 宝箱 03 · 传播学三理论交互讲解' },
    'c3d-work4': { title: '✦ 宝箱 04 · 流言、小道消息与乡村舆论场' },
    'c3d-resume': { title: '✦ 小猪的悄悄话 · 个人简历', wide: true },
    'c3d-contact': { title: '✦ 村口信箱 · 联系我' },
    'c3d-works-all': { title: '✦ 作品集 · 四个作品', wide: true }
  };
  var HASH_TO_ZOOM = { '#works': 'c3d-works-all', '#resume': 'c3d-resume', '#contact': 'c3d-contact' };

  function closeZoom() {
    if (!zoomModal || !zoomModal.classList.contains('is-open')) return;
    zoomModal.classList.remove('is-open');
    zoomModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('zoom-lock');
    if (zoomContent) zoomContent.textContent = '';
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
  }

  window.openC3dZoom = function (id, title) {
    if (!zoomModal || !zoomContent) return;
    var src = document.getElementById(id);
    if (!src) return;
    var meta = ZOOM_META[id] || {};
    var clone = src.cloneNode(true);
    clone.removeAttribute('id');
    clone.classList.add('zoom-inner');
    // 克隆体内不保留 id（避免与源内容重复），并让滚动入场元素立即显现
    clone.querySelectorAll('[id]').forEach(function (n) { n.removeAttribute('id'); });
    clone.querySelectorAll('.reveal').forEach(function (n) { n.classList.add('in'); });
    clone.classList.add('in');
    zoomContent.textContent = '';
    zoomContent.appendChild(clone);
    if (zoomPanel) zoomPanel.classList.toggle('zoom-panel--wide', !!meta.wide);
    if (zoomTitle) zoomTitle.textContent = title || meta.title || '✦ 放大查看';
    lastFocus = document.activeElement;
    zoomModal.classList.add('is-open');
    zoomModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('zoom-lock');
    zoomContent.scrollTop = 0;
    if (zoomPanel) zoomPanel.scrollTop = 0;
    var btn = zoomModal.querySelector('.zoom-close');
    if (btn) { try { btn.focus(); } catch (e) {} }
  };

  // 3D 场景启用时（只剩单屏场景，下方区块被收起）：
  // 导航与卡片内的 #works / #resume / #contact 改为打开对应放大面板
  document.addEventListener('click', function (e) {
    if (!document.body.classList.contains('has-css3d')) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var targetId = HASH_TO_ZOOM[a.getAttribute('href')];
    if (targetId && typeof window.openC3dZoom === 'function') {
      e.preventDefault();
      window.openC3dZoom(targetId);
    }
  });

  // 带锚点进入首页（如从详情页点「作品集」）：3D 场景就绪后直接打开对应面板
  window.openC3dHashIfAny = function () {
    if (!document.body.classList.contains('has-css3d')) return;
    var targetId = HASH_TO_ZOOM[location.hash];
    if (targetId && typeof window.openC3dZoom === 'function') window.openC3dZoom(targetId);
  };

  if (zoomModal) {
    zoomModal.querySelectorAll('[data-zoom-close]').forEach(function (el) {
      el.addEventListener('click', closeZoom);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeZoom();
    });
  }

  // 4. 外链安全兜底：所有 target="_blank" 自动补 rel
  document.querySelectorAll('a[target="_blank"]').forEach(function (a) {
    if (!a.getAttribute("rel")) a.setAttribute("rel", "noopener noreferrer");
  });
})();
