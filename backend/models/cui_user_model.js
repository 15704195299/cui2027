/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
用户数据模型
*/
const cuiPool = require('../config/cui_db');

const cuiUserModel = {
  async cuiList() {
    const [rows] = await cuiPool.query('SELECT cui_id,cui_username,cui_avatar,cui_role,cui_created_at FROM cui_users ORDER BY cui_id ASC');
    return rows;
  },
  async cuiGetById(id) {
    const [rows] = await cuiPool.query('SELECT cui_id,cui_username,cui_avatar,cui_role,cui_created_at FROM cui_users WHERE cui_id = ?', [id]);
    return rows[0] || null;
  },
  async cuiLogin(username, password) {
    const [rows] = await cuiPool.query('SELECT * FROM cui_users WHERE cui_username=? AND cui_password=?', [username, password]);
    return rows[0] || null;
  },
  async cuiRegister(username, password) {
    const [exist] = await cuiPool.query('SELECT cui_id FROM cui_users WHERE cui_username=?', [username]);
    if (exist.length > 0) return { code: 1, msg: '用户名已存在' };
    const [res] = await cuiPool.query('INSERT INTO cui_users (cui_username,cui_password) VALUES (?,?)', [username, password]);
    return { code: 0, id: res.insertId };
  },
  async cuiDelete(id) {
    await cuiPool.query('DELETE FROM cui_users WHERE cui_id = ?', [id]);
  },
  async cuiStats() {
    const [userCount] = await cuiPool.query('SELECT COUNT(*) AS cnt FROM cui_users');
    const [bookCount] = await cuiPool.query('SELECT COUNT(*) AS cnt FROM cui_bookshelf');
    const [comCount] = await cuiPool.query('SELECT COUNT(*) AS cnt FROM cui_comments');
    const [rateCount] = await cuiPool.query('SELECT COUNT(*) AS cnt FROM cui_ratings');
    return { userCount: userCount[0].cnt, bookCount: bookCount[0].cnt, commentCount: comCount[0].cnt, ratingCount: rateCount[0].cnt };
  }
};
module.exports = cuiUserModel;
