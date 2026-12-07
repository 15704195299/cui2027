/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
把前端共享书库 cuiCatalog 同步到 MySQL，使后台管理与前台展示一致
*/
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
require('dotenv').config();

const cuiRoot = path.join(__dirname, '..', '..');
const cuiCatalogSrc = fs.readFileSync(path.join(cuiRoot, 'frontend', 'js', 'cui_catalog.js'), 'utf8');
eval(cuiCatalogSrc);

const cuiCategoryNames = ['言情', '纯爱', '原创', '百合', '同人', '经典'];
const cuiCategoryIcons = { '言情': '💞', '纯爱': '💙', '原创': '✍️', '同人': '🎨', '经典': '📚', '百合': '🌸', '都市': '🏙️', '青春': '🎓' };

function cuiParseWords(cuiText) {
  const cuiNum = parseFloat(String(cuiText || '0').replace(/[^0-9.]/g, '')) || 0;
  return Math.round(cuiNum * 10000);
}

function cuiEscape(cuiText) {
  return String(cuiText == null ? '' : cuiText).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
}



let cuiSql = '';
cuiSql += 'USE `' + (process.env.DB_NAME || 'cuiyiwen_db') + '`;\n';
cuiSql += 'SET FOREIGN_KEY_CHECKS = 0;\n';
cuiSql += 'DROP TABLE IF EXISTS cui_comments;\n';
cuiSql += 'DROP TABLE IF EXISTS cui_ratings;\n';
cuiSql += 'DROP TABLE IF EXISTS cui_bookshelf;\n';
cuiSql += 'DROP TABLE IF EXISTS cui_chapters;\n';
cuiSql += 'DROP TABLE IF EXISTS cui_novels;\n';
cuiSql += 'DROP TABLE IF EXISTS cui_categories;\n';
cuiSql += 'DROP TABLE IF EXISTS cui_users;\n';
cuiSql += 'SET FOREIGN_KEY_CHECKS = 1;\n\n';

cuiSql += 'CREATE TABLE cui_categories (\n  cui_id INT AUTO_INCREMENT PRIMARY KEY,\n  cui_name VARCHAR(50) NOT NULL,\n  cui_sort INT DEFAULT 0,\n  cui_icon VARCHAR(100),\n  cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n';

cuiSql += 'CREATE TABLE cui_novels (\n  cui_id INT AUTO_INCREMENT PRIMARY KEY,\n  cui_title VARCHAR(200) NOT NULL,\n  cui_author VARCHAR(100) NOT NULL,\n  cui_cover_url VARCHAR(500) DEFAULT \'\',\n  cui_category_id INT,\n  cui_intro TEXT,\n  cui_status TINYINT DEFAULT 1 COMMENT \'1连载 2完结\',\n  cui_word_count INT DEFAULT 0,\n  cui_rating_avg DECIMAL(3,2) DEFAULT 0,\n  cui_bookshelf_count INT DEFAULT 0,\n  cui_tags VARCHAR(500) DEFAULT \'\',\n  cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY (cui_category_id) REFERENCES cui_categories(cui_id)\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n';

cuiSql += 'CREATE TABLE cui_chapters (\n  cui_id INT AUTO_INCREMENT PRIMARY KEY,\n  cui_novel_id INT NOT NULL,\n  cui_chapter_no INT NOT NULL,\n  cui_title VARCHAR(200) NOT NULL,\n  cui_content MEDIUMTEXT,\n  cui_word_count INT DEFAULT 0,\n  cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY (cui_novel_id) REFERENCES cui_novels(cui_id) ON DELETE CASCADE\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n';

cuiSql += 'CREATE TABLE cui_users (\n  cui_id INT AUTO_INCREMENT PRIMARY KEY,\n  cui_username VARCHAR(100) NOT NULL UNIQUE,\n  cui_password VARCHAR(255) NOT NULL,\n  cui_avatar VARCHAR(500) DEFAULT \'\',\n  cui_role TINYINT DEFAULT 1 COMMENT \'1普通用户 2管理员\',\n  cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n';

