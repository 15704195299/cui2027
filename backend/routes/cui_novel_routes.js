/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
小说路由
*/
const express = require('express');
const cuiRouter = express.Router();
const cuiNovelCtrl = require('../controllers/cui_novel_controller');

cuiRouter.get('/home', cuiNovelCtrl.cuiHome);
cuiRouter.get('/', cuiNovelCtrl.cuiList);
cuiRouter.get('/:id', cuiNovelCtrl.cuiDetail);

module.exports = cuiRouter;
