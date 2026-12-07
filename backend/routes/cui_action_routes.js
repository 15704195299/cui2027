/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
书架/评分/评论路由
*/
const express = require('express');
const cuiRouter = express.Router();
const cuiCtrl = require('../controllers/cui_action_controller');

cuiRouter.get('/bookshelf', cuiCtrl.cuiBookshelf);
cuiRouter.post('/bookshelf/toggle', cuiCtrl.cuiToggleBookshelf);
cuiRouter.post('/rate', cuiCtrl.cuiRate);
cuiRouter.post('/comment', cuiCtrl.cuiAddComment);
cuiRouter.get('/comments/:novelId', cuiCtrl.cuiGetComments);

module.exports = cuiRouter;
