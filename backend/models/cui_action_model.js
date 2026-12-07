/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
书架/评分/评论数据模型
*/
const cuiPool = require('../config/cui_db');

const cuiActionModel = {
  async cuiToggleBookshelf(userId, novelId) {
    const [exist] = await cuiPool.query('SELECT cui_id FROM cui_bookshelf WHERE cui_user_id=? AND cui_novel_id=?', [userId, novelId]);
    if (exist.length > 0) {
      await cuiPool.query('DELETE FROM cui_bookshelf WHERE cui_user_id=? AND cui_novel_id=?', [userId, novelId]);
      return { action: 'remove' };
    }
    await cuiPool.query('INSERT INTO cui_bookshelf (cui_user_id,cui_novel_id) VALUES (?,?)', [userId, novelId]);
    return { action: 'add' };
  },
  async cuiGetBookshelf(userId) {
    const [rows] = await cuiPool.query(
      'SELECT n.* FROM cui_bookshelf b JOIN cui_novels n ON b.cui_novel_id=n.cui_id WHERE b.cui_user_id=? ORDER BY b.cui_created_at DESC',
      [userId]
    );
    return rows;
  },
  async cuiIsInBookshelf(userId, novelId) {
    const [rows] = await cuiPool.query('SELECT cui_id FROM cui_bookshelf WHERE cui_user_id=? AND cui_novel_id=?', [userId, novelId]);
    return rows.length > 0;
  },
  async cuiRate(userId, novelId, score) {
    if (score < 1 || score > 5) return { code: 1, msg: '评分范围 1-5' };
    await cuiPool.query('INSERT INTO cui_ratings (cui_user_id,cui_novel_id,cui_score) VALUES (?,?,?) ON DUPLICATE KEY UPDATE cui_score=?', [userId, novelId, score, score]);
    await cuiPool.query('UPDATE cui_novels SET cui_rating_avg=(SELECT ROUND(AVG(cui_score),2) FROM cui_ratings WHERE cui_novel_id=?) WHERE cui_id=?', [novelId, novelId]);
    return { code: 0 };
  },
  async cuiAddComment(userId, novelId, content) {
    const [res] = await cuiPool.query('INSERT INTO cui_comments (cui_user_id,cui_novel_id,cui_content) VALUES (?,?,?)', [userId, novelId, content]);
    return res.insertId;
  },
  async cuiGetComments(novelId) {
    const [rows] = await cuiPool.query(
      'SELECT c.*, u.cui_username FROM cui_comments c JOIN cui_users u ON c.cui_user_id=u.cui_id WHERE c.cui_novel_id=? ORDER BY c.cui_created_at DESC LIMIT 30',
      [novelId]
    );
    return rows;
  }
};
module.exports = cuiActionModel;
