/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
小说数据模型
*/
const cuiPool = require('../config/cui_db');

const cuiNovelModel = {
  async cuiList(params = {}) {
    let cuiSql = 'SELECT * FROM cui_novels WHERE 1=1';
    const cuiParams = [];
    if (params.category_id) { cuiSql += ' AND cui_category_id = ?'; cuiParams.push(params.category_id); }
    if (params.status) { cuiSql += ' AND cui_status = ?'; cuiParams.push(params.status); }
    if (params.keyword) { cuiSql += ' AND (cui_title LIKE ? OR cui_author LIKE ? OR cui_tags LIKE ?)';
      const kw = '%' + params.keyword + '%'; cuiParams.push(kw, kw, kw); }
    cuiSql += ' ORDER BY cui_bookshelf_count DESC, cui_id DESC';
    const cuiLimit = parseInt(params.limit) || 10;
    const cuiOffset = parseInt(params.offset) || 0;
    cuiSql += ' LIMIT ' + cuiLimit + ' OFFSET ' + cuiOffset;
    const [rows] = await cuiPool.query(cuiSql, cuiParams);
    return rows;
  },
  async cuiPage(params = {}) {
    const cuiKeyword = params.keyword || '';
    const cuiLimit = parseInt(params.limit) || 10;
    const cuiOffset = parseInt(params.offset) || 0;
    const cuiParams = [];
    let cuiSql = 'SELECT * FROM cui_novels WHERE 1=1';
    if (cuiKeyword) {
      cuiSql += ' AND (cui_title LIKE ? OR cui_author LIKE ? OR cui_tags LIKE ?)';
      const kw = '%' + cuiKeyword + '%';
      cuiParams.push(kw, kw, kw);
    }
    cuiSql += ' ORDER BY cui_bookshelf_count DESC, cui_id DESC LIMIT ' + cuiLimit + ' OFFSET ' + cuiOffset;
    const [rows] = await cuiPool.query(cuiSql, cuiParams);
    let countSql = 'SELECT COUNT(*) AS cnt FROM cui_novels WHERE 1=1';
    if (cuiKeyword) countSql += ' AND (cui_title LIKE ? OR cui_author LIKE ? OR cui_tags LIKE ?)';
    const [count] = await cuiPool.query(countSql, cuiParams);
    return { list: rows, total: count[0].cnt };
  },
  async cuiCount(params = {}) {
    let cuiSql = 'SELECT COUNT(*) AS cnt FROM cui_novels WHERE 1=1';
    const cuiParams = [];
    if (params.category_id) { cuiSql += ' AND cui_category_id = ?'; cuiParams.push(params.category_id); }
    if (params.keyword) { cuiSql += ' AND (cui_title LIKE ? OR cui_author LIKE ? OR cui_tags LIKE ?)';
      const kw = '%' + params.keyword + '%'; cuiParams.push(kw, kw, kw); }
    const [rows] = await cuiPool.query(cuiSql, cuiParams);
    return rows[0].cnt;
  },
  async cuiGetById(id) {
    const [rows] = await cuiPool.query('SELECT * FROM cui_novels WHERE cui_id = ?', [id]);
    return rows[0] || null;
  },
  async cuiGetHot(limit = 10) {
    const [rows] = await cuiPool.query('SELECT * FROM cui_novels ORDER BY cui_bookshelf_count DESC, cui_rating_avg DESC LIMIT ?', [limit]);
    return rows;
  },
  async cuiGetFeatured(limit = 5) {
    const [rows] = await cuiPool.query('SELECT * FROM cui_novels WHERE cui_rating_avg >= 4.5 ORDER BY cui_rating_avg DESC LIMIT ?', [limit]);
    return rows;
  },
  async cuiCreate(data) {
    const [res] = await cuiPool.query(
      'INSERT INTO cui_novels (cui_title,cui_author,cui_cover_url,cui_category_id,cui_intro,cui_status,cui_tags) VALUES (?,?,?,?,?,?,?)',
      [data.cui_title, data.cui_author, data.cui_cover_url, data.cui_category_id, data.cui_intro, data.cui_status, data.cui_tags]
    );
    return res.insertId;
  },
  async cuiUpdate(id, data) {
    await cuiPool.query(
      'UPDATE cui_novels SET cui_title=?,cui_author=?,cui_cover_url=?,cui_category_id=?,cui_intro=?,cui_status=?,cui_tags=? WHERE cui_id=?',
      [data.cui_title, data.cui_author, data.cui_cover_url, data.cui_category_id, data.cui_intro, data.cui_status, data.cui_tags, id]
    );
  },
  async cuiDelete(id) {
    await cuiPool.query('DELETE FROM cui_novels WHERE cui_id = ?', [id]);
  },
  async cuiStats() {
    const [novelCount] = await cuiPool.query('SELECT COUNT(*) AS cnt FROM cui_novels');
    const [totalWords] = await cuiPool.query('SELECT SUM(cui_word_count) AS total FROM cui_novels');
    const [topCat] = await cuiPool.query('SELECT c.cui_name, COUNT(n.cui_id) AS cnt FROM cui_categories c LEFT JOIN cui_novels n ON c.cui_id=n.cui_category_id GROUP BY c.cui_id ORDER BY cnt DESC');
    return { novelCount: novelCount[0].cnt, totalWords: totalWords[0].total || 0, categoryStats: topCat };
  }
};
module.exports = cuiNovelModel;
