/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
后端主入口
*/
const express = require('express');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const cuiApp = express();
const cuiPort = process.env.PORT || 9122;

cuiApp.use(cors());
cuiApp.use(express.json({ limit: '10mb' }));
cuiApp.use(express.urlencoded({ extended: true, limit: '10mb' }));
cuiApp.use(cookieParser());

cuiApp.use(express.static(path.join(__dirname, '..', 'frontend')));

cuiApp.get('/api/health', (req, res) => {
  res.json({ code: 0, msg: 'ok', data: { time: new Date().toISOString() } });
});

cuiApp.use('/api/categories', require('./routes/cui_category_routes'));
cuiApp.use('/api/novels', require('./routes/cui_novel_routes'));
cuiApp.use('/api/chapters', require('./routes/cui_chapter_routes'));
cuiApp.use('/api/users', require('./routes/cui_user_routes'));
cuiApp.use('/api/actions', require('./routes/cui_action_routes'));
cuiApp.use('/api/db', require('./routes/cui_db_routes'));
cuiApp.use('/api/admin', require('./routes/cui_admin_routes'));

cuiApp.listen(cuiPort, () => {
  console.log(`服务器已启动：http://localhost:${cuiPort}`);
});
