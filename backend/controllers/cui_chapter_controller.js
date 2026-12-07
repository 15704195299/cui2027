/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
章节控制器
*/
const cuiChapterModel = require('../models/cui_chapter_model');
const cuiRes = require('../config/cui_res');

const cuiChapterController = {
  async cuiList(req, res) {
    try { cuiRes(res, 0, 'ok', await cuiChapterModel.cuiListByNovel(req.params.novelId)); }
    catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiDetail(req, res) {
    try { const c = await cuiChapterModel.cuiGetById(req.params.id); if (!c) return cuiRes(res, 1, '章节不存在'); cuiRes(res, 0, 'ok', c); }
    catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiCreate(req, res) {
    try { cuiRes(res, 0, 'ok', { id: await cuiChapterModel.cuiCreate(req.body) }); }
    catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiUpdate(req, res) {
    try { await cuiChapterModel.cuiUpdate(req.params.id, req.body); cuiRes(res, 0, 'ok'); }
    catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiDelete(req, res) {
    try { await cuiChapterModel.cuiDelete(req.params.id); cuiRes(res, 0, 'ok'); }
    catch (e) { cuiRes(res, 1, e.message); }
  }
};
module.exports = cuiChapterController;
