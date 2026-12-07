/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
小说控制器
*/
const cuiNovelModel = require('../models/cui_novel_model');
const cuiCategoryModel = require('../models/cui_category_model');
const cuiRes = require('../config/cui_res');

const cuiNovelController = {
  async cuiList(req, res) {
    try {
      const params = {
        category_id: req.query.category_id,
        keyword: req.query.keyword,
        limit: req.query.limit,
        offset: req.query.offset
      };
      const list = await cuiNovelModel.cuiList(params);
      const total = await cuiNovelModel.cuiCount(params);
      cuiRes(res, 0, 'ok', { list, total });
    } catch (e) { console.error(e); cuiRes(res, 1, e.message); }
  },
  async cuiDetail(req, res) {
    try {
      const novel = await cuiNovelModel.cuiGetById(req.params.id);
      if (!novel) return cuiRes(res, 1, '小说不存在');
      const category = novel.cui_category_id ? await cuiCategoryModel.cuiGetById(novel.cui_category_id) : null;
      cuiRes(res, 0, 'ok', { novel, category });
    } catch (e) { console.error(e); cuiRes(res, 1, e.message); }
  },
  async cuiHome(req, res) {
    try {
      const categories = await cuiCategoryModel.cuiList();
      const hot = await cuiNovelModel.cuiGetHot(8);
      const featured = await cuiNovelModel.cuiGetFeatured(5);
      const latest = await cuiNovelModel.cuiList({ limit: 6 });
      cuiRes(res, 0, 'ok', { categories, hot, featured, latest });
    } catch (e) { console.error(e); cuiRes(res, 1, e.message); }
  },
  async cuiAdminList(req, res) {
    try {
      const list = await cuiNovelModel.cuiList({ keyword: req.query.keyword, limit: 50, offset: 0 });
      cuiRes(res, 0, 'ok', list);
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiAdminCreate(req, res) {
    try {
      const id = await cuiNovelModel.cuiCreate(req.body);
      cuiRes(res, 0, 'ok', { id });
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiAdminUpdate(req, res) {
    try {
      await cuiNovelModel.cuiUpdate(req.params.id, req.body);
      cuiRes(res, 0, 'ok');
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiAdminDelete(req, res) {
    try {
      await cuiNovelModel.cuiDelete(req.params.id);
      cuiRes(res, 0, 'ok');
    } catch (e) { cuiRes(res, 1, e.message); }
  }
};
module.exports = cuiNovelController;
