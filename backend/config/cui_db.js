/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-11-30 |大模型：Seed-Code
*/
const mysql = require('mysql2/promise');

const cuiPool = mysql.createPool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  charset: 'utf8mb4'
});

module.exports = cuiPool;
