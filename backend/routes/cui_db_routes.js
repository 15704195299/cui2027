/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-11-30 |大模型：Seed-Code
*/
const express = require('express');
const mysql = require('mysql2/promise');
const cuiRouter = express.Router();

cuiRouter.post('/test', async (cuiReq, cuiRes) => {
  const { username, password } = cuiReq.body;
  if (!username) {
    return cuiRes.json({ code: 1, msg: '用户名不能为空', data: null });
  }
  try {
    const cuiConn = await mysql.createConnection({
      user: username,
      password: password || '',
      host: process.env.DB_HOST || '127.0.0.1',
      port: 3306,
      charset: 'utf8mb4',
      connectTimeout: 5000
    });
    const [rows] = await cuiConn.execute('SELECT VERSION() AS cui_version');
    await cuiConn.end();
    cuiRes.json({
      code: 0,
      msg: '数据库连接成功',
      data: {
        username: username,
        host: process.env.DB_HOST || '127.0.0.1',
        mysqlVersion: rows[0].cui_version,
        connectedAt: new Date().toISOString()
      }
    });
  } catch (cuiErr) {
    console.error('数据库连接失败：', cuiErr.message);
    cuiRes.json({
      code: 1,
      msg: '数据库连接失败：' + cuiErr.message,
      data: null
    });
  }
});

module.exports = cuiRouter;
