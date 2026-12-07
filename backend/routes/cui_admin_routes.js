/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
管理后台路由
*/
const express = require('express');
const cuiRouter = express.Router();
const cuiNovelCtrl = require('../controllers/cui_novel_controller');
const cuiUserModel = require('../models/cui_user_model');
const cuiNovelModel = require('../models/cui_novel_model');
const cuiCategoryModel = require('../models/cui_category_model');
const cuiChapterModel = require('../models/cui_chapter_model');
const cuiRes = require('../config/cui_res');

cuiRouter.get('/overview', async (req, res) => {
  try {
    const userStats = await cuiUserModel.cuiStats();
    const novelStats = await cuiNovelModel.cuiStats();
    const cats = await cuiCategoryModel.cuiList();
    const allChap = await cuiChapterModel.cuiAll();
    cuiRes(res, 0, 'ok', { ...userStats, ...novelStats, categoryCount: cats.length, chapterCount: allChap.length });
  } catch (e) { cuiRes(res, 1, e.message); }
});

cuiRouter.get('/novels', cuiNovelCtrl.cuiAdminList);
cuiRouter.post('/novels', cuiNovelCtrl.cuiAdminCreate);
cuiRouter.put('/novels/:id', cuiNovelCtrl.cuiAdminUpdate);
cuiRouter.delete('/novels/:id', cuiNovelCtrl.cuiAdminDelete);

module.exports = cuiRouter;
