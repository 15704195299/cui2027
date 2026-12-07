/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
分类路由
*/
const express = require('express');
const cuiRouter = express.Router();
const cuiCtrl = require('../controllers/cui_category_controller');

cuiRouter.get('/', cuiCtrl.cuiList);
cuiRouter.post('/', cuiCtrl.cuiCreate);
cuiRouter.put('/:id', cuiCtrl.cuiUpdate);
cuiRouter.delete('/:id', cuiCtrl.cuiDelete);

module.exports = cuiRouter;