cuiSql += 'CREATE TABLE cui_bookshelf (\n  cui_id INT AUTO_INCREMENT PRIMARY KEY,\n  cui_user_id INT NOT NULL,\n  cui_novel_id INT NOT NULL,\n  cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  UNIQUE KEY cui_user_novel (cui_user_id, cui_novel_id),\n  FOREIGN KEY (cui_user_id) REFERENCES cui_users(cui_id) ON DELETE CASCADE,\n  FOREIGN KEY (cui_novel_id) REFERENCES cui_novels(cui_id) ON DELETE CASCADE\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n';

cuiSql += 'CREATE TABLE cui_ratings (\n  cui_id INT AUTO_INCREMENT PRIMARY KEY,\n  cui_user_id INT NOT NULL,\n  cui_novel_id INT NOT NULL,\n  cui_score TINYINT NOT NULL COMMENT \'1-5\',\n  cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  UNIQUE KEY cui_user_novel (cui_user_id, cui_novel_id),\n  FOREIGN KEY (cui_user_id) REFERENCES cui_users(cui_id) ON DELETE CASCADE,\n  FOREIGN KEY (cui_novel_id) REFERENCES cui_novels(cui_id) ON DELETE CASCADE\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n';

cuiSql += 'CREATE TABLE cui_comments (\n  cui_id INT AUTO_INCREMENT PRIMARY KEY,\n  cui_user_id INT NOT NULL,\n  cui_novel_id INT NOT NULL,\n  cui_content TEXT,\n  cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,\n  FOREIGN KEY (cui_user_id) REFERENCES cui_users(cui_id) ON DELETE CASCADE,\n  FOREIGN KEY (cui_novel_id) REFERENCES cui_novels(cui_id) ON DELETE CASCADE\n) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;\n\n';

cuiSql += '-- 分类测试数据（与前台图书分类一致）\nINSERT INTO cui_categories (cui_id, cui_name, cui_sort, cui_icon) VALUES\n';
cuiSql += cuiCategoryNames.map(function (cuiName, cuiIdx) {
  return '(' + (cuiIdx + 1) + ", '" + cuiName + "', " + (cuiIdx + 1) + ", '" + cuiCategoryIcons[cuiName] + "')";
}).join(',\n') + ';\n\n';

cuiSql += '-- 小说测试数据（来自前台共享书库 cuiCatalog）\nINSERT INTO cui_novels (cui_id, cui_title, cui_author, cui_cover_url, cui_category_id, cui_intro, cui_status, cui_word_count, cui_rating_avg, cui_bookshelf_count, cui_tags) VALUES\n';
const cuiNovelValues = cuiCatalog.map(function (cuiBook, cuiIdx) {
  const cuiCatId = cuiCategoryNames.indexOf(cuiBook.cui_category) + 1;
  const cuiTotalWords = cuiParseWords(cuiBook.cui_words);
  const CuiShelfCount = 120 + (cuiIdx * 37) % 880;
  return '(' + (cuiIdx + 1) + ", '" + cuiEscape(cuiBook.cui_title) + "', '" + cuiEscape(cuiBook.cui_author) +
    "', '" + cuiEscape(cuiBook.cui_cover) + "', " + cuiCatId + ", '" + cuiEscape(cuiBook.cui_intro) +
    "', " + (cuiBook.cui_finished ? 2 : 1) + ', ' + cuiTotalWords + ', ' + Number(cuiBook.cui_rating).toFixed(2) +
    ', ' + CuiShelfCount + ", '" + cuiEscape((cuiBook.cui_tags || []).join(',')) + "')";
});
cuiSql += cuiNovelValues.join(',\n') + ';\n\n';

cuiSql += '-- 章节测试数据（每本书 3 章）\nINSERT INTO cui_chapters (cui_novel_id, cui_chapter_no, cui_title, cui_content, cui_word_count) VALUES\n';
const cuiChapterValues = [];
cuiCatalog.forEach(function (cuiBook, cuiIdx) {
  const cuiChapters = cuiBuildChapters(cuiBook);
  cuiChapters.forEach(function (cuiChapter) {
    cuiChapterValues.push('(' + (cuiIdx + 1) + ', ' + cuiChapter.cui_no + ", '" + cuiEscape(cuiChapter.cui_title) + "', '" + cuiEscape(cuiChapter.cui_content) + "', " + cuiChapter.cui_word_count + ')');
  });
});
cuiSql += cuiChapterValues.join(',\n') + ';\n\n';

