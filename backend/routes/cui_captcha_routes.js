/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
图形验证码路由 - SVG 数字验证码，答案写入 cookie
*/
const express = require('express');
const cuiRouter = express.Router();

function cuiRandomCode() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

cuiRouter.get('/', function (req, res) {
  const code = cuiRandomCode();
  const chars = code.split('');
  const colors = ['#4bb8af', '#71d6cd', '#5c9ead', '#28c6b9'];
  let svg = '<svg xmlns="http://www.w3.org/2000/svg" width="110" height="38" viewBox="0 0 110 38">';
  svg += '<rect width="110" height="38" fill="#f2fbf9"/>';
  for (let i = 0; i < 4; i++) {
    const x = 12 + i * 24;
    const y = 26 + (i % 2) * 2;
    svg += '<text x="' + x + '" y="' + y + '" font-size="22" font-family="KaiTi,serif" fill="' + colors[i] + '" transform="rotate(' + ((i - 1.5) * 8) + ' ' + x + ' ' + y + ')">' + chars[i] + '</text>';
  }
  for (let i = 0; i < 3; i++) {
    const x1 = Math.floor(Math.random() * 110);
    const y1 = Math.floor(Math.random() * 38);
    svg += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + (x1 + 20) + '" y2="' + (y1 + 10) + '" stroke="#c8e8e2" stroke-width="1"/>';
  }
  svg += '</svg>';
  res.cookie('cui_captcha', code, { maxAge: 5 * 60 * 1000, httpOnly: true, sameSite: 'lax' });
  res.type('svg').send(svg);
});

module.exports = cuiRouter;
