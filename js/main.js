/* ==========================================================================
   REFINE TM Corporate Website Interaction & Content Script
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Header Scroll Shadow & Full-Width Dropdown Cover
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

    function ensureSlideBg(slide) {
      if (!slide) return;
      const bg = slide.getAttribute('data-bg');
      if (bg) {
        slide.style.backgroundImage = "url('" + bg + "')";
        slide.removeAttribute('data-bg');
      }
    }

    function goToSlide(idx) {
      currentIndex = (idx + slides.length) % slides.length;
      ensureSlideBg(slides[currentIndex]);
      ensureSlideBg(slides[(currentIndex + 1) % slides.length]);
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

    window.addEventListener('load', function () {
      slides.forEach(ensureSlideBg);
    });

    startAutoPlay();
  }

  /* Deferred background image loading for Our Company band */
  const companyBand = document.querySelector('.our-company-band');
  if (companyBand) {
    if ('IntersectionObserver' in window) {
      const bgObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              companyBand.classList.add('is-bg-loaded');
              observer.unobserve(companyBand);
            }
          });
        },
        { rootMargin: '400px 0px' }
      );
      bgObserver.observe(companyBand);
    } else {
      companyBand.classList.add('is-bg-loaded');
    }
  }

  /* ------------------------------------------------------------------------
     4. Sub-Page Hash & Tab Switching (about.html, guide.html, pr.html)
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
     5. Business Page Category Switcher, Search & Enhanced Project Modal
     ------------------------------------------------------------------------ */
  const bizCategories = {
    all: {
      title: '전체 사업분야 · 수행실적',
      subtitle: '2023년 3월 법인 설립 이후 (주)리파인티엠이 수행 완료·진행 중인 공동주택 리모델링 프로젝트 9건입니다.',
      tag: 'REMODELING TECHNOLOGY MANAGEMENT',
      heading: '조합원의 권익을 최우선으로 하는 5대 주요 사업 분야',
      desc: '리모델링 기술사업관리, 공사계획수립, 공사비 절감(VE)과 BIM 물량 산출, 3D 스캐닝 현황조사를 통해 사업 초기부터 착공·준공까지 리스크를 선제적으로 해소합니다.',
      banner: 'images/hero_01.webp',
      hasPortfolio: true,
      scopeTitle: '5대 주요 사업 분야',
      scopes: [
        '리모델링 기술사업관리 — 발주자(조합) 대리 기술관리 및 수직·수평증축 인허가 대응',
        '리모델링 공사계획수립 — 단지에 맞는 최적 공법 제안 및 빈틈없는 시공계획서 수립',
        '리모델링 공사비 절감(VE) — 가치공학(VE) 대안공법 검토 및 공사비 검증·협상 자문',
        '리모델링 BIM 물량 산출 — 3D BIM 모델링 기반 공종별 정밀 물량 산출 및 내역 검증',
        '리모델링 3D 스캐닝 현황조사 — 고정밀 3D 레이저 스캐닝 기반 기존 구조물 실측 조사'
      ]
    },
    tm: {
      title: '리모델링 기술사업관리',
      subtitle: '발주자(조합)를 대신하여 기획·인허가·안전성검토부터 이주·착공·시공까지 리모델링 기술 전반을 대행 또는 자문합니다.',
      tag: 'TECHNICAL MANAGEMENT & PERMITTING',
      heading: '수직증축·인허가부터 착공까지 책임지는 독립 기술 파트너',
      desc: '설계자·시공자와 독립된 위치에서 기존 준공도면 검토, 서울시 사전자문·건축심의·전문기관 1·2차 안전성검토 대응, 기존 파일 성능확인 및 전 과정 기술 의사결정을 지원합니다.',
      banner: 'images/hero_01.webp',
      hasPortfolio: true,
      scopeTitle: '리모델링 기술사업관리 핵심 수행 업무',
      scopes: [
        '사업 초기 기존 준공도면(건축·구조·토목) 정밀 검토 및 설계 적정성 확인',
        '수직·수평증축 인허가, 서울시 사전자문·건축심의 및 전문기관 1·2차 안전성검토 대응',
        '기존 파일 정재하시험 특허(제10-2355940호) 기반 사전 성능확인 기술지원',
        '시공사 선정·이주·착공 등 단계별 공법 적정성 검토 및 공정관리',
        '유관 부서 기술검토 의견 회신 및 조합 의사결정을 위한 실시간 기술 자문'
      ]
    },
    planning: {
      title: '리모델링 공사계획수립',
      subtitle: '지하주차장 확대와 기존 구조물 안정성을 중심으로 현장 시공성이 확보된 공사계획서를 수립합니다.',
      tag: 'CONSTRUCTION PLANNING & METHOD REVIEW',
      heading: '설계도면과 현장의 간극을 줄이는 실전 시공계획',
      desc: '지하주차장 뜬구조, 흙막이 공법, 고난도 일체구조 및 암반지형 검토를 통해 착공 이후 공법 변경과 공기 지연을 사전에 예방합니다.',
      banner: 'images/proj_banpo.webp',
      hasPortfolio: true,
      scopeTitle: '리모델링 공사계획수립 핵심 수행 업무',
      scopes: [
        '공사 전반의 시공계획서 작성 및 공정 적정성 검토',
        '공사 난이도가 높은 구간의 시공 순서(Sequence) 작성 및 공법 결정',
        '기존 지하주차장·주동 하부 뜬구조 및 흙막이 대안공법 검토',
        '시공사와 사전 기술 협의를 통한 공사비 상승요인 선제 제거',
        '구조 안전성과 시공 가능성을 동시에 확보한 최적 비용 실현'
      ]
    },
    cost: {
      title: '리모델링 공사비 절감(VE)',
      subtitle: '가치공학(VE) 대안 검토와 도면·수량·계약단가·간접비 정밀 검증을 통해 조합원의 분담금 부담을 낮춥니다.',
      tag: 'VALUE ENGINEERING & COST REDUCTION',
      heading: '가치공학(VE)과 정밀 공사비 검증으로 실현하는 합리적 사업비',
      desc: '기존 건물의 구조·공법 특성을 반영한 VE 대안공법 발굴부터 설계변경 물량, 물가변동(직접공사비), 간접비 적정성 검증 및 협상 자문까지 투명하게 수행합니다.',
      banner: 'images/company_bg.webp',
      hasPortfolio: true,
      scopeTitle: '리모델링 공사비 절감(VE) 핵심 수행 업무',
      scopes: [
        '가치공학(VE) 기반 구조·토목·건축 공종별 대안공법 발굴 및 원가 절감',
        '과다 철거·보수보강 요인 사전 개선으로 불필요한 공사비 상승 차단',
        '주요 공종 항목별 수량 산출 적정성 체크 및 설계변경 물량 검증',
        '설계 Spec 확인, 계약단가 검토 및 물가변동(직접공사비) 적용 기준 검증',
        '보유 실적 데이터 기반 간접비 적정성 분석 및 도급변경계약 협상 자문'
      ]
    },
    bim: {
      title: '리모델링 BIM 물량 산출',
      subtitle: '3D BIM 모델링을 기반으로 건축·구조·설비 공종의 정밀 물량을 산출하고 내역 정합성을 검증합니다.',
      tag: 'BIM QUANTITY TAKE-OFF & VERIFICATION',
      heading: '3D 모델 기반 정밀 물량 산출과 객관적인 내역 검증',
      desc: '수량 누락이나 과다 계상을 방지하기 위해 설계도서를 3D BIM으로 구축하여 공종별 정밀 물량을 산출하고, 설계변경 및 VE 검토 시 객관적인 물량 증감 근거를 제공합니다.',
      banner: 'images/hero_03.webp',
      hasPortfolio: false,
      scopeTitle: '리모델링 BIM 물량 산출 핵심 수행 업무',
      scopes: [
        '건축·구조·토목·MEP 3D BIM 모델 구축 및 공종별 정밀 물량 산출',
        '도면과 내역서 간 수량 정합성 교차 검증 및 오차 항목 도출',
        '설계변경·VE 대안 공법 적용에 따른 공종별 물량 증감 비교 분석',
        '증축 신설부와 기존 구조체 접합 구간 간섭(Clash) 사전 검토',
        '공사비 절감(VE)·협상 단계에서 활용 가능한 객관적 수량 근거 자료 작성'
      ]
    },
    scanning: {
      title: '리모델링 3D 스캐닝 현황조사',
      subtitle: '고정밀 3D 레이저 스캐닝으로 기존 공동주택의 골조·지하공간 현황을 실측·조사하여 현장 오차를 파악합니다.',
      tag: '3D LASER SCANNING & STATUS SURVEY',
      heading: '포인트 클라우드 기반 정밀 실측과 도면·현장 간극 해소',
      desc: '준공 후 장기간 경과된 노후 아파트의 실제 수직도·슬래브 레벨·보/기둥·지하주차장 현황을 3D 스캐닝으로 정밀 조사하여 설계도면과 실제 현장 간의 오차를 사전에 규명합니다.',
      banner: 'images/hero_02.webp',
      hasPortfolio: false,
      scopeTitle: '리모델링 3D 스캐닝 현황조사 핵심 수행 업무',
      scopes: [
        '고정밀 3D 레이저 스캐닝을 통한 기존 세대·코어·지하주차장 현황조사',
        '취득 포인트 클라우드(Point Cloud) 기반 현황 도면·역설계 데이터화',
        '기존 골조 수직도, 슬래브 처짐 및 기둥·벽체 위치 오차 분석',
        '준공도면과 실제 시공 상태 비교를 통한 설계·시공 리스크 사전 파악',
        '공사계획수립 및 지하주차장·뜬구조 공법 검토를 위한 기초 실측 자료 제공'
      ]
    }
  };

  /* Strictly 9 corporate projects (2023.03~); excludes prior-employer project and pending-contract bids */
  const projects = [
    {
      id: 1,
      primaryLabel: '리모델링 공사비 절감(VE)',
      categories: ['cost', 'tm'],
      status: '입주 완료',
      statusClass: 'is-done',
      title: '서울 강동구 둔촌 현대1차 (더샵 둔촌포레)',
      location: '서울특별시 강동구 둔촌동 30-4번지 외 1필지',
      scale: '498세대 → 572세대 (일반분양 74세대)',
      period: '2023.05 ~ 2023.11 (2024.10 입주)',
      contractor: '포스코이앤씨',
      scope: '공사비 검증 및 변경계약 협상 자문 (VE)',
      image: 'images/proj_dunchon_after.webp',
      gallery: [
        { src: 'images/proj_dunchon_after.webp', caption: '리모델링 후 — 더샵 둔촌포레 단지 문주' },
        { src: 'images/proj_dunchon_garden.webp', caption: '리모델링 후 — 단지 조경 및 커뮤니티' },
        { src: 'images/proj_dunchon_before.webp', caption: '리모델링 전 — 기존 둔촌 현대1차 전경' }
      ],
      bullets: [
        '시공사 : 포스코이앤씨 (2024년 10월 입주 완료)',
        '공사도급 본계약 금액 : 1,550억 원 (3.3㎡당 518만 원)',
        '공사 중 증액 요청 908억 원(3.3㎡당 810만 원)에 대한 정밀 검토·협상 수행',
        '최종 합의 금액 : 496억 원 (3.3㎡당 668만 원 확정)',
        '2023.12.09 권리변동 변경총회 통과 · 2024.01 공사도급 변경계약 체결'
      ],
      detail:
        '착공 이후 공법 변경 및 공기 연장(29개월 → 38개월) 과정에서 제기된 증액 요청에 대해 공사비 구성 항목과 물량·단가·직접공사비 물가변동 적용 기준을 객관적으로 검증하여 합리적인 최종 변경계약 합의를 이끌어낸 대표 완료 사례입니다.',
      specs: [
        ['위치', '서울 강동구 둔촌동 30-4번지 외 1필지', '좌동', ''],
        ['대지면적', '27,664㎡', '27,673㎡', ''],
        ['건축면적', '4,285.63㎡', '7,299.46㎡', ''],
        ['건폐율', '15.49%', '26.38%', ''],
        ['연면적', '54,048.9㎡', '99,180.32㎡', ''],
        ['용적률', '178%', '243.54%', ''],
        ['건물규모', '지상 14층 (39.4m)', '지상 14층 / 지하 2층 (41.45m)', ''],
        ['세대수', '498세대', '572세대', '일반분양 74세대'],
        ['주차대수', '세대당 0.74대 (지상포함)', '세대당 1.23대 (지상제외)', ''],
        ['분양평형', '29평형', '34평형', ''],
        ['지하주차장', '없음', '지하 2층', '신설']
      ]
    },
    {
      id: 2,
      primaryLabel: '리모델링 기술사업관리',
      categories: ['tm', 'planning'],
      status: '행위허가 완료 · TM 수행 중',
      statusClass: 'is-active',
      title: '서울 강남구 대치 현대1차',
      location: '서울특별시 강남구 대치동 992번지',
      scale: '120세대 → 138세대 (일반분양 18세대) · 3개층 수직증축',
      period: '2023.11 ~ 수행 중',
      scope: '리모델링 기술사업관리(TM), 수직증축·공법 결정, 하부 통로 뜬구조',
      image: 'images/proj_daechi.webp',
      gallery: [
        { src: 'images/proj_daechi.webp', caption: '대치 현대1차 리모델링 조감도' },
        { src: 'images/proj_daechi_test.webp', caption: '기존 파일 성능 확인 시험 계측' },
        { src: 'images/proj_daechi_report.webp', caption: '유관부서 기술 검토내용 회신 보고서' }
      ],
      bullets: [
        '진행단계 : 행위허가 완료 (국내 최초 파일기초 2차 안전성검토 통과)',
        '기존 파일에 대한 정재하시험 특허(제10-2355940호) 기술 연계',
        '3개층 수직증축 (지상 15층/지하 1층 → 지상 18층/지하 3층)',
        '지하주차장 공법 결정 및 흙막이 공법 변경 기술검토',
        '기존 아파트 하부 차량 통행로 확보를 위한 뜬구조 적용'
      ],
      detail:
        '국내 최초로 파일기초 아파트 2차 안전성검토를 통과한 상징적 수직증축 단지입니다. 지하주차장·흙막이 공법 최적화 및 기존 주동 하부 뜬구조 적용, 유관부서 기술검토 대응 등 핵심 기술사업관리(TM)를 수행하고 있습니다.',
      specs: [
        ['위치', '서울 강남구 대치동 992번지', '좌동', ''],
        ['대지면적', '4,847.6㎡', '4,847.6㎡', ''],
        ['건축면적', '1,299.74㎡', '1,617.55㎡', ''],
        ['건폐율', '26.81%', '33.37%', ''],
        ['연면적', '12,585.6㎡', '24,641.8㎡', ''],
        ['용적률', '248.84%', '387.2%', ''],
        ['건물규모', '지상 15층 / 지하 1층', '지상 18층 / 지하 3층', '3개층 수직증축'],
        ['세대수', '120세대', '138세대', '일반분양 18세대'],
        ['주차대수', '세대당 0.45대 (지상포함)', '세대당 1.11대 (지상제외)', ''],
        ['분양평형', '28.66평형', '37평형', ''],
        ['지하주차장', '없음', '지하 2층', '']
      ]
    },
    {
      id: 3,
      primaryLabel: '리모델링 공사계획수립',
      categories: ['planning', 'tm'],
      status: '리모델링허가 완료',
      statusClass: 'is-done',
      title: '서울 서초구 반포 푸르지오',
      location: '서울특별시 서초구',
      scale: '200세대 → 229세대 (29세대 증가)',
      period: '2023.05 ~',
      scope: '지하주차장 뜬구조 검토, 1·2차 공사계획 수립 및 기술사업관리',
      image: 'images/proj_banpo.webp',
      gallery: [
        { src: 'images/proj_banpo.webp', caption: '서초구 반포 푸르지오 리모델링 조감도' }
      ],
      bullets: [
        '진행단계 : 리모델링허가 완료',
        '국내 최초 철골조 아파트 리모델링 추진 단지',
        '아파트 주동과 지하주차장 일체구조로 높은 시공 난이도 대응',
        '지하주차장 뜬구조 공법 검토',
        '공사계획 수립 (1차: 수직증축·뜬구조 적용 / 2차: 수평증축 적용)'
      ],
      detail:
        '철골조 아파트 최초 리모델링이자 아파트와 지하주차장이 일체화된 고난도 현장으로, 지하주차장 뜬구조 검토와 수직·수평증축 대안별 정밀 공사계획 수립을 수행했습니다.'
    },
    {
      id: 4,
      primaryLabel: '리모델링 공사계획수립',
      categories: ['planning', 'tm'],
      status: '시공사 선정 · TM 수행',
      statusClass: 'is-active',
      title: '서울 광진구 상록타워',
      location: '서울특별시 광진구',
      scale: '237세대 → 266세대 (29세대 증가)',
      period: '2023.05 ~ 11 (공사계획 수립) · TM 수행',
      scope: '사전 공사·공정계획 수립 및 조합 기술사업관리',
      image: 'images/proj_sangnok.webp',
      gallery: [
        { src: 'images/proj_sangnok.webp', caption: '광진구 상록타워 리모델링 조감도' }
      ],
      bullets: [
        '진행단계 : 조합설립 후 시공사 선정 완료',
        '공사비 정확성을 높이기 위한 사전 공사·공정계획 수립 완료',
        '아파트 주동과 지하주차장 일체구조 시공성 검토',
        '시공사 수주 단계 공정계획 완료 후 조합 기술사업관리 진행'
      ],
      detail:
        '아파트와 지하주차장이 일체로 구성된 도심지 단지로, 초기 공사비 예측 정확도를 높이기 위한 사전 공사·공정계획 수립과 조합 기술사업관리를 수행했습니다.'
    },
    {
      id: 5,
      primaryLabel: '리모델링 기술사업관리',
      categories: ['tm', 'planning'],
      status: '건축심의 준비 중',
      statusClass: 'is-active',
      title: '성남 분당 매화마을 2단지',
      location: '경기도 성남시 분당구',
      scale: '수평증축 → 수직증축 전환 추진',
      period: '2024.02 ~',
      scope: '수직증축 리모델링 인허가 기술지원 및 공사계획 수립',
      image: 'images/proj_maehwa.webp',
      gallery: [
        { src: 'images/proj_maehwa.webp', caption: '분당 매화마을 2단지 리모델링 조감도' }
      ],
      bullets: [
        '진행단계 : 건축심의 준비 중',
        '수평증축에서 수직증축 방식으로 사업 전략 전환 검토',
        '수직증축을 통한 우수한 조망권 및 일반분양 세대 확보',
        '수직증축 리모델링 인허가 대응 및 공사계획 수립',
        '단지 내 어린이집 매입 없이 사업 추진이 가능한 배치·시공 방안 도출'
      ],
      detail:
        '수평증축에서 수직증축으로 전환하여 사업성과 조망권을 높이고, 어린이집 매입 부담 없이 추진할 수 있는 현실적인 인허가 및 공사계획 대안을 도출했습니다.'
    },
    {
      id: 6,
      primaryLabel: '리모델링 공사계획수립 · VE',
      categories: ['planning', 'cost', 'tm'],
      status: '건축심의 완료',
      statusClass: 'is-done',
      title: '서울 강서구 염창 무학아파트',
      location: '서울특별시 강서구 염창동',
      scale: '1,317세대 대단지',
      period: '2024.12 ~',
      scope: '대단지 시공사 선정 기술사업관리, 공사계획수립 및 토목공사비 절감(VE)',
      image: 'images/proj_yeomchang.webp',
      gallery: [
        { src: 'images/proj_yeomchang.webp', caption: '강서구 염창 무학아파트 리모델링 조감도' }
      ],
      bullets: [
        '진행단계 : 건축심의 완료',
        '시공사 선정을 위한 기술사업관리 수행 (한화건설 발주)',
        '1,317세대 대규모 리모델링 단지 공사계획 수립',
        '암반지형 특성을 반영한 최적 지하주차장 공법 결정',
        '굴토·지하구조 검토를 통한 토목공사비 절감방안 수립'
      ],
      detail:
        '1,317세대 대단지의 지반 여건(암반지형)을 정밀 반영하여 최적의 지하주차장 공법을 선정하고, 토목공사비 절감방안을 포함한 종합 공사계획을 수립했습니다.'
    },
    {
      id: 7,
      primaryLabel: '리모델링 공사비 절감(VE)',
      categories: ['cost', 'tm'],
      status: '공사 중 · TM 수행 중',
      statusClass: 'is-active',
      title: '서울 용산구 이촌동 현대아파트',
      location: '서울특별시 용산구 이촌동',
      scale: '653세대 → 750세대 (97세대 증가)',
      period: '2024.10 ~ 수행 중',
      scope: '리모델링 기술사업관리(TM) 및 공사비 적정성 검토·협상 자문',
      image: 'images/proj_ichon.webp',
      gallery: [
        { src: 'images/proj_ichon.webp', caption: '용산구 이촌동 현대아파트 리모델링 조감도' }
      ],
      bullets: [
        '진행단계 : 현재 공사 진행 중',
        '시공사 : 롯데건설(주)',
        '2024.10 공사비 검증·협상 자문 착수 / 2025.02 리모델링 기술사업관리(TM) 수행',
        '조합 측 의사결정 지원을 위한 공사비 적정성 검토 및 시공 단계 기술자문 진행'
      ],
      detail:
        '용산구 대표 대규모 리모델링 단지로서, 공사 진행 단계에서 조합을 대리하여 객관적인 공사비 적정성 검토·협상 자문 및 기술사업관리(TM) 업무를 수행하고 있습니다.'
    },
    {
      id: 8,
      primaryLabel: '리모델링 기술사업관리',
      categories: ['tm', 'planning', 'cost'],
      status: '사업계획승인 완료 · TM 수행 중',
      statusClass: 'is-active',
      title: '용인 수지 동부아파트',
      location: '경기도 용인시 수지구',
      scale: '612세대 → 687세대 (75세대 증가)',
      period: '2025.04 ~ 수행 중 (2026.01 설계변경 공사비 산출)',
      scope: '이주·착공 기술사업관리, 사전 공사계획 수립, 설계변경 공사비 산출용역',
      image: 'images/proj_suji.webp',
      gallery: [
        { src: 'images/proj_suji.webp', caption: '용인 수지 동부아파트 리모델링 조감도' }
      ],
      bullets: [
        '진행단계 : 사업계획승인 완료',
        '시공사 : 포스코이앤씨(주)',
        '2025.04 이주 및 착공 준비를 위한 리모델링 기술사업관리(TM) 착수',
        '실시설계 적정성 검토 및 사전 공사계획 수립',
        '2026.01 설계변경에 따른 공사비 산출용역 수행'
      ],
      detail:
        '사업계획승인 이후 이주와 착공을 앞두고 실시설계 검토, 사전 공사계획 수립, 설계변경 공사비 산출용역까지 종합적인 착공 대비 기술사업관리를 수행하고 있습니다.'
    },
    {
      id: 9,
      primaryLabel: '리모델링 기술사업관리',
      categories: ['tm'],
      status: '사전자문 통과 · TM 수행 중',
      statusClass: 'is-active',
      title: '서울 강동구 고덕동 배재현대아파트',
      location: '서울특별시 강동구 고덕동',
      scale: '448세대 → 485세대 (37세대 증가)',
      period: '수행 중',
      scope: '수직증축 및 리모델링 기술사업관리(TM)',
      image: 'images/proj_baejae.webp',
      gallery: [
        { src: 'images/proj_baejae.webp', caption: '강동구 고덕동 배재현대아파트 리모델링 조감도' }
      ],
      bullets: [
        '시공사 : 대우건설(주)',
        '서울시 사전자문 및 교통영향평가 통과',
        '수직증축 방식 리모델링 기술사업관리(TM) 수행 중',
        '건축심의 및 전문기관 1차 안전성검토 준비·기술대응'
      ],
      detail:
        '서울시 사전자문과 교통영향평가를 통과한 수직증축 리모델링 단지로, 건축심의와 전문기관 1차 안전성검토 통과를 위한 전반적인 기술사업관리(TM)를 수행하고 있습니다.'
    }
  ];

  const portfolioGrid = document.getElementById('portfolioGrid');
  const bizTabsWrap = document.getElementById('bizCategoryTabs');

  if (portfolioGrid && bizTabsWrap) {
    let activeBiz = 'all';
    let searchKeyword = '';

    const titleEl = document.getElementById('bizMainTitle');
    const subEl = document.getElementById('bizMainSubtitle');
    const bannerEl = document.getElementById('bizCategoryBanner');
    const tagEl = document.getElementById('bizBannerTag');
    const headEl = document.getElementById('bizBannerHeading');
    const descEl = document.getElementById('bizBannerDesc');
    const scopeTitleEl = document.getElementById('bizScopeHeading');
    const scopeListEl = document.getElementById('bizScopeList');
    const toolbarEl = document.getElementById('portfolioToolbar');
    const boardSearchEl = document.getElementById('bizBoardSearch');
    const countEl = document.getElementById('portfolioCount');
    const noteEl = document.getElementById('portfolioNote');
    const searchInput = document.getElementById('bizSearchInput');
    const searchBtn = document.getElementById('bizSearchBtn');

    function renderBusinessView() {
      const catInfo = bizCategories[activeBiz] || bizCategories.all;
      if (titleEl) titleEl.textContent = catInfo.title;
      if (subEl) subEl.textContent = catInfo.subtitle;
      if (bannerEl) bannerEl.style.backgroundImage = "url('" + catInfo.banner + "')";
      if (tagEl) tagEl.textContent = catInfo.tag;
      if (headEl) headEl.textContent = catInfo.heading;
      if (descEl) descEl.textContent = catInfo.desc;
      if (scopeTitleEl) scopeTitleEl.textContent = catInfo.scopeTitle;
      if (scopeListEl) {
        scopeListEl.innerHTML = catInfo.scopes
          .map(function (s) {
            return '<li>' + s + '</li>';
          })
          .join('');
      }

      bizTabsWrap.querySelectorAll('.loc-tab[data-biz]').forEach(function (tab) {
        tab.classList.toggle('is-active', tab.getAttribute('data-biz') === activeBiz);
      });

      if (catInfo.hasPortfolio === false) {
        if (toolbarEl) toolbarEl.hidden = false;
        if (boardSearchEl) boardSearchEl.hidden = true;
        if (countEl) countEl.textContent = '0';
        if (noteEl) noteEl.textContent = '(추후 수행 실적이 업데이트될 예정입니다)';
        portfolioGrid.innerHTML = '';
        portfolioGrid.hidden = true;
        return;
      }

      if (toolbarEl) toolbarEl.hidden = false;
      if (boardSearchEl) boardSearchEl.hidden = false;
      portfolioGrid.hidden = false;

      if (noteEl) {
        noteEl.textContent =
          activeBiz === 'all'
            ? '(2023.03 설립 이후 법인 수행 완료 및 진행 중 단지)'
            : '(해당 핵심 업무가 포함된 법인 수행 단지)';
      }

      const filtered = projects.filter(function (item) {
        const inCat = activeBiz === 'all' || item.categories.indexOf(activeBiz) !== -1;
        if (!inCat) return false;
        if (!searchKeyword) return true;
        const hay = (
          item.title +
          ' ' +
          item.location +
          ' ' +
          item.scale +
          ' ' +
          item.scope +
          ' ' +
          item.status
        ).toLowerCase();
        return hay.indexOf(searchKeyword.toLowerCase()) !== -1;
      });

      if (countEl) countEl.textContent = String(filtered.length);

      if (filtered.length === 0) {
        portfolioGrid.innerHTML =
          '<p style="grid-column:1/-1;text-align:center;padding:48px 0;color:#727885;">검색 조건에 해당하는 수행 실적이 없습니다.</p>';
        return;
      }

      portfolioGrid.innerHTML = filtered
        .map(function (item, idx) {
          var lazyAttr = idx >= 2 ? ' loading="lazy"' : '';
          return (
            '<article class="project-item">' +
            '  <div class="project-header-row">' +
            '    <span class="project-top-rule"></span>' +
            '    <span class="status-badge ' + item.statusClass + '">' + item.status + '</span>' +
            '  </div>' +
            '  <h3 class="project-title">' + item.title + '</h3>' +
            '  <div class="project-card-body">' +
            '    <div class="project-thumb">' +
            '      <img src="' + item.image + '" alt="' + item.title + '"' + lazyAttr + ' decoding="async" />' +
            '    </div>' +
            '    <div>' +
            '      <table class="project-meta-table">' +
            '        <tbody>' +
            '          <tr><th scope="row">위치</th><td>' + item.location + '</td></tr>' +
            '          <tr><th scope="row">규모</th><td>' + item.scale + '</td></tr>' +
            '          <tr><th scope="row">수행시기</th><td>' + item.period + '</td></tr>' +
            '          <tr><th scope="row">주요업무</th><td>' + item.scope + '</td></tr>' +
            '        </tbody>' +
            '      </table>' +
            '      <button type="button" class="btn-view-modal" data-project-id="' + item.id + '">DETAIL VIEW</button>' +
            '    </div>' +
            '  </div>' +
            '</article>'
          );
        })
        .join('');
    }

    function syncBizHash() {
      let hash = window.location.hash.replace('#', '').trim();
      if (hash === 'vertical') hash = 'tm';
      if (hash === 've') hash = 'cost';
      if (hash && bizCategories[hash]) {
        activeBiz = hash;
      } else {
        activeBiz = 'all';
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

    // Project detail lightbox modal
    const projectModal = document.getElementById('projectModal');
    const closeProjectModal = document.getElementById('closeProjectModal');
    const mainImgEl = document.getElementById('modalMainImg');
    const captionEl = document.getElementById('modalImgCaption');
    const thumbsEl = document.getElementById('modalThumbs');
    const bulletsEl = document.getElementById('modalBullets');
    const specWrapEl = document.getElementById('modalSpecWrap');
    const specTableEl = document.getElementById('modalSpecTable');

    function setModalImage(src, caption, title, activeIdx) {
      if (mainImgEl) {
        mainImgEl.src = src;
        mainImgEl.alt = caption || title;
      }
      if (captionEl) captionEl.textContent = caption || '';
      if (thumbsEl) {
        thumbsEl.querySelectorAll('button').forEach(function (b, idx) {
          b.classList.toggle('is-active', idx === activeIdx);
        });
      }
    }

    portfolioGrid.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn-view-modal');
      if (!btn || !projectModal) return;
      const id = Number(btn.getAttribute('data-project-id'));
      const proj = projects.find(function (p) {
        return p.id === id;
      });
      if (!proj) return;

      const gallery = proj.gallery && proj.gallery.length ? proj.gallery : [{ src: proj.image, caption: proj.title }];
      document.getElementById('modalCategoryTag').textContent = proj.primaryLabel;
      const statusBadge = document.getElementById('modalStatusBadge');
      if (statusBadge) {
        statusBadge.textContent = proj.status;
        statusBadge.className = 'status-badge ' + proj.statusClass;
      }
      document.getElementById('modalProjectTitle').textContent = proj.title;
      document.getElementById('modalLocation').textContent = proj.location;
      document.getElementById('modalScale').textContent = proj.scale;
      document.getElementById('modalPeriod').textContent = proj.period;
      document.getElementById('modalScope').textContent = proj.scope;
      document.getElementById('modalDescription').textContent = proj.detail;

      if (bulletsEl) {
        bulletsEl.innerHTML = (proj.bullets || [])
          .map(function (b) {
            return '<li>' + b + '</li>';
          })
          .join('');
      }

      if (thumbsEl) {
        if (gallery.length > 1) {
          thumbsEl.innerHTML = gallery
            .map(function (g, idx) {
              return (
                '<button type="button" class="' + (idx === 0 ? 'is-active' : '') + '" data-g-idx="' + idx + '" aria-label="' + g.caption + '">' +
                '  <img src="' + g.src + '" alt="' + g.caption + '" loading="lazy" decoding="async" />' +
                '</button>'
              );
            })
            .join('');
          thumbsEl.hidden = false;
          thumbsEl.querySelectorAll('button').forEach(function (tb) {
            tb.addEventListener('click', function () {
              const gIdx = Number(tb.getAttribute('data-g-idx'));
              setModalImage(gallery[gIdx].src, gallery[gIdx].caption, proj.title, gIdx);
            });
          });
        } else {
          thumbsEl.innerHTML = '';
          thumbsEl.hidden = true;
        }
      }
      setModalImage(gallery[0].src, gallery[0].caption, proj.title, 0);

      if (specWrapEl && specTableEl) {
        if (proj.specs && proj.specs.length) {
          specTableEl.innerHTML =
            '<thead><tr><th>구분</th><th>리모델링 전</th><th>리모델링 후</th><th>비고</th></tr></thead>' +
            '<tbody>' +
            proj.specs
              .map(function (row) {
                return (
                  '<tr><th>' +
                  row[0] +
                  '</th><td>' +
                  row[1] +
                  '</td><td><strong>' +
                  row[2] +
                  '</strong></td><td>' +
                  row[3] +
                  '</td></tr>'
                );
              })
              .join('') +
            '</tbody>';
          specWrapEl.hidden = false;
        } else {
          specTableEl.innerHTML = '';
          specWrapEl.hidden = true;
        }
      }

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
     6. Image Zoom Modal (about.html Patent & Book Cover)
     ------------------------------------------------------------------------ */
  const zoomModal = document.getElementById('imageZoomModal');
  const zoomImg = document.getElementById('zoomModalImg');
  const zoomCaption = document.getElementById('zoomModalCaption');
  const closeZoomModal = document.getElementById('closeZoomModal');

  if (zoomModal && zoomImg) {
    document.querySelectorAll('.zoom-img-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const src = btn.getAttribute('data-zoom-src');
        const cap = btn.getAttribute('data-zoom-caption') || '';
        zoomImg.src = src;
        zoomImg.alt = cap;
        if (zoomCaption) zoomCaption.textContent = cap;
        zoomModal.classList.add('is-open');
        zoomModal.setAttribute('aria-hidden', 'false');
      });
    });

    function hideZoomModal() {
      zoomModal.classList.remove('is-open');
      zoomModal.setAttribute('aria-hidden', 'true');
    }

    if (closeZoomModal) closeZoomModal.addEventListener('click', hideZoomModal);
    zoomModal.addEventListener('click', function (e) {
      if (e.target === zoomModal) hideZoomModal();
    });
  }

  /* ------------------------------------------------------------------------
     7. PR Page: Press Coverage, Notice Board & Inquiry Form
     ------------------------------------------------------------------------ */
  const pressArticles = [
    {
      id: 1,
      media: '아시아경제',
      date: '2024-03-14',
      reporter: '권현지 기자',
      title: '“분담금 2억 아꼈다”…공사비 인상에도 웃는 리모델링 단지',
      summary:
        '더샵 둔촌포레(둔촌 현대1차) 리모델링 공사비가 3.3㎡당 668만 원 수준으로 확정되었습니다. 시공사 요구 증액안(3.3㎡당 810만 원)을 정밀 검토·협상하여 조합원 부담을 크게 낮춘 사례로 소개되었습니다.',
      image: 'images/proj_dunchon_after.webp',
      content:
        '[아시아경제 2024.03.14 보도 요약]\n\n최근 주택 정비사업의 공사비 인상으로 인한 분쟁이 곳곳에서 발생하는 가운데, 일반분양분을 낀 리모델링 사업이 합리적 대안으로 주목받았습니다.\n\n더샵 둔촌포레(서울 강동구 둔촌 현대1차) 리모델링 사업의 공사비는 당초 3.3㎡당 518만 원(본계약 1,550억 원)에서 시공사가 3.3㎡당 810만 원(908억 원 증액)을 요청했으나, (주)리파인티엠의 공사비 검증 및 변경계약 기술사업관리 용역(2023.05~11)을 거쳐 최종 496억 원 증액, 3.3㎡당 668만 원 수준으로 협상을 완료했습니다.\n\n• 2023년 12월 9일 : 권리변동 변경총회 통과\n• 2024년 1월 : 공사도급 변경계약 체결\n• 2024년 10월 : 입주 완료'
    },
    {
      id: 2,
      media: '하우징헤럴드 · 대표 인터뷰',
      date: '인터뷰',
      reporter: '김병조 기자',
      title: '“리모델링 관건은 지하주차장 확대, 현장·설계 안목 갖춘 전문가 찾아야”',
      summary:
        '현대산업개발 리모델링팀장 출신 이근우 대표가 말하는 리모델링 기술컨설팅의 필요성, 설계도면과 현장의 간극을 줄이는 사전 공사계획서, 그리고 직접공사비 중심의 공사비 검증 사례.',
      image: 'images/ceo_interview.webp',
      content:
        '[하우징헤럴드 = 김병조 기자]\n\n현대산업개발 리모델링팀장 출신 대표가 창업한 리모델링 기술컨설팅 기업 ‘리파인TM’이 컨설팅 시장에 깊숙이 뿌리내리고 있다. 이근우 대표는 “아파트 리모델링사업의 성공 관건은 초기 사업기획과 지하주차장 확대를 얼마나 원만히 해결하느냐에 있다”며 “검증된 전문가로부터 설계도면에 대한 사전 컨설팅을 통해 공기 및 비용 절감을 진행하는 것이 필요하다”고 강조했다.\n\nQ. 리모델링 기술컨설팅이 필요한 이유는 무엇인가?\n30여 년간 현대산업개발에서 재직한 공사현장 및 기술영업직 경험을 살려 아파트 리모델링 사업기획, 수직증축 리모델링 인허가, 지하주차장 확대기술 컨설팅을 수행하고 있다. 많은 조합원이 리모델링을 ‘유사 인테리어’로 생각하지만 이는 극히 일부다. 리모델링의 핵심은 지하주차장 확대와 기존 아파트 구조물의 안정적 구조 확보다.\n\nQ. 성공적인 리모델링을 위해 조합은 사전에 어떤 준비를 해야 하나?\n시공성을 감안한 설계를 마련해 설계도면과 현장의 간극을 최소화해야 한다. 예컨대 설계도면에 CIP 흙막이 공법으로 명시돼 있어도 대지경계선이 협소해 장비 반입이 불가능한 경우가 적지 않다. 벽체 하나가 밀리면 지하주차장, 램프, 건물 벽체가 연달아 영향을 받아 대대적 설계변경과 비용 증가로 이어진다.\n\nQ. 공사계획서와 컨트롤타워가 중요한 이유는?\n조합원 이주 후 착공에 들어가면 시간과의 싸움이다. 시간을 늘리는 변수를 최소화하려면 공사현장 경험과 설계도면 검토 역량을 모두 갖춘 전문가가 공사기획서 작성과 공정 조정을 맡아야 한다.\n\nQ. 공사비 절감 검토 사례를 소개한다면?\n서울 강동구 리모델링조합의 공사비 증액 검토에서, 원자재 상승에 따른 건설공사비지수는 전체 공사비(‘직접공사비+금융비용+이윤’)가 아니라 직접공사비 항목에만 적용해야 함을 바로잡아 3.3㎡당 668만 원으로 합리적 확정을 이끌었다.\n\n출처 : 하우징헤럴드 (www.housingherald.co.kr)'
    },
    {
      id: 3,
      media: '하우징헤럴드 · 전문가 인터뷰',
      date: '인터뷰',
      reporter: '김병조 기자',
      title: '“말뚝 박아 세운 아파트도 수직증축, 이제야 리모델링 시장 제자리 찾았죠”',
      summary:
        '국내 아파트의 90% 이상을 차지하는 파일(말뚝)기초 아파트에서 최초로 대치 현대1차 수직증축 2차 안전성검토 통과를 이끈 의미와 바람직한 리모델링 방향(적정 내력벽 철거)에 대한 인터뷰.',
      image: 'images/ceo_profile.webp',
      content:
        '[하우징헤럴드 = 김병조 기자]\n\n파일기초(말뚝기초) 아파트에 대해서도 수직증축이 가능해졌다. 대치 현대1차 리모델링 현장의 수직증축을 이끌어 국토안전관리원으로부터 2차 안전성검토 통과 결론을 받아냈기 때문이다. 이 과정에서 지하주차장 2층을 철거 없이 지하 3층으로 확대하는 ‘뜬구조 공법’과 주동 엘리베이터 직결 노하우도 함께 쌓아왔다.\n\nQ. 대치 현대1차 수직증축 2차 안전성검토 통과의 의미는?\n말뚝(파일) 기초를 가진 아파트가 수직증축을 하더라도 구조적으로 안전하다는 것을 업계 최초로 국가기관인 국토안전관리원으로부터 구체적 데이터로 증명받은 것이다. 제도만 명문화돼 있던 파일기초 수직증축의 현실 적용 길을 열었다.\n\nQ. 지반기초와 파일기초 아파트의 차이는?\n암반이 건물 바로 아래에서 떠받치는 지반기초와 달리, 일반 흙 지반 위에 지어진 국내 대부분(90% 이상) 아파트는 말뚝(파일)을 암반까지 박아 침하를 막는 파일기초 방식이다. 수직증축 시에는 기존 파일과 보강 파일의 하중 분담 능력을 데이터로 검증하는 것이 핵심이므로, 단지별 기존 기초 상태 점검이 필수적이다.\n\nQ. 바람직한 리모델링 방향은 어떠해야 한다고 보나?\n내력벽 철거 비중이 과도하게 높아지면 안 된다. 기존 내력벽을 50% 이상 철거하면 보수·보강량이 늘어 공사비가 크게 상승한다. 적정 철거량은 30% 수준으로, 리모델링의 본질을 지켜 철거량을 줄이면 보수·보강과 공사비도 함께 절감된다.\n\n출처 : 하우징헤럴드 (www.housingherald.co.kr)'
    }
  ];

  const notices = [
    {
      no: 2,
      title: '(주)리파인티엠 공식 홈페이지 개편 및 본사 주소 안내',
      date: '2026-12-10',
      author: '관리자',
      content:
        '안녕하십니까. 주식회사 리파인티엠(REFINE TM)입니다.\n\n당사의 리모델링 기술사업관리, 리모델링 공사계획수립, 리모델링 공사비 절감(VE), 리모델링 BIM 물량 산출, 리모델링 3D 스캐닝 현황조사 역량과 실제 수행 실적, 리모델링 가이드를 보다 명확하게 전달하고자 공식 홈페이지를 개편하였습니다.\n\n[본사 소재지 안내]\n• 주소 : 서울특별시 강서구 마곡중앙로 59-21 에이스타워2 7층 719호\n• 대표전화 : 010-3899-3847\n\n방문 상담 시 사전에 연락 주시면 원활히 안내해 드리겠습니다. 감사합니다.'
    },
    {
      no: 1,
      title: '(주)리파인티엠 공식 네이버 블로그 운영 안내',
      date: '2026-12-01',
      author: '관리자',
      content:
        '주식회사 리파인티엠은 공식 네이버 블로그를 통해 공동주택 리모델링 제도 동향, 공사비 검증 포인트, 수직·수평증축 기술 이야기와 현장 소식을 공유하고 있습니다.\n\n• 공식 네이버 블로그 : https://blog.naver.com/refinetm\n\n많은 관심과 방문 부탁드립니다.'
    }
  ];

  const noticeModal = document.getElementById('noticeModal');
  const closeNoticeModal = document.getElementById('closeNoticeModal');

  function openArticleModal(opts) {
    if (!noticeModal) return;
    const badgeEl = document.getElementById('noticeModalBadge');
    const titleEl = document.getElementById('noticeModalTitle');
    const metaEl = document.getElementById('noticeModalMeta');
    const imgWrap = document.getElementById('noticeModalImgWrap');
    const imgEl = document.getElementById('noticeModalImg');
    const bodyEl = document.getElementById('noticeModalBody');

    if (badgeEl) badgeEl.textContent = opts.badge || 'NOTICE';
    if (titleEl) titleEl.textContent = opts.title || '';
    if (metaEl) metaEl.textContent = opts.meta || '';
    if (bodyEl) bodyEl.textContent = opts.body || '';
    if (imgWrap && imgEl) {
      if (opts.image) {
        imgEl.src = opts.image;
        imgEl.alt = opts.title || '';
        imgWrap.hidden = false;
      } else {
        imgWrap.hidden = true;
      }
    }

    noticeModal.classList.add('is-open');
    noticeModal.setAttribute('aria-hidden', 'false');
  }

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

  const pressGrid = document.getElementById('pressGrid');
  if (pressGrid) {
    pressGrid.innerHTML = pressArticles
      .map(function (art) {
        return (
          '<article class="press-card">' +
          '  <div class="press-thumb">' +
          '    <img src="' + art.image + '" alt="' + art.title + '" loading="lazy" decoding="async" />' +
          '  </div>' +
          '  <div class="press-body">' +
          '    <div class="press-meta">' +
          '      <span class="press-media">' + art.media + '</span>' +
          '      <span>' + art.date + '</span>' +
          '    </div>' +
          '    <h3>' + art.title + '</h3>' +
          '    <p>' + art.summary + '</p>' +
          '    <button type="button" class="btn-view-modal press-read-btn" data-press-id="' + art.id + '">기사 내용 보기 &rarr;</button>' +
          '  </div>' +
          '</article>'
        );
      })
      .join('');

    pressGrid.addEventListener('click', function (e) {
      const btn = e.target.closest('.press-read-btn');
      if (!btn) return;
      const id = Number(btn.getAttribute('data-press-id'));
      const art = pressArticles.find(function (a) {
        return a.id === id;
      });
      if (!art) return;
      openArticleModal({
        badge: art.media,
        title: art.title,
        meta: art.reporter + (art.date !== '인터뷰' ? '  |  ' + art.date : ''),
        image: art.image,
        body: art.content
      });
    });
  }

  const noticeBody = document.getElementById('noticeTableBody');
  if (noticeBody) {
    const noticeCountEl = document.getElementById('noticeTotalCount');
    const noticeInput = document.getElementById('noticeSearchInput');
    const noticeBtn = document.getElementById('noticeSearchBtn');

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
      if (!btn) return;
      const no = Number(btn.getAttribute('data-notice-no'));
      const item = notices.find(function (n) {
        return n.no === no;
      });
      if (!item) return;

      openArticleModal({
        badge: 'NOTICE',
        title: item.title,
        meta: '작성일 : ' + item.date + '  |  작성자 : ' + item.author,
        body: item.content
      });
    });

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
          '님의 문의 내용이 입력되었습니다. 정적 홈페이지 환경에서는 자동 전송되지 않으므로, 빠른 상담을 원하시면 대표전화(010-3899-3847)로 직접 연락해 주세요.';
      }
      inquiryForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. Floating Scroll-to-Top Button & Escape Key Modal Close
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
