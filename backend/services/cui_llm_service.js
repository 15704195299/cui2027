/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
大模型服务 - AI 选书助手，密钥仅从后端环境变量读取
*/
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const CUI_DEFAULT_BASE = 'https://dashscope.aliyuncs.com/compatible-mode/v1';
const CUI_KEYLESS_URL = 'https://text.pollinations.ai/';

function cuiConfigured() {
  return Boolean(process.env.LLM_API_KEY);
}

function cuiKeylessAvailable() {
  return true;
}

async function cuiKeylessChat(cuiPrompt) {
  try {
    const cuiResponse = await fetch(CUI_KEYLESS_URL + encodeURIComponent(cuiPrompt), {
      signal: AbortSignal.timeout(15000)
    });
    if (!cuiResponse.ok) return { ok: false, reason: 'HTTP_' + cuiResponse.status };
    const cuiText = await cuiResponse.text();
    return { ok: true, content: String(cuiText).slice(0, 4000), provider: 'pollinations' };
  } catch (cuiError) {
    return { ok: false, reason: String(cuiError.message || cuiError).slice(0, 160) };
  }
}

function cuiShortlist(cuiPreference, cuiCandidates, cuiLimit) {
  const cuiTokens = String(cuiPreference || '')
    .split(/[，,、\s;；]+/)
    .filter(function (cuiToken) { return cuiToken.length >= 2; })
    .slice(0, 8);
  return cuiCandidates.map(function (cuiBook) {
    const cuiText = [cuiBook.cui_title, cuiBook.cui_author, cuiBook.cui_tags, cuiBook.cui_intro].join(' ');
    const cuiHits = cuiTokens.filter(function (cuiToken) { return cuiText.indexOf(cuiToken) >= 0; });
    const cuiRating = parseFloat(cuiBook.cui_rating_avg) || 0;
    return { book: cuiBook, score: cuiRating * 2 + cuiHits.length * 5 };
  }).sort(function (a, b) { return b.score - a.score; })
    .slice(0, Math.max(8, cuiLimit * 2))
    .map(function (cuiRow) { return cuiRow.book; });
}

function cuiBuildPrompt(cuiPreference, cuiBrief, cuiLimit) {
  return '你是好书推荐助手。只输出 JSON，不要输出解释文字。' +
    'JSON 格式为 {"summary":"推荐说明","items":[{"id":1,"reason":"推荐理由","score":9}]}。' +
    'id 必须来自候选书籍，不得编造。用户阅读偏好：' + cuiPreference +
    '。候选书籍：' + JSON.stringify(cuiBrief) +
    '。请选择最匹配的 ' + cuiLimit + ' 本并给出简短理由。';
}

function cuiCleanJson(cuiText) {
  let cuiResult = String(cuiText || '').trim();
  const cuiFence = cuiResult.match(/```(?:json)?([\s\S]*?)```/i);
  if (cuiFence) cuiResult = cuiFence[1].trim();
  const cuiStart = cuiResult.indexOf('{');
  const cuiEnd = cuiResult.lastIndexOf('}');
  if (cuiStart >= 0 && cuiEnd > cuiStart) cuiResult = cuiResult.slice(cuiStart, cuiEnd + 1);
  return cuiResult;
}

async function cuiChat(cuiMessages) {
  const cuiKey = process.env.LLM_API_KEY;
  if (!cuiKey) return { ok: false, reason: 'LLM_API_KEY_NOT_SET' };
  const cuiBase = (process.env.LLM_BASE_URL || CUI_DEFAULT_BASE).replace(/\/+$/, '');
  const cuiModel = process.env.LLM_MODEL || 'qwen-plus';
  try {
    const cuiResponse = await fetch(cuiBase + '/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + cuiKey
      },
      body: JSON.stringify({
        model: cuiModel,
        messages: cuiMessages,
        temperature: 0.35,
        max_tokens: 600
      }),
      signal: AbortSignal.timeout(12000)
    });
    if (!cuiResponse.ok) {
      const cuiBody = await cuiResponse.text();
      return { ok: false, reason: 'HTTP_' + cuiResponse.status + ' ' + cuiBody.slice(0, 160) };
    }
    const cuiJson = await cuiResponse.json();
    const cuiChoice = cuiJson.choices && cuiJson.choices[0];
    const cuiContent = cuiChoice && cuiChoice.message && cuiChoice.message.content;
    return { ok: true, content: typeof cuiContent === 'string' ? cuiContent : JSON.stringify(cuiContent || '') };
  } catch (cuiError) {
    return { ok: false, reason: String(cuiError.message || cuiError).slice(0, 160) };
  }
}

