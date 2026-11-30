/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-11-30 |大模型：Seed-Code
*/
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const cuiApp = express();
const cuiPort = process.env.PORT || 9122;

cuiApp.use(cors());
cuiApp.use(express.json());
cuiApp.use(express.urlencoded({ extended: true }));

cuiApp.use(express.static(path.join(__dirname, '..', 'frontend')));

cuiApp.get('/api/health', (cuiReq, cuiRes) => {
  cuiRes.json({ code: 0, msg: '服务运行正常', data: { time: new Date().toISOString() } });
});

cuiApp.listen(cuiPort, () => {
  console.log(`服务器已启动：http://localhost:${cuiPort}`);
});
