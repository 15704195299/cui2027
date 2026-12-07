/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
用户路由
*/
const express = require('express');
const cuiRouter = express.Router();
const cuiCtrl = require('../controllers/cui_user_controller');
const { cuiAdminRequired } = require('../middleware/cui_auth');

cuiRouter.post('/login', cuiCtrl.cuiLogin);
cuiRouter.post('/register', cuiCtrl.cuiRegister);
cuiRouter.post('/logout', cuiCtrl.cuiLogout);
cuiRouter.get('/current', cuiCtrl.cuiCurrent);
cuiRouter.get('/page', cuiAdminRequired, cuiCtrl.cuiPage);
cuiRouter.get('/', cuiAdminRequired, cuiCtrl.cuiList);
cuiRouter.delete('/:id', cuiAdminRequired, cuiCtrl.cuiDelete);

module.exports = cuiRouter;
