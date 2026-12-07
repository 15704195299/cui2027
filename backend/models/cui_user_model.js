/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
用户数据模型
*/
const cuiPool = require('../config/cui_db');
const crypto = require('crypto');

// 密码加密：MD5 + 固定盐值，避免明文存储
function cuiHashPassword(cuiPassword) {
  return crypto.createHash('md5').update('cui_' + String(cuiPassword)).digest('hex');
}

const cuiUserModel = {
  async cuiList() {
    const [rows] = await cuiPool.query('SELECT cui_id,cui_username,cui_avatar,cui_role,cui_created_at FROM cui_users ORDER BY cui_id ASC');
    return rows;
  },
  async cuiPage(params = {}) {
    const cuiKeyword = params.keyword || '';
    const cuiLimit = parseInt(params.limit) || 10;
    const cuiOffset = parseInt(params.offset) || 0;
    const cuiWhere = cuiKeyword ? 'WHERE cui_username LIKE ?' : '';
    const cuiArgs = cuiKeyword ? ['%' + cuiKeyword + '%'] : [];
    const [rows] = await cuiPool.query('SELECT cui_id,cui_username,cui_avatar,cui_role,cui_created_at FROM cui_users ' + cuiWhere + ' ORDER BY cui_id ASC LIMIT ' + cuiLimit + ' OFFSET ' + cuiOffset, cuiArgs);
    const [count] = await cuiPool.query('SELECT COUNT(*) AS cnt FROM cui_users ' + cuiWhere, cuiArgs);
    return { list: rows, total: count[0].cnt };
  },
  async cuiGetById(id) {
    const [rows] = await cuiPool.query('SELECT cui_id,cui_username,cui_avatar,cui_role,cui_created_at FROM cui_users WHERE cui_id = ?', [id]);
    return rows[0] || null;
  },
  async cuiLogin(username, password) {
    const [rows] = await cuiPool.query('SELECT * FROM cui_users WHERE cui_username=?', [username]);
    if (!rows.length) return null;
    const user = rows[0];
    const hashed = cuiHashPassword(password);
    // 兼容旧数据：明文密码匹配时自动升级为加密存储
    if (user.cui_password === password) {
      await cuiPool.query('UPDATE cui_users SET cui_password=? WHERE cui_id=?', [hashed, user.cui_id]);
      return user;
    }
    if (user.cui_password !== hashed) return null;
    return user;
  },
  async cuiRegister(username, password) {
    const [exist] = await cuiPool.query('SELECT cui_id FROM cui_users WHERE cui_username=?', [username]);
    if (exist.length > 0) return { code: 1, msg: '用户名已存在' };
    const [res] = await cuiPool.query('INSERT INTO cui_users (cui_username,cui_password) VALUES (?,?)', [username, cuiHashPassword(password)]);
    return { code: 0, id: res.insertId };
  },
  async cuiAdminCreate(data) {
    const [exist] = await cuiPool.query('SELECT cui_id FROM cui_users WHERE cui_username=?', [data.cui_username]);
    if (exist.length > 0) return { code: 1, msg: '用户名已存在' };
    const [res] = await cuiPool.query('INSERT INTO cui_users (cui_username,cui_password,cui_role) VALUES (?,?,?)', [data.cui_username, cuiHashPassword(data.cui_password), Number(data.cui_role) || 1]);
    return { code: 0, id: res.insertId };
  },
  async cuiAdminUpdate(id, data) {
    const [exist] = await cuiPool.query('SELECT cui_id FROM cui_users WHERE cui_username=? AND cui_id<>?', [data.cui_username, id]);
    if (exist.length > 0) return { code: 1, msg: '用户名已存在' };
    let cuiSql = 'UPDATE cui_users SET cui_username=?,cui_role=?';
    const cuiArgs = [data.cui_username, Number(data.cui_role) || 1];
    if (data.cui_password) {
      cuiSql += ',cui_password=?';
      cuiArgs.push(cuiHashPassword(data.cui_password));
    }
    cuiSql += ' WHERE cui_id=?';
    cuiArgs.push(id);
    await cuiPool.query(cuiSql, cuiArgs);
    return { code: 0 };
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
