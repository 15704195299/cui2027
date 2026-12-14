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

// AI 书友问答：把候选书库摘要装入提示词，返回带可点击书籍的答复
function cuiBuildAskPrompt(cuiQuestion, cuiBrief) {
  return '你是轻悦小说书城的书友问答助手，回答要简短、友好、基于下列本站书库。' +
    '如果推荐书籍，只能从候选列表中选，并在回答里用《书名》标注。' +
    '候选书籍（id/书名/作者/标签/评分）：' + JSON.stringify(cuiBrief) +
    '。读者的问题是：' + cuiQuestion;
}

function cuiLocalAsk(cuiQuestion, cuiCandidates) {
  var cuiTokens = String(cuiQuestion || '')
    .split(/[，,、\s;；《》?？吗呢啊的]/)
    .filter(function (t) { return t.length >= 2; })
    .slice(0, 8);
  var cuiScored = cuiCandidates.map(function (cuiBook) {
    var cuiText = [cuiBook.cui_title, cuiBook.cui_author, cuiBook.cui_tags, cuiBook.cui_intro].join(' ');
    var cuiHits = cuiTokens.filter(function (t) { return cuiText.indexOf(t) >= 0; });
    return { book: cuiBook, hits: cuiHits, score: cuiHits.length * 5 + (parseFloat(cuiBook.cui_rating_avg) || 0) };
  }).sort(function (a, b) { return b.score - a.score; });
  var cuiTop = cuiScored.filter(function (r) { return r.hits.length > 0; }).slice(0, 3);
  if (!cuiTop.length) cuiTop = cuiScored.slice(0, 3);
  var cuiItems = cuiTop.map(function (r) {
    return {
      id: r.book.cui_id,
      title: r.book.cui_title,
      author: r.book.cui_author,
      cover: r.book.cui_cover_url,
      reason: r.hits.length ? '匹配你问的「' + r.hits.join('、') + '」' : '书库高分作品'
    };
  });
  var cuiNames = cuiItems.map(function (x) { return '《' + x.title + '》'; }).join('、');
  return {
    answer: '我根据书库内容为你找到这些相关作品：' + cuiNames + '，可以点开看看是否合口味。',
    source: 'local',
    items: cuiItems
  };
}

function cuiExtractAsked(cuiAnswer, cuiCandidates) {
  var cuiItems = [];
  var cuiSeen = {};
  for (var i = 0; i < cuiCandidates.length && cuiItems.length < 4; i++) {
    var cuiBook = cuiCandidates[i];
    if (cuiAnswer.indexOf('《' + cuiBook.cui_title + '》') >= 0 && !cuiSeen[cuiBook.cui_id]) {
      cuiSeen[cuiBook.cui_id] = 1;
      cuiItems.push({
        id: cuiBook.cui_id,
        title: cuiBook.cui_title,
        author: cuiBook.cui_author,
        cover: cuiBook.cui_cover_url,
        reason: '书中提到，点击查看'
      });
    }
  }
  return cuiItems;
}

async function cuiAsk(cuiQuestion, cuiCandidates) {
  var cuiBrief = cuiCandidates.slice(0, 30).map(function (cuiBook) {
    return {
      id: cuiBook.cui_id,
      title: cuiBook.cui_title,
      author: cuiBook.cui_author,
      tags: cuiBook.cui_tags,
      rating: cuiBook.cui_rating_avg
    };
  });
  var cuiPrompt = cuiBuildAskPrompt(cuiQuestion, cuiBrief);
  var cuiMessages = [
    { role: 'system', content: '你是轻悦小说书城的书友问答助手，只回答与本站书库相关的问题，回答控制在 120 字内。' },
    { role: 'user', content: cuiPrompt }
  ];
  var cuiResult = { ok: false, reason: 'LLM_API_KEY_NOT_SET' };
  if (cuiConfigured()) cuiResult = await cuiChat(cuiMessages);
  if (!cuiResult.ok && cuiKeylessAvailable()) cuiResult = await cuiKeylessChat(cuiPrompt);
  var cuiAnswer = cuiResult.ok ? String(cuiResult.content || '').trim() : '';
  if (cuiAnswer) {
    var cuiItems = cuiExtractAsked(cuiAnswer, cuiCandidates);
    if (!cuiItems.length) {
      var cuiTop = cuiCandidates.slice(0, 2).map(function (cuiBook) {
        return { id: cuiBook.cui_id, title: cuiBook.cui_title, author: cuiBook.cui_author, cover: cuiBook.cui_cover_url, reason: '书库推荐' };
      });
      cuiItems = cuiTop;
    }
    return {
      answer: cuiAnswer.slice(0, 500),
      source: 'llm',
      provider: cuiResult.provider || 'configured',
      items: cuiItems
    };
  }
  return Object.assign({ note: '大模型不可用，已用本地书库匹配：' + cuiResult.reason }, cuiLocalAsk(cuiQuestion, cuiCandidates));
}

module.exports = {
  cuiConfigured,
  cuiKeylessAvailable,
  cuiRecommend,
  cuiAsk,
  cuiChat,
  cuiKeylessChat
};
