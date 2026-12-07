/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
书架/评分/评论控制器
*/
const cuiActionModel = require('../models/cui_action_model');
const cuiRes = require('../config/cui_res');

const cuiActionController = {
  async cuiBookshelf(req, res) {
    try {
      const userId = parseInt(req.query.user_id) || 2;
      cuiRes(res, 0, 'ok', await cuiActionModel.cuiGetBookshelf(userId));
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiToggleBookshelf(req, res) {
    try {
      const { user_id, novel_id } = req.body;
      cuiRes(res, 0, 'ok', await cuiActionModel.cuiToggleBookshelf(user_id, novel_id));
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiRate(req, res) {
    try {
      const { user_id, novel_id, score } = req.body;
      cuiRes(res, 0, 'ok', await cuiActionModel.cuiRate(user_id, novel_id, score));
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiAddComment(req, res) {
    try {
      const { user_id, novel_id, content } = req.body;
      const id = await cuiActionModel.cuiAddComment(user_id, novel_id, content);
      cuiRes(res, 0, 'ok', { id });
    } catch (e) { cuiRes(res, 1, e.message); }
  },
  async cuiGetComments(req, res) {
    try { cuiRes(res, 0, 'ok', await cuiActionModel.cuiGetComments(req.params.novelId)); }
    catch (e) { cuiRes(res, 1, e.message); }
  }
};
module.exports = cuiActionController;
