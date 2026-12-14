/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-14 |大模型：claude-opus-6
书籍分享海报 - Canvas 绘制与下载
*/
var CuiPoster = CuiPoster || {};

CuiPoster.COLORS = ['#71d6cd', '#667eea', '#764ba2', '#f093fb', '#38ef7d', '#11998e', '#f5576c'];

CuiPoster.colorOf = function (cuiTitle) {
  var cuiSum = 0;
  var cuiText = String(cuiTitle || '');
  for (var i = 0; i < cuiText.length; i++) cuiSum += cuiText.charCodeAt(i);
  return CuiPoster.COLORS[cuiSum % CuiPoster.COLORS.length];
};

CuiPoster.wrapText = function (cuiCtx, cuiText, cuiX, cuiY, cuiMaxWidth, cuiLineHeight, cuiMaxLines) {
  var cuiLine = '';
  var cuiLines = 0;
  for (var i = 0; i < cuiText.length; i++) {
    var cuiNext = cuiLine + cuiText[i];
    if (cuiCtx.measureText(cuiNext).width > cuiMaxWidth && cuiLine) {
      cuiCtx.fillText(cuiLine, cuiX, cuiY);
      cuiY += cuiLineHeight;
      cuiLine = cuiText[i];
      cuiLines++;
      if (cuiLines >= cuiMaxLines - 1) break;
    } else {
      cuiLine = cuiNext;
    }
  }
  if (cuiLine && cuiLines < cuiMaxLines) cuiCtx.fillText(cuiLine, cuiX, cuiY);
};

CuiPoster.make = function (cuiBook) {
  var cuiCanvas = document.getElementById('cui-poster-canvas');
  if (!cuiCanvas) return null;
  var cuiW = 600;
  var cuiH = 900;
  cuiCanvas.width = cuiW;
  cuiCanvas.height = cuiH;
  var cuiCtx = cuiCanvas.getContext('2d');
  var cuiMain = CuiPoster.colorOf(cuiBook.cui_title);

  var cuiBg = cuiCtx.createLinearGradient(0, 0, cuiW, cuiH);
  cuiBg.addColorStop(0, '#1a1a2e');
  cuiBg.addColorStop(1, '#2d2d4a');
  cuiCtx.fillStyle = cuiBg;
  cuiCtx.fillRect(0, 0, cuiW, cuiH);

  cuiCtx.fillStyle = cuiMain;
  cuiCtx.globalAlpha = 0.18;
  cuiCtx.beginPath();
  cuiCtx.arc(cuiW - 60, 110, 180, 0, Math.PI * 2);
  cuiCtx.fill();
  cuiCtx.beginPath();
  cuiCtx.arc(60, cuiH - 100, 140, 0, Math.PI * 2);
  cuiCtx.fill();
  cuiCtx.globalAlpha = 1;

  cuiCtx.fillStyle = 'rgba(255,255,255,0.9)';
  cuiCtx.font = '20px "Microsoft YaHei", sans-serif';
  cuiCtx.textAlign = 'left';
  cuiCtx.fillText('轻悦小说 · 好书推荐', 48, 70);

  var cuiCoverX = 48;
  var cuiCoverY = 130;
  var cuiCoverW = 240;
  var cuiCoverH = 320;
  cuiCtx.fillStyle = cuiMain;
  cuiCtx.fillRect(cuiCoverX, cuiCoverY, cuiCoverW, cuiCoverH);
  if (cuiBook.cui_cover) {
    var cuiImg = new Image();
    cuiImg.crossOrigin = 'anonymous';
    cuiImg.onload = function () {
      try {
        cuiCtx.drawImage(cuiImg, cuiCoverX, cuiCoverY, cuiCoverW, cuiCoverH);
      } catch (e) { console.error('海报封面绘制失败:', e); }
      CuiPoster.drawText(cuiBook, cuiMain, cuiW, cuiH);
    };
    cuiImg.onerror = function () { CuiPoster.drawText(cuiBook, cuiMain, cuiW, cuiH); };
    cuiImg.src = cuiBook.cui_cover;
  } else {
    CuiPoster.drawText(cuiBook, cuiMain, cuiW, cuiH);
  }
  return cuiCanvas;
};

