/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-03 |大模型：Seed-Code
数据库初始化脚本 - Node.js 版本
*/
require('dotenv').config();
const mysql = require('mysql2/promise');

async function cuiInit() {
  const cuiConn = await mysql.createConnection({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST || '127.0.0.1',
    multipleStatements: true
  });

  await cuiConn.query(`CREATE DATABASE IF NOT EXISTS cuiyiwen_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
  await cuiConn.query(`USE cuiyiwen_db;`);

  const cuiSchema = `
    DROP TABLE IF EXISTS cui_comments;
    DROP TABLE IF EXISTS cui_ratings;
    DROP TABLE IF EXISTS cui_bookshelf;
    DROP TABLE IF EXISTS cui_chapters;
    DROP TABLE IF EXISTS cui_novels;
    DROP TABLE IF EXISTS cui_categories;
    DROP TABLE IF EXISTS cui_users;

    CREATE TABLE cui_categories (
      cui_id INT AUTO_INCREMENT PRIMARY KEY,
      cui_name VARCHAR(50) NOT NULL,
      cui_sort INT DEFAULT 0,
      cui_icon VARCHAR(200) DEFAULT '',
      cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

    CREATE TABLE cui_novels (
      cui_id INT AUTO_INCREMENT PRIMARY KEY,
      cui_title VARCHAR(200) NOT NULL,
      cui_author VARCHAR(100) NOT NULL,
      cui_cover_url VARCHAR(500) DEFAULT '',
      cui_category_id INT,
      cui_intro TEXT,
      cui_status TINYINT DEFAULT 1,
      cui_word_count INT DEFAULT 0,
      cui_rating_avg DECIMAL(3,2) DEFAULT 0,
      cui_bookshelf_count INT DEFAULT 0,
      cui_tags VARCHAR(500) DEFAULT '',
      cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

    CREATE TABLE cui_chapters (
      cui_id INT AUTO_INCREMENT PRIMARY KEY,
      cui_novel_id INT NOT NULL,
      cui_chapter_no INT NOT NULL,
      cui_title VARCHAR(200) NOT NULL,
      cui_content MEDIUMTEXT,
      cui_word_count INT DEFAULT 0,
      cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

    CREATE TABLE cui_users (
      cui_id INT AUTO_INCREMENT PRIMARY KEY,
      cui_username VARCHAR(100) NOT NULL UNIQUE,
      cui_password VARCHAR(255) NOT NULL,
      cui_avatar VARCHAR(500) DEFAULT '',
      cui_role TINYINT DEFAULT 1,
      cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

    CREATE TABLE cui_bookshelf (
      cui_id INT AUTO_INCREMENT PRIMARY KEY,
      cui_user_id INT NOT NULL,
      cui_novel_id INT NOT NULL,
      cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY cui_user_novel (cui_user_id, cui_novel_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

    CREATE TABLE cui_ratings (
      cui_id INT AUTO_INCREMENT PRIMARY KEY,
      cui_user_id INT NOT NULL,
      cui_novel_id INT NOT NULL,
      cui_score TINYINT NOT NULL,
      cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY cui_user_novel (cui_user_id, cui_novel_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

    CREATE TABLE cui_comments (
      cui_id INT AUTO_INCREMENT PRIMARY KEY,
      cui_user_id INT NOT NULL,
      cui_novel_id INT NOT NULL,
      cui_content TEXT,
      cui_created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;

  await cuiConn.query(cuiSchema);
  console.log('表创建成功');

  const categories = [
    ['玄幻奇幻', 1, '🔥'], ['都市生活', 2, '🏙️'], ['科幻未来', 3, '🚀'],
    ['历史军事', 4, '⚔️'], ['武侠仙侠', 5, '🗡️'], ['现代言情', 6, '💞'],
    ['悬疑推理', 7, '🔍'], ['游戏竞技', 8, '🎮'], ['青春校园', 9, '🎓'],
    ['灵异鬼怪', 10, '👻']
  ];
  await cuiConn.query('INSERT INTO cui_categories (cui_name, cui_sort, cui_icon) VALUES ?', [categories]);
  console.log('分类数据插入成功');

  const novels = [
    ['斗破苍穹','天蚕土豆','',1,'这里是属于斗气的世界，没有花俏艳丽的魔法，有的仅仅是繁衍到巅峰的斗气！主角萧炎因药老成为了真正的强者。',2,0,0,0,'热血,升级,爽文,经典'],
    ['凡人修仙传','忘语','',5,'一个普通的山村穷小子，偶然之下进入江湖门派，依靠自身努力和合理算计，最终成为修仙界的一代天骄。',2,0,0,0,'修真,修仙,励志,成长'],
    ['全职高手','蝴蝶蓝','',8,'网游荣耀中被誉为教科书级别的顶尖高手叶修，因为种种原因遭到俱乐部的驱逐，离开职业圈的他寄身于一家网吧成了一个小小的网管。',2,0,0,0,'电竞,网游,职业,团队'],
    ['诡秘之主','爱潜水的乌贼','',7,'蒸汽与机械的浪潮中，谁能触及非凡？历史和黑暗的迷雾里，又是谁在耳语？我从诡秘中醒来，睁眼看见这个世界。',2,0,0,0,'克苏鲁,蒸汽,神秘,奇幻'],
    ['赘婿','愤怒的香蕉','',4,'一个商业巨贾穿越成了苏家的上门女婿，在古代的江南小镇上，他凭自己的商业头脑和超前知识，一步步走向人生巅峰。',2,0,0,0,'穿越,经商,古代,家庭'],
    ['流浪地球','刘慈欣','',3,'太阳即将毁灭，人类在地球表面建造出巨大的推进器，寻找新的家园。然而宇宙之路危机四伏，为了拯救地球，流浪地球时代的年轻人再次挺身而出。',2,0,0,0,'科幻,末日,人类,希望'],
    ['三体','刘慈欣','',3,'文化大革命如火如荼进行的同时，军方探寻外星文明的绝秘计划红岸工程取得了突破性进展。但在按下发射键的那一刻，历经劫难的叶文洁没有意识到，她彻底改变了人类的命运。',2,0,0,0,'科幻,硬科幻,宇宙,文明'],
    ['神墓','辰东','',1,'一个死去万载岁月的平凡青年从远古神墓中复活而出，他究竟是谁？为什么会复活？远古时代到底发生了什么？这一切将由他来揭开。',2,0,0,0,'复活,远古,谜团,热血'],
    ['庆余年','猫腻','',4,'积劳成疾的老中医重生在一个婴儿身上，成了庆国的尚书大人的私生子。他从小在澹州小城中长大，却因为身世之谜一步步卷入朝堂纷争。',2,0,0,0,'穿越,权谋,朝堂,历史'],
    ['仙逆','耳根','',5,'顺为凡，逆为仙，仙逆之路，逆天而行。少年王林因意外走上修仙之路，在尔虞我诈的修仙界中，他以坚定的意志和过人的智慧，一步步成为仙界强者。',2,0,0,0,'修真,逆天,成长,仙侠'],
    ['完美世界','辰东','',1,'一粒尘可填海，一根草斩尽日月星辰，弹指间天翻地覆。少年石昊从大荒中走出，开启了他的逆天之旅。',2,0,0,0,'热血,成长,神话,经典'],
    ['他从火光中走来','耳东兔子','',6,'十六岁的林鹿，遇见了二十岁的陆沉。一个是在火场中冲锋陷阵的消防队长，一个是娱乐圈冉冉升起的新星。他们的爱情，从火光中走来。',2,0,0,0,'言情,现代,消防,娱乐圈'],
    ['左耳','饶雪漫','',9,'十七岁的女孩李珥，左耳听力不好，却遇见了一群让她成长的人。这是一个关于青春、梦想、爱情和友情的故事。',2,0,0,0,'青春,校园,成长,友情'],
    ['盗墓笔记','南派三叔','',7,'五十年前，一群长沙土夫子挖到了一部战国帛书，残篇中记载了一个怪异的古墓布局。五十年后，其中一位土夫子的孙子带着探寻真相的念头，进入了这个古墓。',2,0,0,0,'盗墓,探险,悬疑,经典'],
    ['心理罪','雷米','',7,'一个喜欢把牛奶和人血搅拌在一起喝下去的杀手，他是有特殊的疾病还是传说中千年不死的吸血鬼？犯罪心理学天才方木，用他敏锐的洞察力揭开一个又一个谜题。',2,0,0,0,'犯罪,心理,推理,悬疑'],
    ['都市之最强狂兵','大水蛇','',2,'五年前他被人陷害入狱，五年后他载誉而归，铁血归来，他要用自己的方式守护他爱的人，让那些曾经伤害过他的人付出代价。',1,0,0,0,'都市,复仇,爽文,兵王']
  ];
  await cuiConn.query('INSERT INTO cui_novels (cui_title,cui_author,cui_cover_url,cui_category_id,cui_intro,cui_status,cui_word_count,cui_rating_avg,cui_bookshelf_count,cui_tags) VALUES ?', [novels]);
  console.log('小说数据插入成功');

  const chapters = [
    [1,1,'陨落的天才','这里是属于斗气的世界，没有花俏艳丽的魔法，有的，仅仅是繁衍到巅峰的斗气！萧家，加玛帝国东北部的乌坦城三大家族之一。今日的萧家，气氛颇为凝重...\n\n萧炎，萧家历史上空前绝后的斗气修炼天才。4岁就开始修炼斗之气，10岁拥有了九段斗之气，11岁突破十段斗之气，一跃成为家族百年之内最年轻的斗者！然而，从12岁那年开始，他的修为却是突然停滞下来，三年时间，依然没有丝毫进步。\n\n所有人都说是他体内的那股神秘力量在作怪，但真相如何，无人知晓...',2800],
    [1,2,'斗气大陆','在这片名为斗气大陆的世界中，斗气是一种奇异的能量，它能够让人类变强，能够让人类掌握一些奇异的能力。在这里，没有花俏艳丽的魔法，有的，仅仅是繁衍到巅峰的斗气！\n\n斗气大陆上的修炼体系，由低到高分为：斗之气、斗者、斗师、大斗师、斗灵、斗王、斗皇、斗宗、斗尊、斗圣、斗帝。',1500],
    [1,3,'药老','山洞之中，萧炎小心地观察着四周，在他面前，是一个悬浮在空中的药鼎，药鼎之中，有着一团淡蓝色的火焰在跳动着...\n\n"你...你是谁？"萧炎壮着胆子问道。\n\n"老夫药尘，曾经是斗气大陆上赫赫有名的炼药师。"一道苍老的声音从药鼎中传出，"小子，你体内的那股力量，就是老夫给你的。"',2200],
    [2,1,'山村少年','青山县位于越国西南山区，其境内多山多水，景色清幽。在县城南面十余里外，有一个小小的山村，名为青牛村。\n\n村中住户仅有百余家，大多以打猎、采药和种地为生。在这里，有一个叫韩立的少年，他自幼父母双亡，由村中的一位远房亲戚抚养长大。',2600],
    [2,2,'江湖门派','距青牛村西南五十里外，有一座名为七玄门的小山门。山门虽然不大，但在方圆数百里之内，也算是有些名气。\n\n七玄门每隔三年便会到附近的山村中选拔弟子，今年正好是选拔之年。',1800],
    [3,1,'被驱逐的高手','苏沐橙在走廊尽头停了下来，手中还拿着刚刚打印出来的合同。她知道，从这一刻起，叶修就不再是嘉世俱乐部的一员了。\n\n"叶秋..."叶修苦笑了一下，"这个名字，是时候还给俱乐部了。"',2100],
    [3,2,'网管叶修','兴欣网吧，一个隐藏在闹市区巷子里的小网吧。叶修坐在柜台前，对着网吧老板陈果说道："老板，我来应聘网管。"',2400],
    [4,1,'降临','蒸汽与机械的浪潮中，谁能触及非凡？历史和黑暗的迷雾里，又是谁在耳语？我从诡秘中醒来，睁眼看见这个世界。',1800],
    [5,1,'苏家赘婿','江宁城，位于江南水乡的一座繁华城池。苏家是江宁城四大家族之一，主营丝绸生意。为了保住苏家的地位，苏老太公决定招赘婿入赘。',2500],
    [6,1,'刹车时代','发动机的轰鸣声越来越近了。地球表面的温度在急剧下降，西伯利亚的暴风雪已经持续了三个月，海平面下降了五十米。',2000],
    [7,1,'科学边界','汪淼没有想到，自己会在这样一个场合遇到叶文洁。那是在北京西郊的一个偏僻的农家乐里，十几个来自不同领域的科学家围坐在一起。',2200],
    [8,1,'神墓觉醒','萧晨从昏迷中苏醒过来，浑身上下一阵剧痛，意识模糊间，他看到自己正躺在一片残破的古墓之中。',1600],
    [9,1,'私生子范闲','澹州，庆国的一个海滨小城。范闲，尚书大人范建的私生子，从小在澹州的奶奶家长大。',2300],
    [10,1,'顺为凡 逆为仙','仙逆之路，逆天而行。顺为凡，逆为仙，只在一念间。赵国，一个边陲小国，修仙门派云集。',1900],
    [11,1,'大荒少年','大荒之中，有石村。石村不大，只有百余户人家，依山傍水，民风淳朴。石昊，石村的一个孤儿，父母早亡，由爷爷抚养长大。',1700],
    [12,1,'火光中的相遇','十六岁的林鹿，第一次遇见陆沉，是在一场火灾的现场。那是一个盛夏的夜晚，城市的一角突然火光冲天。',2000],
    [13,1,'左耳','我叫李珥，左耳有些听不清楚。医生说那是先天性的，没什么大碍。十七岁那年，我考进了天中。',1500],
    [14,1,'战国帛书','五十年前，长沙土夫子挖到了一部战国帛书。帛书记载了一个怪异的古墓布局，还有一个让人不寒而栗的名字：铁面生。',2100],
    [15,1,'牛奶与血','一个喜欢把牛奶和人血搅拌在一起喝下去的杀手，已经连续作案三起。现场没有留下任何有价值的线索，除了一杯混合了牛奶和血的杯子。',1800],
    [16,1,'出狱','五年。整整五年。陈阳走出监狱大门的时候，阳光有些刺眼。他回头看了一眼那扇沉重的铁门，然后转身，走进了都市的喧嚣之中。',1900]
  ];
  await cuiConn.query('INSERT INTO cui_chapters (cui_novel_id,cui_chapter_no,cui_title,cui_content,cui_word_count) VALUES ?', [chapters]);
  console.log('章节数据插入成功');

  const users = [
    ['admin','admin123',2],
    ['reader01','reader123',1],['reader02','reader123',1],['reader03','reader123',1],
    ['reader04','reader123',1],['reader05','reader123',1],['reader06','reader123',1],
    ['reader07','reader123',1],['reader08','reader123',1],['reader09','reader123',1]
  ];
  await cuiConn.query('INSERT INTO cui_users (cui_username,cui_password,cui_role) VALUES ?', [users]);
  console.log('用户数据插入成功');

  const bookshelf = [
    [2,1],[2,3],[2,4],[2,7],[3,2],[3,5],[3,9],[4,1],[4,6],[4,7],[4,8],
    [5,3],[5,14],[5,15],[6,4],[6,10],[6,11],[7,12],[7,13],[7,16],
    [8,2],[8,5],[8,9],[8,14],[9,6],[9,7],[9,15],[10,1],[10,4],[10,10]
  ];
  await cuiConn.query('INSERT INTO cui_bookshelf (cui_user_id,cui_novel_id) VALUES ?', [bookshelf]);
  console.log('书架数据插入成功');

  const ratings = [
    [2,1,5],[2,3,5],[2,4,5],[2,7,5],[3,2,5],[3,5,4],[3,9,5],
    [4,1,5],[4,6,5],[4,7,5],[5,3,4],[5,14,5],[5,15,4],
    [6,4,5],[6,10,5],[6,11,4],[7,12,4],[7,13,4],[7,16,4],
    [8,2,5],[8,5,4],[8,14,5],[9,6,5],[9,7,5],[10,1,5],[10,4,5],[10,10,5]
  ];
  await cuiConn.query('INSERT INTO cui_ratings (cui_user_id,cui_novel_id,cui_score) VALUES ?', [ratings]);
  console.log('评分数据插入成功');

  const comments = [
    [2,1,'萧炎的成长之路太燃了！从废物到斗帝，经典中的经典！'],
    [3,2,'韩立的谨慎性格太真实了，凡人修仙传是修真界的扛鼎之作。'],
    [4,7,'三体不愧是中国科幻的天花板，看完之后久久不能平静。'],
    [5,14,'盗墓笔记陪着我度过了整个大学时光，铁三角的友情让人感动。'],
    [6,4,'诡秘之主的世界观太宏大了，乌贼的脑洞令人佩服！'],
    [7,12,'他从火光中走来，这书名就戳中了我的心巴~'],
    [8,9,'庆余年的朝堂戏太精彩了，范闲的穿越设定很有意思。'],
    [9,6,'流浪地球的想象力令人震撼，太阳氦闪的设定太绝了。'],
    [10,10,'仙逆中王林那句"顺为凡逆为仙"至今让我热血沸腾！'],
    [2,3,'全职高手，叶修的故事，每个读者都有自己的荣耀！'],
    [3,5,'赘婿里宁毅的经商头脑让我学到了很多。'],
    [4,15,'心理罪看得我后背发凉，但就是停不下来！']
  ];
  await cuiConn.query('INSERT INTO cui_comments (cui_user_id,cui_novel_id,cui_content) VALUES ?', [comments]);
  console.log('评论数据插入成功');

  await cuiConn.query('UPDATE cui_novels n SET cui_rating_avg = (SELECT ROUND(AVG(r.cui_score),2) FROM cui_ratings r WHERE r.cui_novel_id = n.cui_id)');
  await cuiConn.query('UPDATE cui_novels n SET cui_bookshelf_count = (SELECT COUNT(*) FROM cui_bookshelf b WHERE b.cui_novel_id = n.cui_id)');
  await cuiConn.query('UPDATE cui_novels n SET cui_word_count = (SELECT SUM(c.cui_word_count) FROM cui_chapters c WHERE c.cui_novel_id = n.cui_id)');
  console.log('统计数据更新成功');

  await cuiConn.end();
  console.log('数据库初始化完成！');
}

cuiInit().catch(err => { console.error('初始化失败:', err); process.exit(1); });
