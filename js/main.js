/* ==========================================================================
   REFINE TM Corporate Promotional Website Interaction Script
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Header Scroll Shadow & Full-Width Dropdown Cover (kyungseok.com style)
     ------------------------------------------------------------------------ */
  const header = document.querySelector('.site-header');
  const subNavItems = document.querySelectorAll('.lnb-item.has-sub');

  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    });

    subNavItems.forEach(function (item) {
      item.addEventListener('mouseenter', function () {
        header.classList.add('dropdown-open');
      });
      item.addEventListener('mouseleave', function () {
        header.classList.remove('dropdown-open');
      });
      item.addEventListener('focusin', function () {
        header.classList.add('dropdown-open');
      });
      item.addEventListener('focusout', function () {
        header.classList.remove('dropdown-open');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileBtn = document.querySelector('.mobile-menu-btn');
  const mobileClose = document.querySelector('.mobile-close-btn');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const mobileBackdrop = document.querySelector('.mobile-backdrop');

  function toggleMobileMenu(open) {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileBackdrop.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    if (mobileBtn) mobileBtn.setAttribute('aria-expanded', String(open));
  }

  if (mobileBtn) {
    mobileBtn.addEventListener('click', function () {
      toggleMobileMenu(true);
    });
  }
  if (mobileClose) {
    mobileClose.addEventListener('click', function () {
      toggleMobileMenu(false);
    });
  }
  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', function () {
      toggleMobileMenu(false);
    });
  }
  document.querySelectorAll('.mobile-nav-list a').forEach(function (link) {
    link.addEventListener('click', function () {
      toggleMobileMenu(false);
    });
  });

  /* ------------------------------------------------------------------------
     3. Main Hero Carousel (Auto-play + Prev/Next + Pill Indicators)
     ------------------------------------------------------------------------ */
  const slides = document.querySelectorAll('.hero-slider .slide');
  const dots = document.querySelectorAll('.hero-slider .slide-dot');
  const prevBtn = document.querySelector('.hero-arrow.prev');
  const nextBtn = document.querySelector('.hero-arrow.next');

  if (slides.length > 0) {
    let currentIndex = 0;
    let timerId = null;

    function goToSlide(idx) {
      currentIndex = (idx + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle('is-active', i === currentIndex);
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === currentIndex);
      });
    }

    function startAutoPlay() {
      stopAutoPlay();
      timerId = window.setInterval(function () {
        goToSlide(currentIndex + 1);
      }, 5500);
    }

    function stopAutoPlay() {
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        const target = Number(dot.getAttribute('data-slide') || 0);
        goToSlide(target);
        startAutoPlay();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        goToSlide(currentIndex - 1);
        startAutoPlay();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        goToSlide(currentIndex + 1);
        startAutoPlay();
      });
    }

    startAutoPlay();
  }

  /* ------------------------------------------------------------------------
     4. Sub-Page Hash & Tab Switching (about.html, pr.html)
     ------------------------------------------------------------------------ */
  const tabGroup = document.querySelector('.loc-tabs[data-tab-group]');
  if (tabGroup) {
    const tabs = tabGroup.querySelectorAll('.loc-tab[data-tab]');
    const panels = document.querySelectorAll('.tab-panel[data-panel]');

    function activateTab(tabId) {
      let matched = false;
      tabs.forEach(function (tab) {
        const isMatch = tab.getAttribute('data-tab') === tabId;
        tab.classList.toggle('is-active', isMatch);
        if (isMatch) matched = true;
      });
      if (!matched && tabs.length > 0) {
        const fallback = tabs[0].getAttribute('data-tab');
        return activateTab(fallback);
      }
      panels.forEach(function (panel) {
        panel.classList.toggle('is-active', panel.getAttribute('data-panel') === tabId);
      });
    }

    function syncFromHash() {
      const hash = window.location.hash.replace('#', '').trim();
      if (hash) {
        activateTab(hash);
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function (e) {
        const target = tab.getAttribute('data-tab');
        if (target) {
          e.preventDefault();
          history.replaceState(null, '', '#' + target);
          activateTab(target);
        }
      });
    });

    window.addEventListener('hashchange', syncFromHash);
    syncFromHash();
  }

  /* ------------------------------------------------------------------------
     5. Business Page Category Switcher, Search & Lightbox Modal
     ------------------------------------------------------------------------ */
  const bizCategories = {
    tm: {
      title: '기술사업관리',
      subtitle: '리모델링·건축 프로젝트의 초기 기획부터 인허가, 설계·시공 단계까지 전문적인 기술사업관리(TM/PM)를 수행합니다.',
      tag: 'TECHNICAL PROJECT MANAGEMENT',
      heading: '전 생애주기 통합 기술관리와 리스크 사전 차단',
      desc: '사업 타당성 검토, 인허가·심의 기술대응, 설계·시공사 간 기술 인터페이스 조정까지 발주처의 성공적인 사업 완수를 지원합니다.',
      banner: 'images/hero_01.jpg'
    },
    planning: {
      title: '공사계획수립',
      subtitle: '현장 여건과 구조적 특성을 면밀히 분석하여 최적의 공법 선정과 합리적인 공정·시공계획을 수립합니다.',
      tag: 'CONSTRUCTION PLANNING & SCHEDULING',
      heading: '현장을 아는 정밀한 공정 설계와 시공성 확보',
      desc: '단계별 공정계획, 지하 굴토 및 가시설 시공계획, 장비·동선 최적화 검토를 통해 안전하고 지연 없는 현장 수행 기반을 마련합니다.',
      banner: 'images/hero_02.jpg'
    },
    ve: {
      title: '공사비 절감(VE)',
      subtitle: '설계 가치공학(Value Engineering)과 물량·내역 적정성 검증을 통해 불필요한 원가를 절감하고 사업성을 극대화합니다.',
      tag: 'VALUE ENGINEERING & COST OPTIMIZATION',
      heading: '품질은 높이고 불필요한 공사비는 줄이는 합리적 VE',
      desc: '구조·건축·설비 공종별 대안공법 발굴, 도서 정합성 검토 및 단가·내역 적정성 분석으로 발주처와 조합의 사업비를 실질적으로 절감합니다.',
      banner: 'images/company_bg.jpg'
    },
    bim: {
      title: 'BIM · 3D 스캐닝 검증',
      subtitle: '고정밀 3D 레이저 스캐닝과 BIM 모델링을 결합하여 기존 구조물 현황을 정밀 계측하고 설계·시공 간섭을 사전 검증합니다.',
      tag: 'BIM & 3D LASER SCANNING VERIFICATION',
      heading: '디지털 트윈 기반 정밀 계측 및 무오류 시공 검증',
      desc: '포인트 클라우드(Point Cloud) 역설계, 기존 골조 변위·수직도 분석 및 공종 간 간섭 체크(Clash Detection)로 현장 재시공 리스크를 제거합니다.',
      banner: 'images/hero_03.jpg'
    }
  };

  const sampleProjects = [
    {
      id: 1,
      category: 'tm',
      title: '수도권 A단지 공동주택 리모델링 기술사업관리(TM)',
      location: '서울특별시 강동구',
      period: '2025.06',
      scope: '사업 타당성 검토, 인허가 심의 대응 및 설계·시공 통합 기술관리',
      image: 'images/hero_01.jpg',
      detail: '공동주택 리모델링 추진 전 단계에서 건축·구조 심의 기술대응, 시공사 제안서 기술 비교 및 주요 공정별 의사결정을 총괄 지원한 기술사업관리 사례입니다.'
    },
    {
      id: 2,
      category: 'tm',
      title: '복합 업무·주거시설 대수선 프로젝트 기술사업관리',
      location: '서울특별시 강남구',
      period: '2025.11',
      scope: '발주처 대행 설계관리, 시공사 기술 인터페이스 조정 및 품질자문',
      image: 'images/hero_03.jpg',
      detail: '도심 노후 복합건축물의 리뉴얼 및 대수선 사업에서 발주처 기술 대리인 역할을 수행하며 일정·품질·리스크를 통합 관리했습니다.'
    },
    {
      id: 3,
      category: 'planning',
      title: '기존 단지 지하주차장 확대 굴토·가시설 공사계획수립',
      location: '서울특별시 용산구',
      period: '2025.09',
      scope: '지하 3층 확대 공법 선정, 가시설 및 언더피닝 시공계획 수립',
      image: 'images/hero_02.jpg',
      detail: '인접 구조물 및 기존 주동 하부 간섭 조건을 반영하여 지반 안정성과 공기 단축을 동시에 달성하는 최적 굴토·시공계획을 수립했습니다.'
    },
    {
      id: 4,
      category: 'planning',
      title: '도심지 리모델링 현장 단계별 공정계획 및 시공성 검토',
      location: '경기도 성남시',
      period: '2026.02',
      scope: '주공정(CP) 수립, 양중·반입 동선 계획 및 안전시공 시뮬레이션',
      image: 'images/hero_01.jpg',
      detail: '협소한 도심지 대지 여건에서 철거·보강·신설 공종이 혼재되는 공사의 작업 동선과 공정 간섭을 사전에 해소한 공사계획수립 사례입니다.'
    },
    {
      id: 5,
      category: 've',
      title: '공동주택 리모델링 구조·토목 공종 공사비 절감(VE)',
      location: '경기도 안양시',
      period: '2025.04',
      scope: '기초 보강 및 골조 대안공법 VE, 내역·물량 적정성 검증',
      image: 'images/company_bg.jpg',
      detail: '과설계 구간 구조 대안 검토와 가시설·토공 공법 최적화를 통해 구조 안전성을 유지하면서도 공사비를 획기적으로 절감한 VE 수행 사례입니다.'
    },
    {
      id: 6,
      category: 've',
      title: '대규모 건축 프로젝트 설계 VE 및 사업비 적정성 분석',
      location: '서울특별시 영등포구',
      period: '2025.12',
      scope: '건축·기계·전기 공종 통합 VE 및 LCC(생애주기비용) 최적화',
      image: 'images/hero_02.jpg',
      detail: '실시설계 단계에서 공종별 마감·설비 사양과 내역 단가를 정밀 검토하여 초기 투자비 절감과 유지관리 효율 향상을 동시에 달성했습니다.'
    },
    {
      id: 7,
      category: 'bim',
      title: '노후 공동주택 3D 레이저 스캐닝 현황 계측 및 역설계',
      location: '서울특별시 송파구',
      period: '2026.01',
      scope: '고정밀 3D 스캐닝, 기존 골조 수직도·슬래브 레벨 오차 분석',
      image: 'images/hero_03.jpg',
      detail: '준공 도면과 실제 현황 간 차이가 큰 노후 건축물을 3D 레이저 스캐닝으로 정밀 계측하고 BIM 역설계 모델을 구축하여 설계 정합성을 확보했습니다.'
    },
    {
      id: 8,
      category: 'bim',
      title: 'BIM 기반 공종 간 간섭 체크(Clash Detection) 및 시공 검증',
      location: '경기도 수원시',
      period: '2026.04',
      scope: '건축·구조·MEP 통합 BIM 검토 및 시공 오차 사전 검증',
      image: 'images/hero_01.jpg',
      detail: '증축 신설부와 기존 구조체 접합부 및 설비 배관 경로를 BIM으로 사전 시뮬레이션하여 현장 간섭과 재시공 손실을 선제적으로 차단했습니다.'
    }
  ];

  const portfolioGrid = document.getElementById('portfolioGrid');
  const bizTabsWrap = document.getElementById('bizCategoryTabs');

  if (portfolioGrid && bizTabsWrap) {
    let activeBiz = 'tm';
    let searchKeyword = '';

    const titleEl = document.getElementById('bizMainTitle');
    const subEl = document.getElementById('bizMainSubtitle');
    const bannerEl = document.getElementById('bizCategoryBanner');
    const tagEl = document.getElementById('bizBannerTag');
    const headEl = document.getElementById('bizBannerHeading');
    const descEl = document.getElementById('bizBannerDesc');
    const countEl = document.getElementById('portfolioCount');
    const searchInput = document.getElementById('bizSearchInput');
    const searchBtn = document.getElementById('bizSearchBtn');

    function renderBusinessView() {
      const catInfo = bizCategories[activeBiz] || bizCategories.tm;
      if (titleEl) titleEl.textContent = catInfo.title;
      if (subEl) subEl.textContent = catInfo.subtitle;
      if (bannerEl) bannerEl.style.backgroundImage = "url('" + catInfo.banner + "')";
      if (tagEl) tagEl.textContent = catInfo.tag;
      if (headEl) headEl.textContent = catInfo.heading;
      if (descEl) descEl.textContent = catInfo.desc;

      bizTabsWrap.querySelectorAll('.loc-tab[data-biz]').forEach(function (tab) {
        tab.classList.toggle('is-active', tab.getAttribute('data-biz') === activeBiz);
      });

      const filtered = sampleProjects.filter(function (item) {
        const inCat = item.category === activeBiz;
        if (!inCat) return false;
        if (!searchKeyword) return true;
        const hay = (item.title + ' ' + item.location + ' ' + item.scope).toLowerCase();
        return hay.indexOf(searchKeyword.toLowerCase()) !== -1;
      });

      if (countEl) countEl.textContent = String(filtered.length);

      if (filtered.length === 0) {
        portfolioGrid.innerHTML =
          '<p style="grid-column:1/-1;text-align:center;padding:48px 0;color:#727885;">검색 조건에 해당하는 프로젝트 사례가 없습니다.</p>';
        return;
      }

      portfolioGrid.innerHTML = filtered
        .map(function (item) {
          return (
            '<article class="project-item">' +
            '  <span class="project-top-rule"></span>' +
            '  <h3 class="project-title">' + item.title + '</h3>' +
            '  <div class="project-card-body">' +
            '    <div class="project-thumb">' +
            '      <img src="' + item.image + '" alt="' + item.title + '" />' +
            '    </div>' +
            '    <div>' +
            '      <table class="project-meta-table">' +
            '        <tbody>' +
            '          <tr><th scope="row">위치</th><td>' + item.location + '</td></tr>' +
            '          <tr><th scope="row">수행시기</th><td>' + item.period + '</td></tr>' +
            '          <tr><th scope="row">사업개요</th><td>' + item.scope + '</td></tr>' +
            '        </tbody>' +
            '      </table>' +
            '      <button type="button" class="btn-view-modal" data-project-id="' + item.id + '">VIEW</button>' +
            '    </div>' +
            '  </div>' +
            '</article>'
          );
        })
        .join('');
    }

    function syncBizHash() {
      const hash = window.location.hash.replace('#', '').trim();
      if (hash && bizCategories[hash]) {
        activeBiz = hash;
      }
      renderBusinessView();
    }

    bizTabsWrap.querySelectorAll('.loc-tab[data-biz]').forEach(function (tab) {
      tab.addEventListener('click', function (e) {
        const key = tab.getAttribute('data-biz');
        if (key && bizCategories[key]) {
          e.preventDefault();
          activeBiz = key;
          searchKeyword = '';
          if (searchInput) searchInput.value = '';
          history.replaceState(null, '', '#' + key);
          renderBusinessView();
        }
      });
    });

    if (searchBtn && searchInput) {
      searchBtn.addEventListener('click', function () {
        searchKeyword = searchInput.value.trim();
        renderBusinessView();
      });
      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          searchKeyword = searchInput.value.trim();
          renderBusinessView();
        }
      });
    }

    // Lightbox modal open/close
    const projectModal = document.getElementById('projectModal');
    const closeProjectModal = document.getElementById('closeProjectModal');

    portfolioGrid.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn-view-modal');
      if (!btn || !projectModal) return;
      const id = Number(btn.getAttribute('data-project-id'));
      const proj = sampleProjects.find(function (p) {
        return p.id === id;
      });
      if (!proj) return;

      const catName = (bizCategories[proj.category] || {}).title || '사업분야';
      document.getElementById('modalCategoryTag').textContent = catName;
      document.getElementById('modalProjectTitle').textContent = proj.title;
      document.getElementById('modalMainImg').src = proj.image;
      document.getElementById('modalMainImg').alt = proj.title;
      document.getElementById('modalLocation').textContent = proj.location;
      document.getElementById('modalPeriod').textContent = proj.period;
      document.getElementById('modalScope').textContent = proj.scope;
      document.getElementById('modalDescription').textContent = proj.detail;

      projectModal.classList.add('is-open');
      projectModal.setAttribute('aria-hidden', 'false');
    });

    function hideProjectModal() {
      if (!projectModal) return;
      projectModal.classList.remove('is-open');
      projectModal.setAttribute('aria-hidden', 'true');
    }

    if (closeProjectModal) closeProjectModal.addEventListener('click', hideProjectModal);
    if (projectModal) {
      projectModal.addEventListener('click', function (e) {
        if (e.target === projectModal) hideProjectModal();
      });
    }

    window.addEventListener('hashchange', syncBizHash);
    syncBizHash();
  }

  /* ------------------------------------------------------------------------
     6. PR Page Notice Board & Inquiry Form
     ------------------------------------------------------------------------ */
  const notices = [
    {
      no: 4,
      title: '(주)리파인티엠 공식 홈페이지가 새롭게 오픈되었습니다.',
      date: '2026-12-10',
      author: '관리자',
      content:
        '안녕하십니까. 주식회사 리파인티엠(REFINE TM)입니다.\n\n고객 여러분께 당사의 리모델링 사업기획, 수직증축·지하주차장 기술자문 및 엔지니어링 서비스를 보다 명확하게 안내해 드리기 위해 공식 홈페이지를 오픈하였습니다.\n\n앞으로도 정밀한 기술력과 신뢰를 바탕으로 최고의 가치를 제공하겠습니다. 감사합니다.'
    },
    {
      no: 3,
      title: '노후 공동주택 지하주차장 확대 및 시공성(VE) 기술자문 안내',
      date: '2026-11-18',
      author: '기술본부',
      content:
        '리파인티엠 기술엔지니어링본부에서는 공동주택 리모델링 추진 단지를 대상으로 지하주차장 확대 굴토공법, 기초 보강 및 공사비 절감을 위한 설계 VE 기술자문을 상시 수행하고 있습니다.\n\n상담이 필요하신 조합 및 관계자분들께서는 온라인 문의 또는 대표전화로 연락 주시기 바랍니다.'
    },
    {
      no: 2,
      title: '친환경 그린리모델링 에너지 성능개선 컨설팅 부문 확대',
      date: '2026-09-05',
      author: '그린사업팀',
      content:
        '탄소중립 및 건축물 에너지 효율 등급 향상 요구에 발맞추어 공공·민간 건축물 그린리모델링 기술자문 영역을 확대 운영합니다.\n\n단열·창호 외피 성능 개선부터 고효율 설비 솔루션까지 통합 엔지니어링 검토를 지원합니다.'
    },
    {
      no: 1,
      title: '공동주택 리모델링 초기 타당성 검토 신청 절차 안내',
      date: '2026-06-20',
      author: '사업기획팀',
      content:
        '리모델링 추진위원회 및 입주자대표회의를 위한 단지별 맞춤형 초기 타당성 검토(증축 유형 분석, 세대 평면 확장성, 개략 사업성 검토) 신청 절차를 안내드립니다.\n\n홍보센터 내 온라인 문의를 통해 단지 기본 정보를 남겨주시면 담당 컨설턴트가 상세히 안내해 드립니다.'
    }
  ];

  const noticeBody = document.getElementById('noticeTableBody');
  if (noticeBody) {
    const noticeCountEl = document.getElementById('noticeTotalCount');
    const noticeInput = document.getElementById('noticeSearchInput');
    const noticeBtn = document.getElementById('noticeSearchBtn');
    const noticeModal = document.getElementById('noticeModal');
    const closeNoticeModal = document.getElementById('closeNoticeModal');

    function renderNotices(query) {
      const q = (query || '').trim().toLowerCase();
      const list = notices.filter(function (n) {
        if (!q) return true;
        return (
          n.title.toLowerCase().indexOf(q) !== -1 ||
          n.content.toLowerCase().indexOf(q) !== -1
        );
      });

      if (noticeCountEl) noticeCountEl.textContent = String(list.length);

      if (list.length === 0) {
        noticeBody.innerHTML =
          '<tr><td colspan="4" style="padding:36px 0;color:#727885;">검색된 공지사항이 없습니다.</td></tr>';
        return;
      }

      noticeBody.innerHTML = list
        .map(function (n) {
          return (
            '<tr>' +
            '  <td>' + n.no + '</td>' +
            '  <td class="col-title"><button type="button" class="board-link-btn" data-notice-no="' + n.no + '">' + n.title + '</button></td>' +
            '  <td>' + n.date + '</td>' +
            '  <td>' + n.author + '</td>' +
            '</tr>'
          );
        })
        .join('');
    }

    if (noticeBtn && noticeInput) {
      noticeBtn.addEventListener('click', function () {
        renderNotices(noticeInput.value);
      });
      noticeInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          renderNotices(noticeInput.value);
        }
      });
    }

    noticeBody.addEventListener('click', function (e) {
      const btn = e.target.closest('.board-link-btn');
      if (!btn || !noticeModal) return;
      const no = Number(btn.getAttribute('data-notice-no'));
      const item = notices.find(function (n) {
        return n.no === no;
      });
      if (!item) return;

      document.getElementById('noticeModalTitle').textContent = item.title;
      document.getElementById('noticeModalMeta').textContent =
        '작성일 : ' + item.date + '  |  작성자 : ' + item.author;
      document.getElementById('noticeModalBody').textContent = item.content;
      noticeModal.classList.add('is-open');
      noticeModal.setAttribute('aria-hidden', 'false');
    });

    function hideNoticeModal() {
      if (!noticeModal) return;
      noticeModal.classList.remove('is-open');
      noticeModal.setAttribute('aria-hidden', 'true');
    }

    if (closeNoticeModal) closeNoticeModal.addEventListener('click', hideNoticeModal);
    if (noticeModal) {
      noticeModal.addEventListener('click', function (e) {
        if (e.target === noticeModal) hideNoticeModal();
      });
    }

    renderNotices('');
  }

  const inquiryForm = document.getElementById('inquiryForm');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const feedback = document.getElementById('inquiryFeedback');
      const name = document.getElementById('inqName').value.trim();
      if (feedback) {
        feedback.textContent =
          name +
          '님의 문의가 정상적으로 입력되었습니다. (현재 기초 데모 상태로, 메일 서버 또는 백엔드 연동 시 실제 접수됩니다.)';
      }
      inquiryForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     7. Floating Scroll-to-Top Button & Escape Key Modal Close
     ------------------------------------------------------------------------ */
  const topBtn = document.getElementById('topScrollBtn');
  if (topBtn) {
    window.addEventListener('scroll', function () {
      topBtn.classList.toggle('is-visible', window.scrollY > 260);
    });
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.is-open').forEach(function (m) {
        m.classList.remove('is-open');
        m.setAttribute('aria-hidden', 'true');
      });
      toggleMobileMenu(false);
    }
  });
})();
