/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
用户路由
*/
const express = require('express');
const cuiRouter = express.Router();
const cuiCtrl = require('../controllers/cui_user_controller');

cuiRouter.post('/login', cuiCtrl.cuiLogin);
cuiRouter.post('/register', cuiCtrl.cuiRegister);
cuiRouter.post('/logout', cuiCtrl.cuiLogout);
cuiRouter.get('/current', cuiCtrl.cuiCurrent);
cuiRouter.get('/', cuiCtrl.cuiList);
cuiRouter.delete('/:id', cuiCtrl.cuiDelete);

module.exports = cuiRouter;
