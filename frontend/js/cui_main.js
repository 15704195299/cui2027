/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-11-30 |大模型：Seed-Code
*/
(function () {
  var cuiCanvas = document.getElementById('cui-canvas-bg');
  var cuiCtx = cuiCanvas.getContext('2d');
  var cuiParticles = [];
  var cuiParticleCount = 80;
  var cuiConnectDist = 130;
  var cuiMouse = { x: null, y: null };

  function cuiResize() {
    cuiCanvas.width = window.innerWidth;
    cuiCanvas.height = window.innerHeight;
  }
  cuiResize();
  window.addEventListener('resize', cuiResize);

  function cuiParticle() {
    this.x = Math.random() * cuiCanvas.width;
    this.y = Math.random() * cuiCanvas.height;
    this.vx = (Math.random() - 0.5) * 0.6;
    this.vy = (Math.random() - 0.5) * 0.6;
    this.r = Math.random() * 2 + 1;
  }

  for (var i = 0; i < cuiParticleCount; i++) {
    cuiParticles.push(new cuiParticle());
  }

  cuiCanvas.addEventListener('mousemove', function (e) {
    cuiMouse.x = e.clientX;
    cuiMouse.y = e.clientY;
  });
  cuiCanvas.addEventListener('mouseleave', function () {
    cuiMouse.x = null;
    cuiMouse.y = null;
  });

  function cuiAnimate() {
    cuiCtx.clearRect(0, 0, cuiCanvas.width, cuiCanvas.height);

    for (var i = 0; i < cuiParticles.length; i++) {
      var p = cuiParticles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > cuiCanvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > cuiCanvas.height) p.vy *= -1;

      cuiCtx.beginPath();
      cuiCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      cuiCtx.fillStyle = 'rgba(180, 200, 255, 0.85)';
      cuiCtx.fill();

      if (cuiMouse.x !== null && cuiMouse.y !== null) {
        var dx = cuiMouse.x - p.x;
        var dy = cuiMouse.y - p.y;
        var distM = Math.sqrt(dx * dx + dy * dy);
        if (distM < cuiConnectDist + 60) {
          cuiCtx.beginPath();
          cuiCtx.moveTo(p.x, p.y);
          cuiCtx.lineTo(cuiMouse.x, cuiMouse.y);
          cuiCtx.strokeStyle = 'rgba(180, 200, 255, ' + (1 - distM / (cuiConnectDist + 60)) * 0.6 + ')';
          cuiCtx.lineWidth = 1;
          cuiCtx.stroke();
        }
      }

      for (var j = i + 1; j < cuiParticles.length; j++) {
        var p2 = cuiParticles[j];
        var dx2 = p.x - p2.x;
        var dy2 = p.y - p2.y;
        var dist = Math.sqrt(dx2 * dx2 + dy2 * dy2);
        if (dist < cuiConnectDist) {
          cuiCtx.beginPath();
          cuiCtx.moveTo(p.x, p.y);
          cuiCtx.lineTo(p2.x, p2.y);
          cuiCtx.strokeStyle = 'rgba(180, 200, 255, ' + (1 - dist / cuiConnectDist) * 0.35 + ')';
          cuiCtx.lineWidth = 0.8;
          cuiCtx.stroke();
        }
      }
    }

    requestAnimationFrame(cuiAnimate);
  }

  cuiAnimate();
})();

console.log('崔溢文（24001010122）项目已加载');

fetch('/api/health')
  .then(function (cuiRes) { return cuiRes.json(); })
  .then(function (cuiData) {
    console.log('后端健康检查：', cuiData);
  })
  .catch(function (cuiErr) {
    console.error('后端连接失败：', cuiErr);
  });