CuiPoster.drawText = function (cuiBook, cuiMain, cuiW, cuiH) {
  var cuiCtx = document.getElementById('cui-poster-canvas').getContext('2d');
  cuiCtx.textAlign = 'left';
  cuiCtx.fillStyle = '#ffffff';
  cuiCtx.font = 'bold 40px "Microsoft YaHei", sans-serif';
  CuiPoster.wrapText(cuiCtx, cuiBook.cui_title || '未命名', 48, 520, cuiW - 96, 52, 2);

  cuiCtx.fillStyle = 'rgba(255,255,255,0.75)';
  cuiCtx.font = '22px "Microsoft YaHei", sans-serif';
  cuiCtx.fillText('作者：' + (cuiBook.cui_author || '佚名'), 48, 620);

  var cuiTags = cuiBook.cui_tags || [];
  if (typeof cuiTags === 'string') cuiTags = cuiTags.split(/[，,]/);
  cuiCtx.font = '20px "Microsoft YaHei", sans-serif';
  var cuiTagX = 48;
  for (var i = 0; i < Math.min(3, cuiTags.length); i++) {
    var cuiTag = String(cuiTags[i]).trim();
    if (!cuiTag) continue;
    var cuiTagW = cuiCtx.measureText(cuiTag).width + 28;
    if (cuiTagX + cuiTagW > cuiW - 40) break;
    cuiCtx.fillStyle = cuiMain;
    cuiCtx.fillRect(cuiTagX, 660, cuiTagW, 38);
    cuiCtx.fillStyle = '#1a1a2e';
    cuiCtx.fillText(cuiTag, cuiTagX + 14, 686);
    cuiTagX += cuiTagW + 12;
  }

  cuiCtx.fillStyle = 'rgba(255,255,255,0.85)';
  cuiCtx.font = '22px "Microsoft YaHei", sans-serif';
  cuiCtx.fillText('评分 ' + (cuiBook.cui_rating_avg || cuiBook.cui_rating || 0) + '　·　' + (cuiBook.cui_word_count || cuiBook.cui_words || '?') + '字', 48, 770);

  cuiCtx.fillStyle = 'rgba(255,255,255,0.55)';
  cuiCtx.font = '18px "Microsoft YaHei", sans-serif';
  cuiCtx.fillText('扫码或在书城搜索书名，即可开始阅读', 48, cuiH - 60);
};

CuiPoster.open = function (cuiBook) {
  var cuiModal = document.getElementById('cui-poster-modal');
  if (!cuiModal) {
    cuiModal = document.createElement('div');
    cuiModal.id = 'cui-poster-modal';
    cuiModal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:1200;align-items:center;justify-content:center;padding:20px;';
    cuiModal.innerHTML = '<div style="background:#fff;border-radius:14px;padding:16px;max-width:420px;width:100%;text-align:center;">' +
      '<canvas id="cui-poster-canvas" style="width:100%;border-radius:10px;display:block;"></canvas>' +
      '<div style="display:flex;gap:10px;margin-top:14px;">' +
      '<button onclick="CuiPoster.download()" style="flex:1;padding:10px;border:0;border-radius:10px;background:#71d6cd;color:#fff;font-weight:700;font-size:14px;cursor:pointer;">保存海报</button>' +
      '<button onclick="CuiPoster.close()" style="flex:1;padding:10px;border:1px solid #ddd;border-radius:10px;background:#fff;color:#666;font-size:14px;cursor:pointer;">关闭</button>' +
      '</div></div>';
    document.body.appendChild(cuiModal);
  }
  cuiModal.style.display = 'flex';
  CuiPoster.make(cuiBook);
};

CuiPoster.close = function () {
  var cuiModal = document.getElementById('cui-poster-modal');
  if (cuiModal) cuiModal.style.display = 'none';
};

CuiPoster.download = function () {
  var cuiCanvas = document.getElementById('cui-poster-canvas');
  if (!cuiCanvas) return;
  try {
    var cuiLink = document.createElement('a');
    cuiLink.download = '轻悦小说-分享海报.png';
    cuiLink.href = cuiCanvas.toDataURL('image/png');
    cuiLink.click();
    console.log('海报保存成功');
  } catch (cuiError) {
    console.error('海报保存失败:', cuiError);
  }
};
