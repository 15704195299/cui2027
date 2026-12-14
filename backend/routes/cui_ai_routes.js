/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
AI 选书助手路由
*/
const express = require('express');
const cuiRouter = express.Router();
const cuiCtrl = require('../controllers/cui_ai_controller');

cuiRouter.get('/status', cuiCtrl.cuiStatus);
cuiRouter.post('/recommend', cuiCtrl.cuiRecommend);
cuiRouter.post('/ask', cuiCtrl.cuiAsk);

module.exports = cuiRouter;
