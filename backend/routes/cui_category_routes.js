/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
分类路由
*/
const express = require('express');
const cuiRouter = express.Router();
const cuiCtrl = require('../controllers/cui_category_controller');
const { cuiAdminRequired } = require('../middleware/cui_auth');

cuiRouter.get('/', cuiCtrl.cuiList);
cuiRouter.get('/page', cuiAdminRequired, cuiCtrl.cuiPage);
cuiRouter.post('/', cuiAdminRequired, cuiCtrl.cuiCreate);
cuiRouter.put('/:id', cuiAdminRequired, cuiCtrl.cuiUpdate);
cuiRouter.delete('/:id', cuiAdminRequired, cuiCtrl.cuiDelete);

module.exports = cuiRouter;
