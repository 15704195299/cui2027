/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
公共工具库 - API 封装 + Canvas 背景 + 轮播
*/
var CUI = CUI || {};

CUI.apiBase = (location.port === '9122' || location.port === '') ? '' : 'http://' + location.hostname + ':9122';

CUI.api = function (cuiUrl, cuiOpts) {
  cuiOpts = cuiOpts || {};
  return fetch(CUI.apiBase + cuiUrl, {
    method: cuiOpts.method || 'GET',
    headers: Object.assign({ 'Content-Type': 'application/json' }, cuiOpts.headers || {}),
    body: cuiOpts.body ? JSON.stringify(cuiOpts.body) : undefined,
    credentials: 'include'
  }).then(function (r) { return r.json(); });
};

CUI.renderCanvas = function (cuiCanvasId) {
  var cuiCanvas = document.getElementById(cuiCanvasId);
  if (!cuiCanvas) return;
  var cuiCtx = cuiCanvas.getContext('2d');
  var cuiP = [];
  var cuiD = 120;
  function cuiR() { cuiCanvas.width = window.innerWidth; cuiCanvas.height = window.innerHeight; }
  cuiR();
  window.addEventListener('resize', cuiR);
  function CuiParticle() {
    this.x = Math.random() * cuiCanvas.width;
    this.y = Math.random() * cuiCanvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r = Math.random() * 1.5 + 0.8;
  }
  for (var i = 0; i < 60; i++) cuiP.push(new CuiParticle());
  (function cuiLoop() {
    cuiCtx.clearRect(0, 0, cuiCanvas.width, cuiCanvas.height);
    for (var i = 0; i < cuiP.length; i++) {
      var p = cuiP[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > cuiCanvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > cuiCanvas.height) p.vy *= -1;
      cuiCtx.beginPath();
      cuiCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      cuiCtx.fillStyle = 'rgba(113,214,205,0.6)';
      cuiCtx.fill();
      for (var j = i + 1; j < cuiP.length; j++) {
        var p2 = cuiP[j];
        var dx = p.x - p2.x, dy = p.y - p2.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < cuiD) {
          cuiCtx.beginPath();
          cuiCtx.moveTo(p.x, p.y); cuiCtx.lineTo(p2.x, p2.y);
          cuiCtx.strokeStyle = 'rgba(113,214,205,' + (1 - dist / cuiD) * 0.3 + ')';
          cuiCtx.lineWidth = 0.6; cuiCtx.stroke();
        }
      }
    }
    requestAnimationFrame(cuiLoop);
  })();
};

CUI.renderBanner = function (cuiWrapId, cuiAuto) {
  var cuiWrap = document.getElementById(cuiWrapId);
  if (!cuiWrap) return;
  var cuiDots = cuiWrap.querySelectorAll('.cui-banner-dots span');
  var cuiIdx = 0;
  var cuiCount = cuiWrap.querySelectorAll('.cui-banner-slide').length;
  function cuiGo(idx) {
    cuiIdx = idx;
    cuiWrap.querySelector('.cui-banner-inner').style.transform = 'translateX(-' + (idx * 100 / cuiCount) + '%)';
    for (var i = 0; i < cuiDots.length; i++) cuiDots[i].classList.toggle('active', i === idx);
  }
  for (var i = 0; i < cuiDots.length; i++) {
    cuiDots[i].addEventListener('click', function () { cuiGo(Array.prototype.indexOf.call(cuiDots, this)); });
  }
  if (cuiAuto !== false) setInterval(function () { cuiGo((cuiIdx + 1) % cuiCount); }, 3500);
};

CUI.cover = function (cuiTitle, cuiCat) {
  var colors = ['#71d6cd', '#667eea', '#764ba2', '#f093fb', '#38ef7d', '#11998e', '#f5576c'];
  var h = Math.abs((cuiTitle || '').split('').reduce(function (a, c) { return a + c.charCodeAt(0); }, 0)) % colors.length;
  var cat = cuiCat || '📖';
  return { bg: colors[h], emoji: cat };
};

CUI.renderTabbar = function () {
  var cuiItems = [
    {
      key: 'bookshelf', label: '书架', href: 'bookshelf.html',
      svg: '<svg viewBox="0 0 24 24"><path d="M4 5.5c2.5 0 4 .8 5 2v11c-1-1.3-2.5-2-5-2z"/><path d="M20 5.5c-2.5 0-4 .8-5 2v11c1-1.3 2.5-2 5-2z"/><path d="M6.4 9h1.4M6.4 11.5h1.4"/></svg>'
    },
    {
      key: 'store', label: '书城', href: 'index.html',
      svg: '<svg viewBox="0 0 24 24"><path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M9.5 14c1.2 1.3 3.8 1.3 5 0"/></svg>'
    },
    {
      key: 'pond', label: '鱼塘', href: 'pond.html',
      svg: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M15 9v5.4c0 1.5-1 2.6-2.5 2.6S10 16 10 14.5 11.2 12 13 12h2"/><path d="M19 12a7 7 0 0 0-7-7"/></svg>'
    },
    {
      key: 'mine', label: '我的', href: 'profile.html',
      svg: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="14" rx="4"/><circle class="cui-nav-dot" cx="9" cy="11" r="1"/><circle class="cui-nav-dot" cx="15" cy="11" r="1"/><path d="M9.5 15c1.3 1.1 3.7 1.1 5 0"/></svg>'
    }
  ];
  var cuiBars = document.querySelectorAll('.cui-tabbar');
  if (!cuiBars.length) return;
  var cuiPage = location.pathname.split('/').pop() || 'index.html';
  var cuiDefault = { 'bookshelf.html': 'bookshelf', 'index.html': 'store', 'list.html': 'store', 'search.html': 'store', 'pond.html': 'pond', 'profile.html': 'mine' }[cuiPage] || 'store';
  for (var i = 0; i < cuiBars.length; i++) {
    var cuiActive = cuiBars[i].getAttribute('data-cui-active') || cuiDefault;
    var cuiHtml = '';
    for (var j = 0; j < cuiItems.length; j++) {
      var cuiItem = cuiItems[j];
      cuiHtml += '<a class="cui-tabbar-item' + (cuiItem.key === cuiActive ? ' active' : '') + '" href="' + cuiItem.href + '">';
      cuiHtml += '<span class="cui-tabbar-icon">' + cuiItem.svg + '</span>';
      cuiHtml += '<span class="cui-tabbar-label">' + cuiItem.label + '</span>';
      cuiHtml += '</a>';
    }
    cuiBars[i].innerHTML = cuiHtml;
  }
};

CUI.go = function (url) { window.location.href = url; };

CUI.pageSize = function () {
  var s = 10;
  try { s = parseInt(localStorage.getItem('cui_page_size')) || 16; } catch (e) {}
  return s;
};

(function cuiInitTabbar() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { CUI.renderTabbar(); });
  } else {
    CUI.renderTabbar();
  }
})();
