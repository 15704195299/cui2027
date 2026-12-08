/*
姓名：【崔溢文】|学号：【24001010122】 |
时间：2026-12-07 |大模型：claude-opus-6
首页内容渲染 - 所有卡片点击进入对应内容
*/
(function () {
  var cuiTargetByGroup = {
    weekly: 'cui-weekly-list',
    selling: 'cui-selling-list',
    rising: 'cui-rising-list',
    short: 'cui-short-list',
    new: 'cui-new-list'
  };
  var cuiOffsetByGroup = { weekly: 0, selling: 0, rising: 0, short: 0, new: 0 };

  // 首页只展示参考图中的书籍，其他书籍仍保留在书库、搜索等页面
  var cuiHomeKeys = [
    'hu_yue_jiu_hua_yuan', 'xian_ren_guan_wo', 'bu_ting_hua', 'hu_die_ying_xiang',
    'fei_chang_guan_xi', 'ni_gan_li_hun', 'qing_jie_xian_zhu', 'dong_xin_bei_lun',
    'yu_ci', 'mao_mao_shi_zun', 'qiang_shang_de_zheng_zi',
    'meng_ni_de_hu_die', 'lan_peng_zi', 'wu_mai_guan_yin',
    'mai_di_xin', 'shi_xiong_wei_a_huo', 'gou_wu_kuang_huan_jie',
    'nuo_wei_hai', 'yin_yuan', 'ren_sheng_tong_ye'
  ];

  function cuiGetGroup(cuiGroup) {
    return cuiCatalog.filter(function (cuiBook) {
      return cuiBook.cui_group === cuiGroup && cuiHomeKeys.indexOf(cuiBook.cui_key) >= 0;
    });
  }

  function cuiRotated(cuiList, cuiOffset) {
    var cuiResult = [];
    for (var i = 0; i < cuiList.length; i++) {
      cuiResult.push(cuiList[(i + cuiOffset) % cuiList.length]);
    }
    return cuiResult;
  }

  function cuiDetailUrl(cuiBook) {
    return 'detail.html?key=' + encodeURIComponent(cuiBook.cui_key);
  }

  function cuiListUrl(cuiGroup) {
    return 'list.html?catalog=1&group=' + encodeURIComponent(cuiGroup);
  }

  function cuiRenderGrid(cuiTargetId, cuiBooks) {
    var cuiHtml = '';
    for (var i = 0; i < cuiBooks.length; i++) {
      var cuiBook = cuiBooks[i];
      cuiHtml += '<div class="cui-home-book" onclick="CUI.go(\'' + cuiDetailUrl(cuiBook) + '\')">';
      cuiHtml += '<img class="cui-home-cover" src="' + cuiBook.cui_cover + '" alt="' + cuiBook.cui_title + '">';
      cuiHtml += '<span class="cui-home-book-name">' + cuiBook.cui_title + '</span>';
      cuiHtml += '<span class="cui-home-book-author">' + cuiBook.cui_author + '</span>';
      cuiHtml += '</div>';
    }
    document.getElementById(cuiTargetId).innerHTML = cuiHtml;
  }

  function cuiRenderList(cuiTargetId, cuiBooks) {
    var cuiHtml = '';
    for (var i = 0; i < cuiBooks.length; i++) {
      var cuiBook = cuiBooks[i];
      var cuiTagHtml = '';
      for (var j = 0; j < cuiBook.cui_tags.length; j++) {
        cuiTagHtml += '<span class="cui-home-pill">' + cuiBook.cui_tags[j] + '</span>';
      }
      cuiHtml += '<div class="cui-home-list-item" onclick="CUI.go(\'' + cuiDetailUrl(cuiBook) + '\')">';
      cuiHtml += '<img class="cui-home-list-cover" src="' + cuiBook.cui_cover + '" alt="' + cuiBook.cui_title + '">';
      cuiHtml += '<div class="cui-home-list-main">';
      cuiHtml += '<div class="cui-home-list-name">' + cuiBook.cui_title + '</div>';
      cuiHtml += '<div class="cui-home-list-desc">' + cuiBook.cui_intro + '</div>';
      cuiHtml += '<div class="cui-home-list-meta">';
      cuiHtml += '<span class="cui-home-list-author">' + cuiBook.cui_author + '</span>' + cuiTagHtml;
      cuiHtml += '<span class="cui-home-pill">' + cuiBook.cui_words + '</span>';
      cuiHtml += '</div></div></div>';
    }
    document.getElementById(cuiTargetId).innerHTML = cuiHtml;
  }

  function cuiRenderGroup(cuiGroup, cuiIsGrid) {
    var cuiBooks = cuiRotated(cuiGetGroup(cuiGroup), cuiOffsetByGroup[cuiGroup]);
    var cuiTarget = cuiTargetByGroup[cuiGroup];
    if (cuiIsGrid) cuiRenderGrid(cuiTarget, cuiBooks);
    else cuiRenderList(cuiTarget, cuiBooks);
  }

  function cuiShuffleGroup(cuiGroup, cuiIsGrid) {
    cuiOffsetByGroup[cuiGroup] = (cuiOffsetByGroup[cuiGroup] + 1) % Math.max(1, cuiGetGroup(cuiGroup).length);
    cuiRenderGroup(cuiGroup, cuiIsGrid);
  }

  function cuiBind(cuiId, cuiHandler) {
    var cuiEl = document.getElementById(cuiId);
    if (cuiEl) cuiEl.addEventListener('click', cuiHandler);
  }

  var cuiBannerImages = [
    'images/cui_banner_1.jpg',
    'images/cui_banner_2.jpg',
    'images/cui_banner_3.jpg',
    'images/cui_banner_4.jpg'
  ];
  var cuiBannerIndex = 0;
  var cuiBannerImage = document.getElementById('cui-banner-image');
  setInterval(function () {
    cuiBannerIndex = (cuiBannerIndex + 1) % cuiBannerImages.length;
    if (cuiBannerImage) cuiBannerImage.src = cuiBannerImages[cuiBannerIndex];
  }, 3500);

  cuiRenderGroup('weekly', true);
  cuiRenderGroup('selling', false);
  cuiRenderGroup('rising', false);
  cuiRenderGroup('short', false);
  cuiRenderGroup('new', false);

  cuiBind('cui-selling-all', function () { CUI.go(cuiListUrl('selling')); });
  cuiBind('cui-selling-refresh', function () { cuiShuffleGroup('selling', false); });
  cuiBind('cui-rising-all', function () { CUI.go(cuiListUrl('rising')); });
  cuiBind('cui-rising-refresh', function () { cuiShuffleGroup('rising', false); });
  cuiBind('cui-new-all', function () { CUI.go(cuiListUrl('new')); });
  cuiBind('cui-new-refresh', function () { cuiShuffleGroup('new', false); });

  if (window.CUI && CUI.api) {
    CUI.api('/api/novels/home').then(function (cuiRes) {
      console.log('首页接口数据：', cuiRes);
    }).catch(function (cuiErr) {
      console.error('首页接口请求失败：', cuiErr);
    });
  }
})();
