(() => {
  const organs = window.PHARMA_ORGANS || [];
  const drugs = window.PHARMA_DRUGS || [];

  const organMap = new Map(organs.map((o) => [o.id, o]));
  const drugsByOrgan = new Map();
  organs.forEach((o) => drugsByOrgan.set(o.id, []));
  drugs.forEach((d) => {
    if (!drugsByOrgan.has(d.organ)) drugsByOrgan.set(d.organ, []);
    drugsByOrgan.get(d.organ).push(d);
  });

  // Mode Tabs & Views
  const tabAtlas = document.getElementById('tab-atlas');
  const tabQuiz = document.getElementById('tab-quiz');
  const atlasView = document.getElementById('atlas-view');
  const quizView = document.getElementById('quiz-view');
  const searchWrap = document.getElementById('search-wrap');

  // Atlas DOM Elements
  const bodySvg = document.getElementById('body-svg');
  const bodyZoomLayer = document.getElementById('body-zoom-layer');
  const organGroups = Array.from(document.querySelectorAll('.organ-group'));
  const organChipBar = document.getElementById('organ-chip-bar');
  const resetZoomBtn = document.getElementById('reset-zoom-btn');

  const hoverMenu = document.getElementById('hover-menu');
  const hoverOrganDot = document.getElementById('hover-organ-dot');
  const hoverOrganName = document.getElementById('hover-organ-name');
  const hoverOrganCount = document.getElementById('hover-organ-count');
  const hoverOrganSummary = document.getElementById('hover-organ-summary');
  const hoverDrugList = document.getElementById('hover-drug-list');
  const pinBadge = document.getElementById('pin-badge');

  const emptyState = document.getElementById('empty-state');
  const drugDetail = document.getElementById('drug-detail');
  const quickPickChips = document.getElementById('quick-pick-chips');

  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  // Quiz DOM Elements
  const quizScope = document.getElementById('quiz-scope');
  const quizCount = document.getElementById('quiz-count');
  const quizRestartBtn = document.getElementById('quiz-restart-btn');
  const quizProgressText = document.getElementById('quiz-progress-text');
  const quizProgressFill = document.getElementById('quiz-progress-fill');
  const quizScoreEl = document.getElementById('quiz-score');
  const quizStreakEl = document.getElementById('quiz-streak');
  const quizStage = document.getElementById('quiz-stage');
  const quizSummary = document.getElementById('quiz-summary');
  const quizHintBtn = document.getElementById('quiz-hint-btn');
  const quizHintBox = document.getElementById('quiz-hint-box');
  const quizStep1Placeholder = document.getElementById('quiz-step1-placeholder');
  const quizTreats = document.getElementById('quiz-treats');
  const quizMechanism = document.getElementById('quiz-mechanism');
  const quizWarning = document.getElementById('quiz-warning');
  const quizOptions = document.getElementById('quiz-options');
  const quizFeedback = document.getElementById('quiz-feedback');
  const quizNextBtn = document.getElementById('quiz-next-btn');

  // Atlas State
  let currentMode = 'atlas';
  let hoveredOrganId = null;
  let selectedDrugId = null;
  let isMenuHovered = false;
  let isPinned = false;
  let hideTimer = null;

  // Quiz State
  let quizQueue = [];
  let quizIndex = 0;
  let quizTotal = 10;
  let quizScore = 0;
  let quizStreak = 0;
  let quizAnswered = false;
  let quizCurrentDrug = null;
  let quizCurrentChoices = [];
  let quizMissed = [];
  let quizInfinite = false;

  const QUICK_PICK_IDS = [
    'catecholamine-pressors',
    'ace-inhibitors',
    'sacubitril-valsartan',
    'saba-asthma',
    'glp1-gip-agonists',
    'sglt2-inhibitors',
    'pcab',
    'levodopa-carbidopa',
    'doac-xa',
    'pde5-inhibitors',
    'penicillins',
    'immune-checkpoint-inhibitors'
  ];

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // ==================== Mode Switching ====================
  function switchMode(mode) {
    currentMode = mode;
    const isAtlas = mode === 'atlas';
    tabAtlas.classList.toggle('is-active', isAtlas);
    tabQuiz.classList.toggle('is-active', !isAtlas);
    tabAtlas.setAttribute('aria-selected', String(isAtlas));
    tabQuiz.setAttribute('aria-selected', String(!isAtlas));

    atlasView.classList.toggle('hidden', !isAtlas);
    quizView.classList.toggle('hidden', isAtlas);
    searchWrap.classList.toggle('hidden', !isAtlas);

    if (!isAtlas) {
      closeHoverMenu();
      if (!quizCurrentDrug) startQuiz();
    }
  }

  tabAtlas.addEventListener('click', () => switchMode('atlas'));
  tabQuiz.addEventListener('click', () => switchMode('quiz'));

  // ==================== Atlas Interactions ====================
  function clientToSvgPoint(clientX, clientY) {
    const rect = bodySvg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 400;
    const y = ((clientY - rect.top) / rect.height) * 620;
    return { x, y };
  }

  function findNearestOrgan(svgX, svgY) {
    let bestId = null;
    let bestDist = 42;
    for (const organ of organs) {
      const dist = Math.hypot(svgX - organ.anchor.x, svgY - organ.anchor.y);
      if (dist < bestDist) {
        bestDist = dist;
        bestId = organ.id;
      }
    }
    return bestId;
  }

  function positionHoverMenu(clientX, clientY) {
    const pad = 16;
    const menuWidth = 340;
    const menuHeight = Math.min(hoverMenu.offsetHeight || 410, 440);
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let left = clientX + 18;
    if (left + menuWidth + pad > vw) left = clientX - menuWidth - 18;
    if (left < pad) left = pad;

    let top = clientY - 36;
    if (top + menuHeight + pad > vh) top = vh - menuHeight - pad;
    if (top < pad + 56) top = pad + 56;

    hoverMenu.style.left = `${Math.round(left)}px`;
    hoverMenu.style.top = `${Math.round(top)}px`;
  }

  function clearHideTimer() {
    if (hideTimer) {
      clearTimeout(hideTimer);
      hideTimer = null;
    }
  }

  function scheduleHideMenu() {
    if (isPinned) return;
    clearHideTimer();
    hideTimer = setTimeout(() => {
      if (!isMenuHovered && !isPinned) closeHoverMenu();
    }, 240);
  }

  function closeHoverMenu() {
    hoverMenu.classList.add('hidden');
    hoveredOrganId = null;
    isPinned = false;
    pinBadge.classList.add('hidden');
    updateOrganHighlights();
    resetBodyZoom();
  }

  function applyBodyZoom(organId) {
    const organ = organMap.get(organId);
    if (!organ) return;
    bodyZoomLayer.style.transformOrigin = organ.zoomOrigin || '50% 50%';
    bodyZoomLayer.classList.add('is-zoomed');
  }

  function resetBodyZoom() {
    bodyZoomLayer.classList.remove('is-zoomed');
  }

  function updateOrganHighlights() {
    const selectedOrganId = selectedDrugId
      ? (drugs.find((d) => d.id === selectedDrugId) || {}).organ
      : null;

    organGroups.forEach((g) => {
      const id = g.dataset.organ;
      g.classList.toggle('is-hovered', id === hoveredOrganId);
      g.classList.toggle('is-active', id === selectedOrganId);
    });

    organChipBar.querySelectorAll('.organ-chip').forEach((btn) => {
      const id = btn.dataset.organ;
      btn.classList.toggle('is-active', id === hoveredOrganId || id === selectedOrganId);
    });
  }

  function openOrganMenu(organId, clientX, clientY, pin = false) {
    const organ = organMap.get(organId);
    if (!organ) return;

    clearHideTimer();
    const isSameOrgan = hoveredOrganId === organId && !hoverMenu.classList.contains('hidden');
    hoveredOrganId = organId;
    if (pin) isPinned = true;

    pinBadge.classList.toggle('hidden', !isPinned);
    applyBodyZoom(organId);
    updateOrganHighlights();

    if (!isSameOrgan) {
      const list = drugsByOrgan.get(organId) || [];
      hoverOrganDot.style.background = organ.color;
      hoverOrganName.textContent = organ.name;
      hoverOrganCount.textContent = `${list.length}종`;
      hoverOrganSummary.textContent = organ.summary;

      const groups = new Map();
      list.forEach((d) => {
        if (!groups.has(d.category)) groups.set(d.category, []);
        groups.get(d.category).push(d);
      });

      hoverDrugList.innerHTML = '';
      groups.forEach((items, cat) => {
        const catEl = document.createElement('div');
        catEl.className = 'hover-cat-label';
        catEl.textContent = cat;
        hoverDrugList.appendChild(catEl);

        items.forEach((drug) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'hover-drug-item' + (drug.id === selectedDrugId ? ' is-selected' : '');
          btn.innerHTML = `
            <span class="hover-drug-name">${esc(drug.korName)}</span>
            <span class="hover-drug-treat">${esc(drug.name)}</span>
          `;
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            selectDrug(drug.id);
          });
          hoverDrugList.appendChild(btn);
        });
      });

      hoverMenu.classList.remove('hidden');
      positionHoverMenu(clientX, clientY);
    }
  }

  function selectDrug(drugId) {
    const drug = drugs.find((d) => d.id === drugId);
    if (!drug) return;
    selectedDrugId = drugId;

    const organ = organMap.get(drug.organ);
    const siblings = drugsByOrgan.get(drug.organ) || [];
    const sameCatSiblings = siblings.filter((s) => s.category === drug.category);
    const otherCatSiblings = siblings.filter((s) => s.category !== drug.category);

    emptyState.classList.add('hidden');
    drugDetail.classList.remove('hidden');

    drugDetail.innerHTML = `
      <div class="drug-title-block">
        <h2>${esc(drug.name)}</h2>
        <div class="drug-kor-name">${esc(drug.korName)}</div>
      </div>

      <div class="three-step-timeline">
        <div class="step-card">
          <div class="step-card-header">
            <span class="step-num step-num-1">1단계 · 장소</span>
            <span class="step-question">이 약이 몸 어디에서 일하는가?</span>
          </div>
          <div class="detail-badges">
            <button
              type="button"
              class="organ-pill"
              id="detail-organ-btn"
              style="background:${esc(organ.softBg)}; color:${esc(organ.color)};"
              title="해당 부위 확대 보기"
            >
              <span class="organ-chip-dot" style="background:${esc(organ.color)};"></span>
              ${esc(organ.name)}
            </button>
            <span class="category-pill">${esc(drug.category)}</span>
          </div>
        </div>

        <div class="step-arrow" aria-hidden="true">↓</div>

        <div class="step-card">
          <div class="step-card-header">
            <span class="step-num step-num-2">2단계 · 행동</span>
            <span class="step-question">무엇을 열거나 막거나 촉진하는가?</span>
          </div>
          <div class="mechanism-box">${esc(drug.mechanism)}</div>
        </div>

        <div class="step-arrow" aria-hidden="true">↓</div>

        <div class="step-card">
          <div class="step-card-header">
            <span class="step-num step-num-3">3단계 · 결과</span>
            <span class="step-question">어떤 효능과 부작용이 생기는가?</span>
          </div>
          <div class="result-block">
            <div class="result-sub-label">효능 (치료 질환)</div>
            <div class="treat-tags">
              ${drug.treats.map((t) => `<span class="treat-tag">${esc(t)}</span>`).join('')}
            </div>
          </div>
          <div class="warning-box">
            <strong>부작용 · 핵심 주의 포인트</strong>
            ${esc(drug.warning)}
          </div>
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-label">같은 세부 분류 비교 · ${esc(drug.category)} (${sameCatSiblings.length})</div>
        <div class="related-list">
          ${sameCatSiblings
            .map(
              (s) => `
              <button
                type="button"
                class="related-btn ${s.id === drug.id ? 'is-current' : ''}"
                data-drug-id="${esc(s.id)}"
              >${esc(s.korName)}</button>
            `
            )
            .join('')}
        </div>
      </div>

      ${
        otherCatSiblings.length > 0
          ? `
          <details class="other-siblings-details">
            <summary>${esc(organ.name)}의 다른 세부 분류 약물 더 보기 (${otherCatSiblings.length})</summary>
            <div class="related-list" style="margin-top:10px;">
              ${otherCatSiblings
                .map(
                  (s) => `
                  <button
                    type="button"
                    class="related-btn"
                    data-drug-id="${esc(s.id)}"
                  >${esc(s.korName)}</button>
                `
                )
                .join('')}
            </div>
          </details>
        `
          : ''
      }
    `;

    drugDetail.querySelectorAll('.related-btn').forEach((btn) => {
      btn.addEventListener('click', () => selectDrug(btn.dataset.drugId));
    });

    const detailOrganBtn = document.getElementById('detail-organ-btn');
    if (detailOrganBtn) {
      detailOrganBtn.addEventListener('click', () => {
        applyBodyZoom(organ.id);
        hoveredOrganId = organ.id;
        updateOrganHighlights();
      });
    }

    applyBodyZoom(drug.organ);
    updateOrganHighlights();
  }

  function renderOrganChips() {
    organChipBar.innerHTML = '';
    organs.forEach((organ) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'organ-chip';
      btn.dataset.organ = organ.id;
      btn.style.setProperty('--chip-color', organ.color);
      btn.style.setProperty('--chip-bg', organ.softBg);
      btn.innerHTML = `
        <span class="organ-chip-dot" style="background:${esc(organ.color)};"></span>
        ${esc(organ.name)}
      `;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const rect = btn.getBoundingClientRect();
        openOrganMenu(organ.id, rect.left + rect.width / 2, rect.top - 20, true);
      });
      organChipBar.appendChild(btn);
    });
  }

  function renderQuickPicks() {
    quickPickChips.innerHTML = '';
    QUICK_PICK_IDS.forEach((id) => {
      const drug = drugs.find((d) => d.id === id);
      if (!drug) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quick-pick-btn';
      btn.textContent = drug.korName;
      btn.addEventListener('click', () => selectDrug(drug.id));
      quickPickChips.appendChild(btn);
    });
  }

  bodySvg.addEventListener('mousemove', (e) => {
    if (isPinned || isMenuHovered) return;
    const directGroup = e.target.closest('.organ-group');
    let targetOrgan = directGroup ? directGroup.dataset.organ : null;
    if (!targetOrgan) {
      const pt = clientToSvgPoint(e.clientX, e.clientY);
      targetOrgan = findNearestOrgan(pt.x, pt.y);
    }
    if (targetOrgan) {
      openOrganMenu(targetOrgan, e.clientX, e.clientY, false);
    } else {
      scheduleHideMenu();
    }
  });

  bodySvg.addEventListener('mouseleave', () => scheduleHideMenu());

  organGroups.forEach((group) => {
    group.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = group.dataset.organ;
      if (isPinned && hoveredOrganId === id) {
        closeHoverMenu();
      } else {
        openOrganMenu(id, e.clientX, e.clientY, true);
      }
    });
  });

  hoverMenu.addEventListener('mouseenter', () => {
    isMenuHovered = true;
    clearHideTimer();
  });

  hoverMenu.addEventListener('mouseleave', () => {
    isMenuHovered = false;
    scheduleHideMenu();
  });

  document.addEventListener('click', (e) => {
    if (!hoverMenu.contains(e.target) && !e.target.closest('.organ-group') && !e.target.closest('.organ-chip')) {
      if (isPinned) closeHoverMenu();
    }
    if (!e.target.closest('.search-wrap')) {
      searchResults.classList.add('hidden');
    }
  });

  resetZoomBtn.addEventListener('click', () => closeHoverMenu());

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.classList.add('hidden');
      searchResults.innerHTML = '';
      return;
    }

    const matches = drugs.filter((d) => {
      const organ = organMap.get(d.organ);
      const haystack = [
        d.name,
        d.korName,
        d.category,
        d.treats.join(' '),
        d.mechanism,
        d.warning,
        organ ? organ.name : ''
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (matches.length === 0) {
      searchResults.innerHTML = `<div style="padding:12px; font-size:0.84rem; color:#64748b;">검색 결과가 없습니다.</div>`;
    } else {
      searchResults.innerHTML = matches
        .slice(0, 14)
        .map((d) => {
          const organ = organMap.get(d.organ);
          return `
            <button type="button" class="search-result-item" data-drug-id="${esc(d.id)}">
              <div class="search-result-top">
                <span class="search-result-name">${esc(d.name)}</span>
                <span class="search-result-organ" style="background:${esc(organ.softBg)}; color:${esc(organ.color)};">${esc(organ.name)}</span>
              </div>
              <span class="search-result-treats">${esc(d.korName)} · ${esc(d.treats.join(', '))}</span>
            </button>
          `;
        })
        .join('');

      searchResults.querySelectorAll('.search-result-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectDrug(btn.dataset.drugId);
          searchResults.classList.add('hidden');
        });
      });
    }

    searchResults.classList.remove('hidden');
  });

  // ==================== High-Difficulty Quiz Engine ====================
  function initQuizScopeOptions() {
    quizScope.innerHTML = `<option value="all">전체 범위 (${drugs.length}종)</option>`;
    organs.forEach((o) => {
      const count = (drugsByOrgan.get(o.id) || []).length;
      const opt = document.createElement('option');
      opt.value = o.id;
      opt.textContent = `${o.name} (${count}종)`;
      quizScope.appendChild(opt);
    });
  }

  // Mask drug's own names in clues so the prompt doesn't leak the answer
  function maskDrugNames(text, drug) {
    if (!text) return '';
    let result = String(text);

    // Extract candidate tokens (English drug names >= 4 chars, Korean tokens >= 3 chars)
    const rawTokens = [
      ...drug.name.split(/[^A-Za-z0-9가-힣~-]+/),
      ...drug.korName.split(/[^A-Za-z0-9가-힣~-]+/)
    ]
      .map((t) => t.replace(/^~+/, '').trim())
      .filter((t) => {
        if (t.length < 3) return false;
        const stop = new Set([
          '약물', '치료', '치료약', '치료제', '억제', '억제약', '억제제', '효능약', '길항약',
          '차단약', '선택', '비선택', '직접', '간접', '경구', '주사', '전신', '국소', '급성',
          '만성', '복합', '유도체', '제제', '항균약', '항암제', '이뇨약', '당뇨약', '계열',
          'Class', 'class', '1세대', '2세대', '1A', '1B', '1C', '기타', '신약', '표적'
        ]);
        return !stop.has(t);
      })
      .sort((a, b) => b.length - a.length);

    for (const token of rawTokens) {
      const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'gi');
      result = result.replace(regex, '「이 약물」');
    }

    // Collapse repeated masks
    result = result.replace(/(「이 약물」[\s·,/]*){2,}/g, '「이 약물」 ');
    return result;
  }

  // Pick 3 hardest, most similar-acting distractors
  function pickHardDistractors(answerDrug) {
    const answerCatWords = new Set(
      answerDrug.category
        .split(/[\s,/()·-]+/)
        .filter((w) => w.length >= 2)
    );

    const scored = drugs
      .filter((d) => d.id !== answerDrug.id)
      .map((cand) => {
        let score = Math.random() * 14; // slight variety among top-tier peers
        if (cand.quizGroup && cand.quizGroup === answerDrug.quizGroup) score += 100;
        if (cand.organ === answerDrug.organ) score += 48;

        const candCatWords = cand.category.split(/[\s,/()·-]+/);
        for (const w of candCatWords) {
          if (w.length >= 2 && answerCatWords.has(w)) {
            score += 18;
            break;
          }
        }
        return { cand, score };
      })
      .sort((a, b) => b.score - a.score);

    return scored.slice(0, 3).map((x) => x.cand);
  }

  function startQuiz(customPool = null) {
    const scope = quizScope.value || 'all';
    const rawCount = Number(quizCount.value || 10);
    quizInfinite = rawCount >= 999;

    const pool = customPool
      ? customPool.slice()
      : scope === 'all'
      ? drugs.slice()
      : (drugsByOrgan.get(scope) || []).slice();

    if (pool.length === 0) return;

    quizQueue = shuffle(pool);
    quizTotal = quizInfinite ? quizQueue.length : Math.min(rawCount, quizQueue.length);
    quizIndex = 0;
    quizScore = 0;
    quizStreak = 0;
    quizMissed = [];

    quizSummary.classList.add('hidden');
    quizStage.classList.remove('hidden');
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    if (!quizInfinite && quizIndex >= quizTotal) {
      renderQuizSummary();
      return;
    }

    if (quizIndex >= quizQueue.length) {
      quizQueue = shuffle(quizQueue);
      quizIndex = 0;
    }

    quizAnswered = false;
    quizCurrentDrug = quizQueue[quizIndex];
    const distractors = pickHardDistractors(quizCurrentDrug);
    quizCurrentChoices = shuffle([quizCurrentDrug, ...distractors]);

    // Update status bar
    if (quizInfinite) {
      quizProgressText.textContent = `${quizIndex + 1}번 문제`;
      quizProgressFill.style.width = '100%';
    } else {
      quizProgressText.textContent = `${quizIndex + 1} / ${quizTotal}`;
      quizProgressFill.style.width = `${Math.round(((quizIndex + 1) / quizTotal) * 100)}%`;
    }
    quizScoreEl.textContent = String(quizScore);
    quizStreakEl.textContent = String(quizStreak);

    // Hint reset
    const organ = organMap.get(quizCurrentDrug.organ);
    quizHintBox.classList.add('hidden');
    if (quizStep1Placeholder) quizStep1Placeholder.classList.remove('hidden');
    quizHintBox.style.background = organ.softBg;
    quizHintBox.style.color = organ.color;
    quizHintBox.innerHTML = `
      <span class="organ-chip-dot" style="background:${esc(organ.color)};"></span>
      ${esc(organ.name)} · ${esc(quizCurrentDrug.category)}
    `;

    // Masked clues
    quizTreats.textContent = maskDrugNames(quizCurrentDrug.treats.join(' · '), quizCurrentDrug);
    quizMechanism.textContent = maskDrugNames(quizCurrentDrug.mechanism, quizCurrentDrug);
    quizWarning.textContent = maskDrugNames(quizCurrentDrug.warning, quizCurrentDrug);

    // Render 4 choices
    quizOptions.innerHTML = '';
    quizCurrentChoices.forEach((choice, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option-btn';
      btn.dataset.choiceId = choice.id;
      btn.innerHTML = `
        <span class="opt-num">${idx + 1}</span>
        <span class="opt-body">
          <span class="opt-name">${esc(choice.name)}</span>
          <span class="opt-kor">${esc(choice.korName)}</span>
        </span>
      `;
      btn.addEventListener('click', () => handleQuizAnswer(choice.id));
      quizOptions.appendChild(btn);
    });

    quizFeedback.classList.add('hidden');
    quizFeedback.className = 'quiz-feedback hidden';
    quizNextBtn.classList.add('hidden');
  }

  function handleQuizAnswer(choiceId) {
    if (quizAnswered) return;
    quizAnswered = true;

    const isCorrect = choiceId === quizCurrentDrug.id;
    const chosenDrug = drugs.find((d) => d.id === choiceId);
    const organ = organMap.get(quizCurrentDrug.organ);

    if (isCorrect) {
      quizScore += 1;
      quizStreak += 1;
    } else {
      quizStreak = 0;
      if (!quizMissed.some((d) => d.id === quizCurrentDrug.id)) {
        quizMissed.push(quizCurrentDrug);
      }
    }

    quizScoreEl.textContent = String(quizScore);
    quizStreakEl.textContent = String(quizStreak);

    // Highlight buttons
    quizOptions.querySelectorAll('.quiz-option-btn').forEach((btn) => {
      btn.disabled = true;
      const id = btn.dataset.choiceId;
      if (id === quizCurrentDrug.id) btn.classList.add('is-correct');
      else if (id === choiceId && !isCorrect) btn.classList.add('is-wrong');
    });

    // Show hint & detailed comparison feedback
    quizHintBox.classList.remove('hidden');
    if (quizStep1Placeholder) quizStep1Placeholder.classList.add('hidden');
    quizFeedback.className = `quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`;
    quizFeedback.innerHTML = `
      <div>
        <strong>${isCorrect ? '정답입니다!' : '오답입니다.'}</strong>
        정답은 <strong>${esc(quizCurrentDrug.name)}</strong> (${esc(quizCurrentDrug.korName)} · ${esc(organ.name)})입니다.
      </div>
      <div>${esc(quizCurrentDrug.mechanism)}</div>
      ${
        !isCorrect && chosenDrug
          ? `<div class="feedback-compare">
              <strong>선택하신 보기 비교 — ${esc(chosenDrug.korName)}:</strong>
              ${esc(chosenDrug.mechanism)} (적응증: ${esc(chosenDrug.treats.join(', '))})
            </div>`
          : ''
      }
    `;

    quizNextBtn.textContent =
      !quizInfinite && quizIndex + 1 >= quizTotal ? '결과 보기 →' : '다음 문제 →';
    quizNextBtn.classList.remove('hidden');
  }

  function renderQuizSummary() {
    quizStage.classList.add('hidden');
    quizSummary.classList.remove('hidden');

    const pct = quizTotal > 0 ? Math.round((quizScore / quizTotal) * 100) : 0;

    quizSummary.innerHTML = `
      <div class="summary-hero">
        <div class="summary-score">${pct}점 (${quizScore} / ${quizTotal})</div>
        <p style="color:#475569; margin-top:6px;">
          ${pct >= 80 ? '훌륭합니다! 유사 계열 약물 구분을 아주 잘하고 계세요.' : '비슷한 작용의 보기에서 헷갈린 약물들을 아래에서 바로 복습해 보세요.'}
        </p>
      </div>

      <div class="summary-actions">
        <button id="summary-retry-all" class="primary-btn" type="button">새 퀴즈 다시 풀기</button>
        ${
          quizMissed.length > 0
            ? `<button id="summary-retry-missed" class="ghost-btn" type="button">틀린 문제만 다시 풀기 (${quizMissed.length}문제)</button>`
            : ''
        }
        <button id="summary-go-atlas" class="ghost-btn" type="button">인체 아틀라스로 돌아가기</button>
      </div>

      ${
        quizMissed.length > 0
          ? `
          <div>
            <h3 style="font-size:0.95rem; margin-bottom:10px;">틀린 약물 복습 (${quizMissed.length})</h3>
            <div class="missed-list">
              ${quizMissed
                .map(
                  (d) => `
                  <div class="missed-item">
                    <div class="missed-item-title">${esc(d.name)} (${esc(d.korName)})</div>
                    <div class="missed-item-desc"><strong>적응증:</strong> ${esc(d.treats.join(', '))} · <strong>기전:</strong> ${esc(d.mechanism)}</div>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        `
          : ''
      }
    `;

    document.getElementById('summary-retry-all').addEventListener('click', () => startQuiz());
    const retryMissedBtn = document.getElementById('summary-retry-missed');
    if (retryMissedBtn) {
      retryMissedBtn.addEventListener('click', () => startQuiz(quizMissed));
    }
    document.getElementById('summary-go-atlas').addEventListener('click', () => switchMode('atlas'));
  }

  quizHintBtn.addEventListener('click', () => {
    const willShow = quizHintBox.classList.contains('hidden');
    quizHintBox.classList.toggle('hidden', !willShow);
    if (quizStep1Placeholder) quizStep1Placeholder.classList.toggle('hidden', willShow);
  });

  quizNextBtn.addEventListener('click', () => {
    quizIndex += 1;
    renderQuizQuestion();
  });

  quizRestartBtn.addEventListener('click', () => startQuiz());
  quizScope.addEventListener('change', () => startQuiz());
  quizCount.addEventListener('change', () => startQuiz());

  // Global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeHoverMenu();
      searchResults.classList.add('hidden');
      return;
    }

    if (currentMode === 'quiz' && !quizStage.classList.contains('hidden')) {
      if (!quizAnswered && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (quizCurrentChoices[idx]) handleQuizAnswer(quizCurrentChoices[idx].id);
      } else if (quizAnswered && e.key === 'Enter') {
        quizIndex += 1;
        renderQuizQuestion();
      }
    }
  });

  // Initialize
  renderOrganChips();
  renderQuickPicks();
  initQuizScopeOptions();
})();
