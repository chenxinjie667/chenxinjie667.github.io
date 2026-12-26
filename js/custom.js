(function () {
  function buildStatsHtml() {
    return '' +
      '<div class="labor-author-stats">' +
        '<a class="stat" href="/archives/"><span class="t">文章</span><span class="n">3</span></a>' +
        '<a class="stat" href="/tags/"><span class="t">标签</span><span class="n">7</span></a>' +
        '<a class="stat" href="/categories/"><span class="t">分类</span><span class="n">2</span></a>' +
      '</div>';
  }

  function authorCardHtml() {
    return '' +
      '<div class="labor-author-card">' +
        '<img class="avatar" src="/img/avatar.png" alt="翁敦楠的个人头像">' +
        '<div class="labor-author-name">翁敦楠</div>' +
        '<div class="labor-author-intro">劳动教育课程学习与观影纪实<br>在劳动中理解价值，在实践中记录成长</div>' +
        '<div class="labor-identity-box">' +
          '<div class="id-name">姓名：翁敦楠</div>' +
          '<div class="id-no">学号：202615005297</div>' +
          '<div class="id-cls">班级：数据科学与大数据技术<br>（专升本）1班</div>' +
          '<div class="id-url"><a href="https://chenxinjie667.github.io/">chenxinjie667.github.io</a></div>' +
        '</div>' +
        buildStatsHtml() +
      '</div>' +
      '<div class="labor-notice-card">' +
        '<h6>公告</h6>' +
        '<p>记录劳动场景，思考技术与人的价值；分享《奇迹·笨小孩》《乐业中国·第二季》观影记录与上海餐饮数据清洗实践。</p>' +
      '</div>';
  }

  function initHome() {
    if (location.pathname !== '/' && location.pathname !== '/index.html') return;
    var cards = document.querySelectorAll('.index-card');
    if (!cards.length) return;
    var board = document.getElementById('board');
    if (board) board.classList.add('labor-home-board');

    var bannerText = document.querySelector('#banner .banner-text');
    if (bannerText && !bannerText.querySelector('.home-banner-title')) {
      var h = document.createElement('div');
      h.className = 'home-banner-title';
      h.textContent = '翁敦楠的劳动纪实博客';
      bannerText.insertBefore(h, bannerText.firstChild);
    }

    if (board && !board.querySelector('.labor-home-layout')) {
      var firstCard = cards[0];
      var colParent = firstCard.parentElement; // .col-12.col-md-10.m-auto
      if (colParent && colParent.parentElement) {
        var row = colParent.parentElement;
        var layout = document.createElement('div');
        layout.className = 'labor-home-layout';
        var mainCol = document.createElement('div');
        mainCol.className = 'labor-home-main';
        var aside = document.createElement('aside');
        aside.className = 'labor-home-aside';
        aside.innerHTML = authorCardHtml();
        Array.prototype.slice.call(colParent.children).forEach(function (el) {
          if (el.classList.contains('index-card') || el.classList.contains('pagination')) {
            mainCol.appendChild(el);
          }
        });
        // Also move any direct index-cards inside row not captured
        row.parentNode.replaceChild(layout, row);
        layout.appendChild(mainCol);
        layout.appendChild(aside);
        // move pagination if it was sibling after row
      }
    }
    document.body.classList.add('labor-ready');
  }

  function initPost() {
    var h1 = document.getElementById('seo-header');
    var title = h1 ? h1.textContent.trim() : '';
    if (title.indexOf('Python 数据清洗实践记录') !== -1) {
      document.body.classList.add('labor-wide-post');
    }
    var rightCols = document.querySelectorAll('main .side-col');
    if (rightCols.length && !document.querySelector('.labor-side-author')) {
      var rc = rightCols[rightCols.length - 1];
      var box = document.createElement('div');
      box.className = 'labor-side-author';
      box.innerHTML = '<img src="/img/avatar.png" alt="翁敦楠头像"><div class="nm">翁敦楠</div><div class="in">劳动教育课程学习与观影纪实</div>';
      rc.appendChild(box);
    }
    document.body.classList.add('labor-ready');
  }

  function run() {
    initHome();
    initPost();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
