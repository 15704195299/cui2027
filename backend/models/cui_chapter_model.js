/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
章节数据模型
*/
const cuiPool = require('../config/cui_db');

const cuiChapterModel = {
  async cuiAll() {
    const [rows] = await cuiPool.query('SELECT cui_id FROM cui_chapters');
    return rows;
  },
  async cuiListByNovel(novelId) {
    const [rows] = await cuiPool.query('SELECT cui_id,cui_chapter_no,cui_title,cui_word_count FROM cui_chapters WHERE cui_novel_id=? ORDER BY cui_chapter_no ASC', [novelId]);
    return rows;
  },
  async cuiGetById(id) {
    const [rows] = await cuiPool.query('SELECT * FROM cui_chapters WHERE cui_id = ?', [id]);
    return rows[0] || null;
  },
  async cuiCreate(data) {
    const [res] = await cuiPool.query('INSERT INTO cui_chapters (cui_novel_id,cui_chapter_no,cui_title,cui_content,cui_word_count) VALUES (?,?,?,?,?)',
      [data.cui_novel_id, data.cui_chapter_no, data.cui_title, data.cui_content, data.cui_word_count]);
    return res.insertId;
  },
  async cuiUpdate(id, data) {
    await cuiPool.query('UPDATE cui_chapters SET cui_title=?,cui_content=?,cui_word_count=? WHERE cui_id=?',
      [data.cui_title, data.cui_content, data.cui_word_count, id]);
  },
  async cuiDelete(id) {
    await cuiPool.query('DELETE FROM cui_chapters WHERE cui_id = ?', [id]);
  }
};
module.exports = cuiChapterModel;
