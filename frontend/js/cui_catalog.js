/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
首页书籍共享数据 - 供首页、列表、详情、阅读页使用
*/
var cuiCatalog = [
  { cui_key: 'hu_yue_jiu_hua_yuan', cui_title: '狐月旧花园', cui_author: '冷山疏木', cui_cover: 'images/cui_week_1.jpg', cui_category: '言情', cui_group: 'weekly', cui_tags: ['言情', '成长'], cui_words: '42.6万字', cui_rating: 4.8, cui_intro: '月色之下，旧花园藏着一段被时间封存的秘密。她循着一封未寄出的信归来，与少年时的自己重逢。', cui_finished: false, cui_free: false, cui_booklist: true },
  { cui_key: 'xian_ren_guan_wo', cui_title: '仙人观我', cui_author: '蔓越鸥', cui_cover: 'images/cui_week_2.jpg', cui_category: '同人', cui_group: 'weekly', cui_tags: ['仙侠', '师徒'], cui_words: '38.1万字', cui_rating: 4.7, cui_intro: '修真界第一剑修意外跌落凡尘，被一个小徒弟捡回家。从此，高高在上的仙人开始学习如何做一个普通人。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'bu_ting_hua', cui_title: '不听话', cui_author: '边棠', cui_cover: 'images/cui_week_3.jpg', cui_category: '言情', cui_group: 'weekly', cui_tags: ['言情', '校园'], cui_words: '31.5万字', cui_rating: 4.6, cui_intro: '她一直以为自己只是不听话的孩子，直到遇见那个愿意陪她对抗全世界的人。', cui_finished: false, cui_free: false, cui_booklist: false },
  { cui_key: 'hu_die_ying_xiang', cui_title: '蝴蝶效应', cui_author: '试喻诗', cui_cover: 'images/cui_week_4.jpg', cui_category: '同人', cui_group: 'weekly', cui_tags: ['悬疑', '轮回'], cui_words: '27.8万字', cui_rating: 4.9, cui_intro: '一次偶然的改写，让原本平行的人生交错。每一次选择，都在掀起无法预料的涟漪。', cui_finished: false, cui_free: false, cui_booklist: true },
  { cui_key: 'fei_chang_guan_xi', cui_title: '非常关系', cui_author: '腊八', cui_cover: 'images/cui_week_5.jpg', cui_category: '言情', cui_group: 'weekly', cui_tags: ['言情', '都市'], cui_words: '35.2万字', cui_rating: 4.5, cui_intro: '他们对外声称只是朋友，却在无数个深夜里默契地守护彼此。', cui_finished: false, cui_free: false, cui_booklist: false },
  { cui_key: 'ni_gan_li_hun', cui_title: '你敢离婚你完了', cui_author: '大麻驴', cui_cover: 'images/cui_week_6.jpg', cui_category: '言情', cui_group: 'weekly', cui_tags: ['言情', '婚恋'], cui_words: '48.3万字', cui_rating: 4.7, cui_intro: '一纸离婚协议让两人重新审视婚姻，也让他们发现彼此从未真正离开。', cui_finished: true, cui_free: false, cui_booklist: false },
  { cui_key: 'qing_jie_xian_zhu', cui_title: '情节显著轻微', cui_author: '甜抹茶', cui_cover: 'images/cui_week_7.jpg', cui_category: '纯爱', cui_group: 'weekly', cui_tags: ['纯爱', '破镜重圆'], cui_words: '22.4万字', cui_rating: 4.6, cui_intro: '一场误会让他们渐行渐远，而真相浮出水面时，两人才明白所谓轻微情节早已刻骨铭心。', cui_finished: false, cui_free: true, cui_booklist: false },
  { cui_key: 'dong_xin_bei_lun', cui_title: '动心悖论', cui_author: '小包菜菜', cui_cover: 'images/cui_week_8.jpg', cui_category: '纯爱', cui_group: 'weekly', cui_tags: ['纯爱', '甜宠'], cui_words: '29.7万字', cui_rating: 4.8, cui_intro: '理性告诉他不该动心，可每一次相遇都让他推翻自己的结论。', cui_finished: false, cui_free: true, cui_booklist: false },
  { cui_key: 'yu_ci', cui_title: '鱼刺', cui_author: '都市累人', cui_cover: 'images/cui_sell_1.jpg', cui_category: '原创', cui_group: 'selling', cui_tags: ['都市', '先婚后爱'], cui_words: '17.78万字', cui_rating: 4.8, cui_intro: '我是他的妻子，却不是他的眼里人。婚姻像一根鱼刺，卡在喉咙多年，直到那个雨夜彻底失衡。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'mao_mao_shi_zun', cui_title: '猫猫师尊又在撒娇', cui_author: '苍碧', cui_cover: 'images/cui_sell_2.jpg', cui_category: '原创', cui_group: 'selling', cui_tags: ['玄幻', '甜宠'], cui_words: '28.20万字', cui_rating: 4.9, cui_intro: '魔尊大人馋猫师尊嘴嘟嘟用的第N天，而天下人还在猜测他们何时决裂。', cui_finished: false, cui_free: false, cui_booklist: true },
  { cui_key: 'qiang_shang_de_zheng_zi', cui_title: '墙上的正字', cui_author: '风千景', cui_cover: 'images/cui_sell_3.jpg', cui_category: '原创', cui_group: 'selling', cui_tags: ['都市', '酸涩'], cui_words: '18.00万字', cui_rating: 4.6, cui_intro: '等了十几年的弟弟把我忘了，墙上的正字却还记录着他曾经回家的日子。', cui_finished: false, cui_free: false, cui_booklist: false },
  { cui_key: 'meng_ni_de_hu_die', cui_title: '梦你的蝴蝶', cui_author: '卿可露露', cui_cover: 'images/cui_rise_1.jpg', cui_category: '纯爱', cui_group: 'rising', cui_tags: ['都市', '竹马竹马'], cui_words: '18.34万字', cui_rating: 4.7, cui_intro: '被我哥支配的一生，从那场暴雨里的收留开始，彻底偏离了原本的轨迹。', cui_finished: false, cui_free: false, cui_booklist: true },
  { cui_key: 'lan_peng_zi', cui_title: '蓝鹏子有话想说', cui_author: '芥菜糊糊', cui_cover: 'images/cui_rise_2.jpg', cui_category: '纯爱', cui_group: 'rising', cui_tags: ['都市', '欢喜冤家'], cui_words: '13.39万字', cui_rating: 4.6, cui_intro: '和讨厌的大家户困在了一篇奇怪的画里，斗嘴成了活下去的唯一办法。', cui_finished: false, cui_free: false, cui_booklist: false },
  { cui_key: 'wu_mai_guan_yin', cui_title: '雾霾观音', cui_author: '袖袖', cui_cover: 'images/cui_rise_3.jpg', cui_category: '原创', cui_group: 'rising', cui_tags: ['架空', '港风'], cui_words: '13.61万字', cui_rating: 4.8, cui_intro: '和暗恋对象的氢素匹配度只有31.67%，可命运偏偏把他们安排在同一个屋檐下。', cui_finished: false, cui_free: false, cui_booklist: false },
  { cui_key: 'mai_di_xin', cui_title: '麦迪心', cui_author: '薄荷花汽水', cui_cover: 'images/cui_short_1.jpg', cui_category: '言情', cui_group: 'short', cui_tags: ['都市', '治愈'], cui_words: '3.91万字', cui_rating: 4.7, cui_intro: '我爱你，我愿意把我的心脏都交给你，但请你别再假装听不见。', cui_finished: true, cui_free: true, cui_booklist: false },
  { cui_key: 'shi_xiong_wei_a_huo', cui_title: '师兄为阿火辣辣', cui_author: '煮鱼饭', cui_cover: 'images/cui_short_2.jpg', cui_category: '纯爱', cui_group: 'short', cui_tags: ['玄幻', '师兄'], cui_words: '3.03万字', cui_rating: 4.6, cui_intro: '师兄中蛊后一直啊，害得全宗门都以为他终于学会了撒娇。', cui_finished: true, cui_free: true, cui_booklist: false },
  { cui_key: 'gou_wu_kuang_huan_jie', cui_title: '购物狂欢节', cui_author: 'skadlli', cui_cover: 'images/cui_short_3.jpg', cui_category: '原创', cui_group: 'short', cui_tags: ['奇幻', '爆笑'], cui_words: '3.59万字', cui_rating: 4.5, cui_intro: '我那购物券兑换来的外星男友，今天也在认真研究人类为什么要囤货。', cui_finished: true, cui_free: true, cui_booklist: false },
  { cui_key: 'nuo_wei_hai', cui_title: '挪威海', cui_author: '装冷', cui_cover: 'images/cui_new_1.jpg', cui_category: '纯爱', cui_group: 'new', cui_tags: ['青春', '强强'], cui_words: '21.52万字', cui_rating: 4.7, cui_intro: '我有没有告诉过你不许偷东西？偷了我的心，还想假装无事发生。', cui_finished: false, cui_free: false, cui_booklist: true },
  { cui_key: 'yin_yuan', cui_title: '阴缘', cui_author: '夜夜导师', cui_cover: 'images/cui_new_2.jpg', cui_category: '原创', cui_group: 'new', cui_tags: ['现代', '爽斗'], cui_words: '16.27万字', cui_rating: 4.6, cui_intro: '点击即看：漂亮绿茶杂罗冷拽男神，如何在双向试探中步步沦陷。', cui_finished: false, cui_free: false, cui_booklist: false },
  { cui_key: 'ren_sheng_tong_ye', cui_title: '人生同野', cui_author: '真之贞', cui_cover: 'images/cui_new_3.jpg', cui_category: '原创', cui_group: 'new', cui_tags: ['架空', '甜宠'], cui_words: '16.37万字', cui_rating: 4.8, cui_intro: '冷酷洗内裤，蔚王变金主。落魄少年与权贵之间的故事，从一场误会开始。', cui_finished: false, cui_free: false, cui_booklist: false },
  { cui_key: 'nan_yan_de_ai', cui_title: '你是我难言的爱', cui_author: '大爹X逆子', cui_cover: 'images/cui_notice.png', cui_category: '言情', cui_group: 'notice', cui_tags: ['言情', '都市'], cui_words: '26.4万字', cui_rating: 4.7, cui_intro: '有些爱说不出口，却藏在每个欲言又止的瞬间里。', cui_finished: false, cui_free: false, cui_booklist: true },
  { cui_key: 'yue_liang_yu_liu_bian_shi', cui_title: '月亮与六便士', cui_author: '毛姆', cui_cover: 'images/cui_classic_moon_sixpence.jpg', cui_category: '经典', cui_group: 'weekly', cui_tags: ['外国文学', '理想'], cui_words: '21.8万字', cui_rating: 4.9, cui_intro: '满地都是六便士，他却抬头看见了月亮。一个关于理想与自由的生命答卷。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'zhao_hua_xi_shi', cui_title: '朝花夕拾', cui_author: '鲁迅', cui_cover: 'images/cui_classic_zhao_hua.jpg', cui_category: '经典', cui_group: 'short', cui_tags: ['散文', '回忆'], cui_words: '12.6万字', cui_rating: 4.8, cui_intro: '在记忆的深处寻找生命的光亮，重温先生笔下的童年与旧时光。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'sha_si_zhi_zhi_geng_niao', cui_title: '杀死一只知更鸟', cui_author: '哈珀·李', cui_cover: 'images/cui_classic_mockingbird.jpg', cui_category: '经典', cui_group: 'weekly', cui_tags: ['外国文学', '成长'], cui_words: '28.4万字', cui_rating: 4.9, cui_intro: '勇敢是当你还未开始就知道自己会输，可你仍然要去做，并且无论如何都坚持到底。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'bian_cheng', cui_title: '边城', cui_author: '沈从文', cui_cover: 'images/cui_classic_bian_cheng.jpg', cui_category: '经典', cui_group: 'short', cui_tags: ['乡土', '纯爱'], cui_words: '10.8万字', cui_rating: 4.8, cui_intro: '边城里的人们淳朴善良，翠翠的爱情像溪水一样清澈而含蓄。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'zhui_feng_zheng_de_ren', cui_title: '追风筝的人', cui_author: '卡勒德·胡赛尼', cui_cover: 'images/cui_classic_kite_runner.jpg', cui_category: '经典', cui_group: 'weekly', cui_tags: ['外国文学', '友情'], cui_words: '25.6万字', cui_rating: 4.9, cui_intro: '为你，千千万万遍。一段关于背叛与救赎的阿富汗往事。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'huo_zhe', cui_title: '活着', cui_author: '余华', cui_cover: 'images/cui_classic_to_live.jpg', cui_category: '经典', cui_group: 'weekly', cui_tags: ['当代文学', '命运'], cui_words: '18.2万字', cui_rating: 4.9, cui_intro: '人是为活着本身而活着的，不是为活着之外的任何事物而活着。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'hai_di_liang_wan_li', cui_title: '海底两万里', cui_author: '儒勒·凡尔纳', cui_cover: 'images/cui_classic_20000_leagues.jpg', cui_category: '经典', cui_group: 'new', cui_tags: ['科幻', '冒险'], cui_words: '35.2万字', cui_rating: 4.7, cui_intro: '跟随尼摩船长潜入深海，在神秘的鹦鹉螺号上展开一场奇幻旅程。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'chang_an_de_li_zhi', cui_title: '长安的荔枝', cui_author: '马伯庸', cui_cover: 'images/cui_classic_litchi_road.jpg', cui_category: '经典', cui_group: 'selling', cui_tags: ['历史', '职场'], cui_words: '16.4万字', cui_rating: 4.8, cui_intro: '一骑红尘妃子笑，无人知是荔枝来。小官吏的极限运输任务。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'jie_you_za_huo_dian', cui_title: '解忧杂货店', cui_author: '东野圭吾', cui_cover: 'images/cui_classic_convenience_store.jpg', cui_category: '经典', cui_group: 'selling', cui_tags: ['治愈', '悬疑'], cui_words: '24.8万字', cui_rating: 4.8, cui_intro: '一间能收到过去与未来信件的杂货店，治愈了迷路的人们。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'ao_man_yu_pian_jian', cui_title: '傲慢与偏见', cui_author: '简·奥斯丁', cui_cover: 'images/cui_classic_pride_prejudice.jpg', cui_category: '经典', cui_group: 'rising', cui_tags: ['外国文学', '言情'], cui_words: '30.6万字', cui_rating: 4.8, cui_intro: '关于傲慢与偏见、理智与情感的永恒爱情故事。', cui_finished: true, cui_free: false, cui_booklist: false },
  { cui_key: 'xiao_wang_zi', cui_title: '小王子', cui_author: '圣·埃克苏佩里', cui_cover: 'images/cui_classic_little_prince.jpg', cui_category: '经典', cui_group: 'short', cui_tags: ['童话', '治愈'], cui_words: '8.6万字', cui_rating: 4.9, cui_intro: '真正重要的东西，用眼睛是看不见的。献给所有长不大的大人。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'bai_nian_gu_du', cui_title: '百年孤独', cui_author: '加西亚·马尔克斯', cui_cover: 'images/cui_classic_solitude.jpg', cui_category: '经典', cui_group: 'weekly', cui_tags: ['魔幻现实', '家族'], cui_words: '36.8万字', cui_rating: 4.9, cui_intro: '生命中所有的灿烂，终将用寂寞来偿还。布恩迪亚家族的百年传奇。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'nuo_wei_de_sen_lin', cui_title: '挪威的森林', cui_author: '村上春树', cui_cover: 'images/cui_classic_norwegian_wood.jpg', cui_category: '经典', cui_group: 'rising', cui_tags: ['青春', '治愈'], cui_words: '28.2万字', cui_rating: 4.7, cui_intro: '每个人都有属于自己的一片森林，迷失的人迷失了，相逢的人会再相逢。', cui_finished: true, cui_free: false, cui_booklist: false },
  { cui_key: 'hong_lou_meng', cui_title: '红楼梦', cui_author: '曹雪芹', cui_cover: 'images/cui_classic_red_mansion.jpg', cui_category: '经典', cui_group: 'selling', cui_tags: ['古典文学', '家族'], cui_words: '96.4万字', cui_rating: 4.9, cui_intro: '中国古典文学巅峰之作，写尽大观园里的繁华与幻灭。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'ba_li_sheng_mu_yuan', cui_title: '巴黎圣母院', cui_author: '维克多·雨果', cui_cover: 'images/cui_classic_notre_dame.jpg', cui_category: '经典', cui_group: 'rising', cui_tags: ['外国文学', '命运'], cui_words: '42.1万字', cui_rating: 4.8, cui_intro: '美与丑、善与恶交织的巴黎传奇，命运在钟声里回响。', cui_finished: true, cui_free: false, cui_booklist: false },
  { cui_key: 'di_qi_tian', cui_title: '第七天', cui_author: '余华', cui_cover: 'images/cui_classic_seventh_day.jpg', cui_category: '经典', cui_group: 'new', cui_tags: ['当代文学', '现实'], cui_words: '21.7万字', cui_rating: 4.7, cui_intro: '在死亡的七天里回望人间，冷峻而温柔地凝视现实。', cui_finished: true, cui_free: false, cui_booklist: false },
  { cui_key: 'lu_bin_xun_piao_liu_ji', cui_title: '鲁滨逊漂流记', cui_author: '丹尼尔·笛福', cui_cover: 'images/cui_classic_robinson.jpg', cui_category: '经典', cui_group: 'new', cui_tags: ['冒险', '生存'], cui_words: '26.9万字', cui_rating: 4.7, cui_intro: '一个人、一座荒岛、二十八年，关于勇气与生存的不朽故事。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'jian_ai', cui_title: '简·爱', cui_author: '夏洛蒂·勃朗特', cui_cover: 'images/cui_classic_jane_eyre.jpg', cui_category: '经典', cui_group: 'rising', cui_tags: ['外国文学', '成长'], cui_words: '34.5万字', cui_rating: 4.8, cui_intro: '我不是鸟，也没有网能束缚我。一个女性追求独立与尊严的故事。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'cong_ni_de_quan_shi_jie_lu_guo', cui_title: '从你的全世界路过', cui_author: '张嘉佳', cui_cover: 'images/cui_classic_world_pass_by.jpg', cui_category: '经典', cui_group: 'new', cui_tags: ['言情', '都市'], cui_words: '32.5万字', cui_rating: 4.6, cui_intro: '我希望有个如你一般的人，如山间清爽的风，如古城温暖的光。', cui_finished: true, cui_free: false, cui_booklist: false },
  { cui_key: 'huo_luan_shi_qi_de_ai_qing', cui_title: '霍乱时期的爱情', cui_author: '加西亚·马尔克斯', cui_cover: 'images/cui_classic_love_plague.jpg', cui_category: '经典', cui_group: 'selling', cui_tags: ['外国文学', '言情'], cui_words: '39.8万字', cui_rating: 4.8, cui_intro: '跨越半个世纪的等候，写尽爱情的各种模样。', cui_finished: true, cui_free: false, cui_booklist: false },
  { cui_key: 'wo_de_a_le_tai', cui_title: '我的阿勒泰', cui_author: '李娟', cui_cover: 'images/cui_classic_altay.jpg', cui_category: '经典', cui_group: 'selling', cui_tags: ['散文', '治愈'], cui_words: '18.6万字', cui_rating: 4.8, cui_intro: '再颠簸的生活，也要闪亮地过。草原上的自由与温柔。', cui_finished: true, cui_free: false, cui_booklist: true },
  { cui_key: 'lv_shan_qiang_de_an_ni', cui_title: '绿山墙的安妮', cui_author: '露西·蒙哥马利', cui_cover: 'images/cui_classic_anne_green_gables.jpg', cui_category: '经典', cui_group: 'short', cui_tags: ['成长', '治愈'], cui_words: '29.4万字', cui_rating: 4.7, cui_intro: '红头发安妮的想象力，把平凡日子过成了闪闪发光的冒险。', cui_finished: true, cui_free: false, cui_booklist: true }
];

function cuiFindBook(cuiKey) {
  for (var i = 0; i < cuiCatalog.length; i++) {
    if (cuiCatalog[i].cui_key === cuiKey) return cuiCatalog[i];
  }
  return null;
}

function cuiChineseNumber(cuiNum) {
  var cuiDigits = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
  if (cuiNum < 10) return cuiDigits[cuiNum];
  if (cuiNum < 20) return '十' + (cuiNum % 10 ? cuiDigits[cuiNum % 10] : '');
  return cuiDigits[Math.floor(cuiNum / 10)] + '十' + (cuiNum % 10 ? cuiDigits[cuiNum % 10] : '');
}

function cuiBuildChapters(cuiBook) {
  if (!cuiBook) return [];
  var cuiSeed = 0;
  var cuiKey = String(cuiBook.cui_key || '');
  for (var s = 0; s < cuiKey.length; s++) cuiSeed += cuiKey.charCodeAt(s) * (s + 3);
  var cuiIndex = cuiCatalog.indexOf(cuiBook);
  if (cuiIndex < 0) cuiIndex = 0;
  var cuiCount = 8 + cuiIndex;
  var cuiTitles = ['初见', '心事', '抉择', '重逢', '旧梦', '微光', '归途', '雨后', '风起', '暗涌', '回声', '约定', '久别', '晴天', '真相', '告别', '新生', '远方', '无声', '星夜', '花开的季节', '未寄出的信', '漫长的告别', '最后的答案'];
  var cuiParas = [
    '夜色慢慢落下来，街灯把影子拉得很长。她停下脚步，想起那些未曾说出口的话，终于明白有些答案早就藏在心底。',
    '清晨的第一缕光透过窗棂，落在泛黄的书页上。他轻轻合上笔记本，像合上一段不愿提及的往事。',
    '雨下了整夜，屋檐下的水珠连成一线。他们隔着朦胧的雨幕对望，谁也没有先开口。',
    '风吹过老街巷，带来远处花店的甜香。她忽然笑了，原来所有的等待都有意义。',
    '站台上的广播响起，行李箱的轮子碾过地砖。他转身的瞬间，看见了那个熟悉又陌生的身影。'
  ];
  var cuiOut = [];
  for (var i = 0; i < cuiCount; i++) {
    var cuiTitle = '第' + cuiChineseNumber(i + 1) + '章 ' + cuiTitles[i % cuiTitles.length];
    var cuiWords = 2200 + (cuiSeed + i * 137) % 1800;
    var cuiPara = cuiParas[(cuiSeed + i) % cuiParas.length];
    cuiOut.push({
      cui_no: i + 1,
      cui_title: cuiTitle,
      cui_word_count: cuiWords,
      cui_content: '《' + cuiBook.cui_title + '》' + cuiTitle + '\n\n' + cuiBook.cui_intro + '\n\n' + cuiPara + '\n\n' + '故事还在继续，而每一个人都在用自己的方式，寻找属于自己的答案。'
    });
  }
  return cuiOut;
}

function cuiBuildComments(cuiBook) {
  if (!cuiBook) return [];
  var cuiTitle = cuiBook.cui_title || '这本书';
  var cuiCategory = cuiBook.cui_category || '作品';
  return [
    { cui_username: '月光读者', cui_content: '《' + cuiTitle + '》的节奏把握得很好，读完还想再翻一遍。', cui_created_at: '2026-12-02' },
    { cui_username: '小书虫', cui_content: '人物塑造很立体，尤其是主角的成长线，看着特别有代入感。', cui_created_at: '2026-12-03' },
    { cui_username: '晚风翻书', cui_content: '已经把《' + cuiTitle + '》加入书架了，每天睡前都要读一章。', cui_created_at: '2026-12-04' },
    { cui_username: '橘子汽水', cui_content: '作为' + cuiCategory + '题材，文笔细腻，细节铺垫到位，结尾也很有余味。', cui_created_at: '2026-12-05' },
    { cui_username: '追更小队', cui_content: '推荐给朋友了，大家一起追《' + cuiTitle + '》讨论才更有意思。', cui_created_at: '2026-12-06' },
    { cui_username: '林间来信', cui_content: '从开头就被引住了，一口气看到深夜，完全停不下来。', cui_created_at: '2026-12-07' }
  ];
}
