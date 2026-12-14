/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
AI 选书助手控制器
*/
const cuiNovelModel = require('../models/cui_novel_model');
const cuiLlmService = require('../services/cui_llm_service');
const cuiRes = require('../config/cui_res');

const cuiAiController = {
  async cuiStatus(req, res) {
    cuiRes(res, 0, 'ok', {
      configured: cuiLlmService.cuiConfigured(),
      keyless: cuiLlmService.cuiKeylessAvailable()
    });
  },
  async cuiRecommend(req, res) {
    try {
      const cuiPreference = String((req.body && req.body.preference) || '').trim();
      const cuiLimit = parseInt((req.body && req.body.limit) || 3);
      if (!cuiPreference) return cuiRes(res, 1, '请输入阅读偏好');
      const cuiCandidates = await cuiNovelModel.cuiList({ limit: 50 });
      const cuiResult = await cuiLlmService.cuiRecommend(cuiPreference, cuiCandidates, cuiLimit);
      console.log('[AI] recommendation generated:', cuiPreference, '->', cuiResult.source);
      cuiRes(res, 0, 'ok', cuiResult);
    } catch (cuiError) {
      console.error(cuiError);
      cuiRes(res, 1, cuiError.message);
    }
  },
  async cuiAsk(req, res) {
    try {
      const cuiQuestion = String((req.body && req.body.question) || '').trim().slice(0, 300);
      if (!cuiQuestion) return cuiRes(res, 1, '请输入你想问的问题');
      const cuiCandidates = await cuiNovelModel.cuiList({ limit: 50 });
      const cuiResult = await cuiLlmService.cuiAsk(cuiQuestion, cuiCandidates);
      console.log('[AI] question answered:', cuiQuestion, '->', cuiResult.source);
      cuiRes(res, 0, 'ok', cuiResult);
    } catch (cuiError) {
      console.error(cuiError);
      cuiRes(res, 1, cuiError.message);
    }
  }
};

module.exports = cuiAiController;