cuiSql += "-- 用户测试数据\nINSERT INTO cui_users (cui_id, cui_username, cui_password, cui_role) VALUES\n(1, 'admin', 'admin123', 2),\n(2, 'reader01', 'reader123', 1),\n(3, 'reader02', 'reader123', 1),\n(4, 'reader03', 'reader123', 1),\n(5, 'reader04', 'reader123', 1),\n(6, 'reader05', 'reader123', 1),\n(7, 'reader06', 'reader123', 1),\n(8, 'reader07', 'reader123', 1),\n(9, 'reader08', 'reader123', 1),\n(10, 'reader09', 'reader123', 1);\n\n";

cuiSql += '-- 书架测试数据\nINSERT INTO cui_bookshelf (cui_user_id, cui_novel_id) VALUES\n';
const cuiShelfValues = [];
for (let cuiUserId = 2; cuiUserId <= 10; cuiUserId++) {
  for (let cuiK = 0; cuiK < 4; cuiK++) {
    const cuiNovelId = ((cuiUserId * 3 + cuiK * 7) % cuiCatalog.length) + 1;
    cuiShelfValues.push('(' + cuiUserId + ', ' + cuiNovelId + ')');
  }
}
cuiSql += cuiShelfValues.join(',\n') + ';\n\n';

cuiSql += '-- 评分测试数据\nINSERT INTO cui_ratings (cui_user_id, cui_novel_id, cui_score) VALUES\n';
const cuiRatingValues = [];
for (let cuiUserId = 2; cuiUserId <= 10; cuiUserId++) {
  for (let cuiK = 0; cuiK < 5; cuiK++) {
    const cuiNovelId = ((cuiUserId * 5 + cuiK * 3) % cuiCatalog.length) + 1;
    const cuiScore = 4 + (cuiUserId + cuiK) % 2;
    cuiRatingValues.push('(' + cuiUserId + ', ' + cuiNovelId + ', ' + cuiScore + ')');
  }
}
cuiSql += cuiRatingValues.join(',\n') + ';\n\n';

cuiSql += '-- 评论测试数据\nINSERT INTO cui_comments (cui_user_id, cui_novel_id, cui_content) VALUES\n';
const cuiCommentValues = [
  '这本真的很精彩，一口气读完了！',
  '人物刻画很细腻，越看越上头。',
  '剧情节奏很好，期待后续发展。',
  '读过之后久久不能平静，推荐给大家。',
  '文笔很好，已经加入书架慢慢看。',
  '每次看都有新的感受，值得反复读。',
  '很喜欢这个故事的设定，追更中！',
  '情节扣人心弦，作者功底扎实。',
  '读完收获很大，感谢分享。',
  '这个函数读出不一样的感动。',
  '周末窝在被窝里看完的，太治愈了。',
  '细节描写到位，能感受到作者的用心。'
];
cuiCommentValues.forEach(function (cuiContent, cuiIdx) {
  const cuiUserId = (cuiIdx % 9) + 2;
  const cuiNovelId = (cuiIdx * 3 + 1) % cuiCatalog.length + 1;
  cuiCommentValues[cuiIdx] = '(' + cuiUserId + ', ' + cuiNovelId + ", '" + cuiEscape(cuiContent) + "')";
});
cuiSql += cuiCommentValues.join(',\n') + ';\n';

fs.writeFileSync(path.join(__dirname, 'cui_sync_catalog.sql'), cuiSql, 'utf8');
console.log('SQL 已生成：backend/scripts/cui_sync_catalog.sql');

(async function () {
  const cuiPool = mysql.createPool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST || '127.0.0.1',
    database: process.env.DB_NAME || 'cuiyiwen_db',
    multipleStatements: true,
    charset: 'utf8mb4'
  });
  try {
    await cuiPool.query(cuiSql);
    console.log('同步完成：分类 ' + cuiCategoryNames.length + ' 条，小说 ' + cuiCatalog.length + ' 本，章节 ' + cuiChapterValues.length + ' 条');
  } catch (cuiErr) {
    console.error('同步失败：', cuiErr.message);
    process.exitCode = 1;
  } finally {
    await cuiPool.end();
  }
})();
