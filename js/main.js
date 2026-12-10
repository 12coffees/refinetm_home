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
    remodeling: {
      title: '리모델링 사업컨설팅',
      subtitle: '공동주택 및 일반건축물의 리모델링 사업 초기 기획부터 인허가·준공까지 전 과정을 체계적으로 자문합니다.',
      tag: 'REMODELING CONSULTING',
      heading: '합리적인 사업기획과 리스크 사전 진단',
      desc: '단지 여건 분석, 평면 확장성 및 개략 공사비 산출, 시공사 선정 기술자문까지 조합과 발주처의 의사결정을 정확하게 지원합니다.',
      banner: 'images/hero_01.jpg'
    },
    engineering: {
      title: '수직증축·지하주차장 기술자문',
      subtitle: '고난도 구조 안전성 검토, 안전진단 대응 및 지하주차장 확대 시공성 엔지니어링을 수행합니다.',
      tag: 'STRUCTURAL & UNDERGROUND ENGINEERING',
      heading: '안전성과 주거 편의를 동시에 높이는 핵심 기술력',
      desc: '수직·별동증축 인허가 전문기관 안전성 검토 대응 및 기존 기초 보강·지하 굴토 공법 최적화를 통해 안전하고 경제적인 증축을 실현합니다.',
      banner: 'images/hero_02.jpg'
    },
    urban: {
      title: '건축·도시정비 엔지니어링',
      subtitle: '도시환경정비 및 건축 프로젝트의 설계 VE, 공사비 적정성 분석, 기술 사업관리(CM/PM)를 지원합니다.',
      tag: 'URBAN & ARCHITECTURAL MANAGEMENT',
      heading: '체계적인 설계 VE와 사업비 최적화 관리',
      desc: '설계 도서 정합성 검토와 공정·원가 리스크 관리를 통해 건축 품질을 높이고 사업 지연을 예방합니다.',
      banner: 'images/company_bg.jpg'
    },
    green: {
      title: '그린리모델링 사업',
      subtitle: '노후 건축물의 에너지 성능 개선과 탄소 저감을 위한 친환경 그린리모델링 기술 솔루션을 제시합니다.',
      tag: 'GREEN REMODELING SOLUTION',
      heading: '에너지 효율 향상과 쾌적한 미래형 녹색건축',
      desc: '고성능 단열·창호 시스템, 고효율 설비 교체 및 녹색건축 인증 자문을 통해 운영 에너지 비용을 절감하고 건물 수명을 연장합니다.',
      banner: 'images/hero_03.jpg'
    }
  };

  const sampleProjects = [
    {
      id: 1,
      category: 'remodeling',
      title: '수도권 A단지 공동주택 리모델링 사업기획 자문',
      location: '서울특별시 강동구',
      period: '2025.06',
      scope: '세대수 증가형 리모델링 타당성 및 사업기획 컨설팅',
      image: 'images/hero_01.jpg',
      detail: '기존 중층 아파트 단지의 수평·별동증축 가능 범위 검토, 평면 대안 수립 및 개략 사업비 분석을 통해 초기 조합 설립과 사업 추진 로드맵을 수립한 컨설팅 사례입니다.'
    },
    {
      id: 2,
      category: 'remodeling',
      title: '분당·평촌권역 노후단지 리모델링 설계·시공성 검토',
      location: '경기도 성남시 / 안양시',
      period: '2025.11',
      scope: '설계안 기술검토 및 시공사 제안서 비교·분석 자문',
      image: 'images/hero_03.jpg',
      detail: '1기 신도시 공동주택 리모델링 추진 단지를 대상으로 대안설계 적정성, 마감 수준 및 특화 설계 시공성을 객관적으로 검증하여 조합 의사결정을 지원했습니다.'
    },
    {
      id: 3,
      category: 'engineering',
      title: '공동주택 수직증축 안전진단 및 구조안전성 기술자문',
      location: '서울특별시 강남구',
      period: '2025.09',
      scope: '1·2차 안전진단 및 전문기관 안전성 검토 기술대응',
      image: 'images/hero_02.jpg',
      detail: '기존 파일 기초 내력 평가, 수직증축 하중 전이 구조해석 검토 및 보강 공법 적정성 자문을 통해 인허가 심의 리스크를 해소한 엔지니어링 프로젝트입니다.'
    },
    {
      id: 4,
      category: 'engineering',
      title: '기존 단지 지하주차장 직결·확대 굴토공법 최적화 자문',
      location: '서울특별시 용산구',
      period: '2026.02',
      scope: '지하 3층 확대 토질·기초 보강 및 가시설 VE 검토',
      image: 'images/hero_01.jpg',
      detail: '주동 하부 언더피닝(Underpinning) 및 지하주차장 수직 확장 구간의 지반 안정성, 소음·진동 저감 공법 및 공기 단축 방안을 도출했습니다.'
    },
    {
      id: 5,
      category: 'urban',
      title: '복합 업무·근린생활시설 대수선 및 기술사업관리(PM)',
      location: '서울특별시 영등포구',
      period: '2025.04',
      scope: '건축 대수선 설계 VE, 공사비 내역 검증 및 품질자문',
      image: 'images/company_bg.jpg',
      detail: '도심 노후 업무시설의 외관 파사드 리뉴얼 및 설비 현대화 대수선 사업에서 공사비 적정성 검토와 공정 품질 관리를 수행했습니다.'
    },
    {
      id: 6,
      category: 'urban',
      title: '도시환경정비 구역 건축심의 및 시공성 사전검토',
      location: '경기도 수원시',
      period: '2025.12',
      scope: '건축·구조 도서 정합성 검토 및 시공계획 기술자문',
      image: 'images/hero_02.jpg',
      detail: '인접 대지 간섭 조건과 지하 굴착 안전관리 계획을 사전에 점검하여 착공 후 설계변경을 최소화한 도시정비 엔지니어링 사례입니다.'
    },
    {
      id: 7,
      category: 'green',
      title: '공공·교육시설 에너지 성능개선 그린리모델링 컨설팅',
      location: '경기도 성남시',
      period: '2026.01',
      scope: '외피 단열 보강, 고효율 창호·공조설비 성능개선 자문',
      image: 'images/hero_03.jpg',
      detail: '에너지 시뮬레이션 분석을 기반으로 패시브·액티브 에너지 절감 요소를 최적 조합하여 냉난방 에너지 부하를 대폭 절감한 친환경 프로젝트입니다.'
    },
    {
      id: 8,
      category: 'green',
      title: '공동주택 친환경 외피·에너지 저감형 리모델링 기술검토',
      location: '서울특별시 송파구',
      period: '2026.04',
      scope: '친환경 건축물 인증 및 세대 단열·결로 방지 기술자문',
      image: 'images/hero_01.jpg',
      detail: '확장 발코니 구간의 열교 차단 디테일과 고기밀 로이복층유리 적용 기준을 수립하여 거주 쾌적성과 에너지 등급을 동시에 향상시켰습니다.'
    }
  ];

  const portfolioGrid = document.getElementById('portfolioGrid');
  const bizTabsWrap = document.getElementById('bizCategoryTabs');

  if (portfolioGrid && bizTabsWrap) {
    let activeBiz = 'remodeling';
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
      const catInfo = bizCategories[activeBiz] || bizCategories.remodeling;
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
