/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
分类控制器
*/
const cuiCategoryModel = require('../models/cui_category_model');
const cuiRes = require('../config/cui_res');

const cuiCategoryController = {
  async cuiList(req, res) {
    try { cuiRes(res, 0, 'ok', await cuiCategoryModel.cuiList()); }
    catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiPage(req, res) {
    try { cuiRes(res, 0, 'ok', await cuiCategoryModel.cuiPage(req.query)); }
    catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiCreate(req, res) {
    try { cuiRes(res, 0, 'ok', { id: await cuiCategoryModel.cuiCreate(req.body) }); }
    catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiUpdate(req, res) {
    try { await cuiCategoryModel.cuiUpdate(req.params.id, req.body); cuiRes(res, 0, 'ok'); }
    catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiDelete(req, res) {
    try { await cuiCategoryModel.cuiDelete(req.params.id); cuiRes(res, 0, 'ok'); }
    catch (e) { cuiRes(res, 1, e.message); }
  }
};
module.exports = cuiCategoryController;