function cuiParseRecommendation(cuiText, cuiCandidates, cuiLimit) {
  let cuiParsed;
  try { cuiParsed = JSON.parse(cuiCleanJson(cuiText)); } catch (e) { return null; }
  if (!cuiParsed || !Array.isArray(cuiParsed.items)) return null;
  const cuiById = new Map(cuiCandidates.map(function (cuiBook) { return [Number(cuiBook.cui_id), cuiBook]; }));
  const cuiItems = [];
  const cuiSeen = new Set();
  cuiParsed.items.forEach(function (cuiItem) {
    const cuiId = Number(cuiItem.id);
    const cuiBook = cuiById.get(cuiId);
    if (!cuiBook || cuiSeen.has(cuiId) || cuiItems.length >= cuiLimit) return;
    cuiSeen.add(cuiId);
    cuiItems.push({
      id: cuiId,
      title: cuiBook.cui_title,
      author: cuiBook.cui_author,
      cover: cuiBook.cui_cover_url,
      reason: String(cuiItem.reason || '符合你的阅读偏好').slice(0, 140),
      score: Number(cuiItem.score) || 0
    });
  });
  if (!cuiItems.length) return null;
  return {
    summary: String(cuiParsed.summary || '已根据你的阅读偏好生成推荐。').slice(0, 220),
    items: cuiItems
  };
}

function cuiLocalRecommend(cuiPreference, cuiCandidates, cuiLimit) {
  const cuiTokens = String(cuiPreference || '')
    .split(/[，,、\s;；]+/)
    .filter(function (cuiToken) { return cuiToken.length >= 2; })
    .slice(0, 8);
  const cuiScored = cuiCandidates.map(function (cuiBook) {
    const cuiText = [cuiBook.cui_title, cuiBook.cui_author, cuiBook.cui_tags, cuiBook.cui_intro].join(' ');
    const cuiHits = cuiTokens.filter(function (cuiToken) { return cuiText.indexOf(cuiToken) >= 0; });
    const cuiRating = parseFloat(cuiBook.cui_rating_avg) || 0;
    return {
      book: cuiBook,
      hits: cuiHits,
      score: cuiRating * 2 + cuiHits.length * 5
    };
  }).sort(function (a, b) { return b.score - a.score; }).slice(0, cuiLimit);
  const cuiItems = cuiScored.map(function (cuiRow) {
    const cuiRating = parseFloat(cuiRow.book.cui_rating_avg) || 0;
    return {
      id: cuiRow.book.cui_id,
      title: cuiRow.book.cui_title,
      author: cuiRow.book.cui_author,
      cover: cuiRow.book.cui_cover_url,
      reason: cuiRow.hits.length
        ? '匹配偏好「' + cuiRow.hits.join('、') + '」，评分 ' + cuiRating.toFixed(1)
        : '高分佳作，评分 ' + cuiRating.toFixed(1),
      score: Number(cuiRow.score.toFixed(1))
    };
  });
  return {
    summary: cuiTokens.length
      ? '已按偏好关键词与评分完成本地智能筛选。'
      : '暂未识别具体偏好，先为你推荐评分较高的作品。',
    items: cuiItems
  };
}

async function cuiRecommend(cuiPreference, cuiCandidates, cuiLimit) {
  const cuiLimitSafe = Math.min(5, Math.max(1, parseInt(cuiLimit) || 3));
  const cuiShort = cuiShortlist(cuiPreference, cuiCandidates, cuiLimitSafe);
  const cuiBrief = cuiShort.map(function (cuiBook) {
    return {
      id: cuiBook.cui_id,
      title: cuiBook.cui_title,
      author: cuiBook.cui_author,
      tags: cuiBook.cui_tags,
      intro: String(cuiBook.cui_intro || '').slice(0, 50),
      rating: cuiBook.cui_rating_avg
    };
  });
  const cuiPrompt = cuiBuildPrompt(cuiPreference, cuiBrief, cuiLimitSafe);
  const cuiMessages = [
    { role: 'system', content: '你是好书推荐助手。只输出 JSON，不要输出解释文字。' },
    { role: 'user', content: cuiPrompt }
  ];

  let cuiChatResult = { ok: false, reason: 'LLM_API_KEY_NOT_SET' };
  if (cuiConfigured()) {
    cuiChatResult = await cuiChat(cuiMessages);
  }
  if (!cuiChatResult.ok && cuiKeylessAvailable()) {
    cuiChatResult = await cuiKeylessChat(cuiPrompt);
  }
  const cuiParsed = cuiChatResult.ok ? cuiParseRecommendation(cuiChatResult.content, cuiShort, cuiLimitSafe) : null;
  if (cuiParsed) {
    return Object.assign({
      source: 'llm',
      configured: cuiConfigured(),
      provider: cuiChatResult.provider || 'configured'
    }, cuiParsed);
  }
  return Object.assign({
    source: 'local',
    configured: cuiConfigured(),
    note: '大模型调用失败，已回退本地推荐：' + cuiChatResult.reason
  }, cuiLocalRecommend(cuiPreference, cuiCandidates, cuiLimitSafe));
}

module.exports = {
  cuiConfigured,
  cuiKeylessAvailable,
  cuiRecommend,
  cuiChat,
  cuiKeylessChat
};
