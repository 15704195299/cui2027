/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
分类数据模型
*/
const cuiPool = require('../config/cui_db');

const cuiCategoryModel = {
  async cuiList() {
    const [rows] = await cuiPool.query('SELECT * FROM cui_categories ORDER BY cui_sort ASC, cui_id ASC');
    return rows;
  },
  async cuiGetById(id) {
    const [rows] = await cuiPool.query('SELECT * FROM cui_categories WHERE cui_id = ?', [id]);
    return rows[0] || null;
  },
  async cuiCreate(data) {
    const [res] = await cuiPool.query('INSERT INTO cui_categories (cui_name,cui_sort,cui_icon) VALUES (?,?,?)', [data.cui_name, data.cui_sort, data.cui_icon]);
    return res.insertId;
  },
  async cuiUpdate(id, data) {
    await cuiPool.query('UPDATE cui_categories SET cui_name=?,cui_sort=?,cui_icon=? WHERE cui_id=?', [data.cui_name, data.cui_sort, data.cui_icon, id]);
  },
  async cuiDelete(id) {
    await cuiPool.query('DELETE FROM cui_categories WHERE cui_id = ?', [id]);
  }
};
module.exports = cuiCategoryModel;
