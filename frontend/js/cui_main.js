/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-11-30 |大模型：Seed-Code
*/
console.log('项目已加载');

fetch('/api/health')
  .then(cuiRes => cuiRes.json())
  .then(cuiData => {
    console.log('后端健康检查：', cuiData);
  })
  .catch(cuiErr => {
    console.error('后端连接失败：', cuiErr);
  });
