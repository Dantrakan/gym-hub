(() => {
  const STORAGE_KEY = 'plai_recomp_hub_v1';

  const ICON_MOON = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const ICON_SUN = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;

  function localDateKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function todayShortTH() {
    return new Date().toLocaleDateString('th-TH', {
      day: 'numeric',
      month: 'short',
      year: '2-digit'
    });
  }

  function escapeHtml(str) {
    return String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  const defaultState = {
    theme: 'light',
    activeTab: 'overview',
    activeDayId: 'day1',
    phase: 'w1-2',        // 'w1-2' | 'w3+'
    selectedSubs: {},     // { [exId]: 0 | 1 | 2 }
    setLogs: {},          // { [exId]: [{ weight, done }, ...] }
    cardioDone: {},       // { [dayId]: boolean }
    restWalkDone: {},     // { 'w-mon': boolean, 'w-fri': boolean }
    waterGlasses: 0,      // 0..10 (250 ml each = 2.5 L)
    waterDate: localDateKey(),
    proteinToday: 0,
    proteinDate: localDateKey(),
    foodLog: [],          // [{ id, foodId, name, kcal, p, c, f, time }]
    foodLogDate: localDateKey(),
    customFoods: [],      // [{ id, name, kcal, p, c, f, custom: true }]
    favFoodIds: null,     // null => default preset favorites
    measureUnit: 'นิ้ว',
    measureLogs: [],      // [{ id, date, unit, weight, waist, hip, thigh }]
    exercisePRs: {},      // { [exName]: { weight, reps, date } }
    workoutSessions: []   // [{ id, date, dayId, title, cardio }]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const merged = { ...defaultState, ...JSON.parse(raw) };
      const today = localDateKey();
      if (merged.proteinDate !== today) {
        merged.proteinToday = 0;
        merged.proteinDate = today;
      }
      if (merged.waterDate !== today) {
        merged.waterGlasses = 0;
        merged.waterDate = today;
      }
      if (merged.foodLogDate !== today) {
        merged.foodLog = [];
        merged.foodLogDate = today;
      }
      if (!Array.isArray(merged.foodLog)) merged.foodLog = [];
      if (!Array.isArray(merged.customFoods)) merged.customFoods = [];
      return merged;
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();
  const expandedCompleted = new Set();
  let showAllFoods = false;
  let showCustomFoodForm = false;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota
    }
  }

  // ==================== TOAST ====================
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2000);
  }

  // ==================== THEME ====================
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeIcon.innerHTML = theme === 'dark' ? ICON_SUN : ICON_MOON;
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#151313' : '#F9F7F5');
    }
  }

  applyTheme(state.theme);
  themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    saveState();
  });

  // ==================== NAVIGATION ====================
  const allTabBtns = document.querySelectorAll('[data-tab]');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function switchTab(tabId) {
    state.activeTab = tabId;
    saveState();
    allTabBtns.forEach((b) => {
      const active = b.dataset.tab === tabId;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    tabPanels.forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${tabId}`);
    });
    if (tabId === 'guide') renderTracker();
    if (tabId === 'cardio') renderCardio();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  allTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // ==================== REST TIMER + AUDIO + WAKE LOCK ====================
  const timerBar = document.getElementById('timerBar');
  const timerProgressFill = document.getElementById('timerProgressFill');
  const timerLabel = document.getElementById('timerLabel');
  const timerClock = document.getElementById('timerClock');
  const timerMinus15 = document.getElementById('timerMinus15');
  const timerPlus15 = document.getElementById('timerPlus15');
  const timerToggleBtn = document.getElementById('timerToggleBtn');
  const timerCloseBtn = document.getElementById('timerCloseBtn');

  let timerTotal = 1;
  let timerRemaining = 0;
  let timerEndAt = 0;
  let timerRunning = false;
  let timerInterval = null;
  let wakeLockSentinel = null;
  let audioCtx = null;

  function unlockAudio() {
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    } catch {
      // ignore
    }
  }
  document.addEventListener('pointerdown', unlockAudio, { passive: true });

  async function requestWakeLock() {
    try {
      if ('wakeLock' in navigator && !wakeLockSentinel) {
        wakeLockSentinel = await navigator.wakeLock.request('screen');
        wakeLockSentinel.addEventListener('release', () => { wakeLockSentinel = null; });
      }
    } catch {
      // ignore
    }
  }

  function releaseWakeLock() {
    if (wakeLockSentinel) {
      wakeLockSentinel.release().catch(() => {});
      wakeLockSentinel = null;
    }
  }

  function playBeep() {
    try {
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.45);
    } catch {
      // ignore
    }
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function updateTimerUI() {
    timerClock.textContent = formatTime(timerRemaining);
    timerToggleBtn.textContent = timerRunning ? 'หยุด' : 'เดินต่อ';
    if (timerProgressFill) {
      const pct = timerTotal > 0 ? Math.max(0, Math.min(100, (timerRemaining / timerTotal) * 100)) : 0;
      timerProgressFill.style.width = `${pct}%`;
    }
  }

  function tickTimer() {
    if (!timerRunning) return;
    timerRemaining = Math.max(0, Math.ceil((timerEndAt - Date.now()) / 1000));
    if (timerRemaining <= 0) {
      timerRunning = false;
      clearInterval(timerInterval);
      releaseWakeLock();
      timerLabel.textContent = 'หมดเวลาพัก';
      playBeep();
    }
    updateTimerUI();
  }

  function startRestTimer(seconds, label = 'พักระหว่างเซต') {
    clearInterval(timerInterval);
    timerTotal = Math.max(1, seconds);
    timerRemaining = seconds;
    timerEndAt = Date.now() + seconds * 1000;
    timerRunning = true;
    timerLabel.textContent = label;
    timerBar.classList.remove('hidden');
    updateTimerUI();
    requestWakeLock();
    timerInterval = setInterval(tickTimer, 250);
  }

  function adjustTimer(deltaSec) {
    timerRemaining = Math.max(0, timerRemaining + deltaSec);
    if (timerRemaining > timerTotal) timerTotal = timerRemaining;
    if (timerRunning) timerEndAt = Date.now() + timerRemaining * 1000;
    updateTimerUI();
  }

  document.querySelectorAll('[data-quick-timer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      startRestTimer(Number(btn.dataset.quickTimer), `พัก ${btn.textContent}`);
    });
  });

  timerMinus15.addEventListener('click', () => adjustTimer(-15));
  timerPlus15.addEventListener('click', () => adjustTimer(15));
  timerToggleBtn.addEventListener('click', () => {
    if (timerRemaining <= 0) return;
    timerRunning = !timerRunning;
    if (timerRunning) {
      timerEndAt = Date.now() + timerRemaining * 1000;
      clearInterval(timerInterval);
      timerInterval = setInterval(tickTimer, 250);
      requestWakeLock();
    } else {
      clearInterval(timerInterval);
      releaseWakeLock();
    }
    updateTimerUI();
  });

  timerCloseBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timerRunning = false;
    releaseWakeLock();
    timerBar.classList.add('hidden');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      tickTimer();
      if (timerRunning) requestWakeLock();
      const today = localDateKey();
      let rolled = false;
      if (state.proteinDate !== today) { state.proteinToday = 0; state.proteinDate = today; rolled = true; }
      if (state.waterDate !== today) { state.waterGlasses = 0; state.waterDate = today; rolled = true; }
      if (state.foodLogDate !== today) { state.foodLog = []; state.foodLogDate = today; rolled = true; }
      if (rolled) { saveState(); renderNutrition(); }
    }
  });

  // ==================== LIGHTBOX ====================
  const lightboxEl = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxEl.classList.remove('hidden');
  }
  function closeLightbox() { lightboxEl.classList.add('hidden'); }
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxEl.addEventListener('click', (e) => { if (e.target === lightboxEl) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  // ==================== 1. OVERVIEW & INBODY ====================
  function renderOverview() {
    const { profile, inbody, roadmap } = PLAI_DATA;
    const el = document.getElementById('overviewContent');

    const leanBars = inbody.segmentalLean.map((s) => `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${s.part} <span class="muted">(${s.note})</span></span>
          <strong>${s.kg} (${s.pct}%)</strong>
        </div>
        <div class="bar-track"><div class="bar-fill fill-warn" style="width:${Math.min(100, s.pct)}%"></div></div>
      </div>
    `).join('');

    const fatBars = inbody.segmentalFat.map((s) => `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${s.part} ${s.note ? `<span class="muted">— ${s.note}</span>` : ''}</span>
          <strong>${s.kg} (${s.pct}%)</strong>
        </div>
        <div class="bar-track"><div class="bar-fill ${s.highlight ? 'fill-danger' : 'fill-warn'}" style="width:${Math.min(100, (s.pct / 200) * 100)}%"></div></div>
      </div>
    `).join('');

    el.innerHTML = `
      <div class="editorial-hero">
        <div>
          <div class="eyebrow">INBODY 270 BASELINE • ID ${inbody.id}</div>
          <h1>${profile.name} • Body Recomposition</h1>
          <p class="muted">${profile.gender} • อายุ ${profile.age} ปี • สูง ${profile.heightCm} ซม. • ตรวจเมื่อ ${inbody.date}</p>
          <p class="muted" style="margin-top:4px;">${inbody.curveType}</p>
        </div>
        <div class="score-pill">
          <div class="score-num">${inbody.score}<span style="font-size:1rem;color:var(--text-muted)">/100</span></div>
          <div class="score-sub">InBody Score</div>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">น้ำหนัก (Weight)</div><div class="kpi-value">${inbody.weight.val} kg</div><div class="kpi-range">ปกติ ${inbody.weight.range}</div></div>
        <div class="kpi-card is-warn"><div class="kpi-label">กล้ามเนื้อ (SMM)</div><div class="kpi-value">${inbody.smm.val} kg</div><div class="kpi-range">${inbody.smm.range}</div></div>
        <div class="kpi-card is-high"><div class="kpi-label">มวลไขมัน (BFM)</div><div class="kpi-value">${inbody.bfm.val} kg</div><div class="kpi-range">${inbody.bfm.range}</div></div>
        <div class="kpi-card is-high"><div class="kpi-label">เปอร์เซ็นต์ไขมัน (PBF)</div><div class="kpi-value">${inbody.pbf.val}%</div><div class="kpi-range">${inbody.pbf.range}</div></div>
        <div class="kpi-card is-high"><div class="kpi-label">ไขมันช่องท้อง (Visceral)</div><div class="kpi-value">เกรด ${inbody.visceralFat.val}</div><div class="kpi-range">${inbody.visceralFat.range}</div></div>
        <div class="kpi-card is-high"><div class="kpi-label">เอวต่อสะโพก (WHR)</div><div class="kpi-value">${inbody.whr.val}</div><div class="kpi-range">${inbody.whr.range}</div></div>
        <div class="kpi-card is-warn"><div class="kpi-label">เผาผลาญพื้นฐาน (BMR)</div><div class="kpi-value">${inbody.bmr.val.toLocaleString()} kcal</div><div class="kpi-range">${inbody.bmr.range}</div></div>
        <div class="kpi-card is-warn"><div class="kpi-label">มวลไร้ไขมัน (FFM)</div><div class="kpi-value">${inbody.ffm.val} kg</div><div class="kpi-range">BMI ${inbody.bmi.val} • ${inbody.bmi.range}</div></div>
      </div>

      <div class="callout-warn">
        <strong>หมายเหตุสำคัญเกี่ยวกับใบตรวจ InBody:</strong> ${inbody.ignoreNote}
      </div>

      <div class="card">
        <h3>องค์ประกอบร่างกายที่ต้องดูแลเป็นพิเศษ</h3>
        <div class="kpi-grid" style="margin-top:12px;margin-bottom:0;">
          ${inbody.specialCare.map((c) => `
            <div class="kpi-card" style="background:var(--surface-subtle);">
              <div class="kpi-label">${c.label}</div>
              <div class="kpi-value" style="font-size:1.15rem;">${c.val}</div>
              <div class="kpi-range">${c.sub}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="two-col">
        <div class="card">
          <h3>Segmental Lean (กล้ามเนื้อรายส่วน)</h3>
          <p class="muted" style="margin-bottom:12px;">ต่ำกว่าเกณฑ์ทุกส่วน — แขนขวาต่ำกว่าซ้ายเล็กน้อย</p>
          <div class="bar-group">${leanBars}</div>
        </div>
        <div class="card">
          <h3>Segmental Fat (ไขมันรายส่วน)</h3>
          <p class="muted" style="margin-bottom:12px;">สาเหตุหลักของพุงและผิวเปลือกส้มที่ขา</p>
          <div class="bar-group">${fatBars}</div>
          <div class="callout-blush">${inbody.celluliteExplain}</div>
        </div>
      </div>

      <div class="card">
        <div class="eyebrow">2-PHASE ROADMAP • ทำไมไม่ควรลดถึง 48 KG</div>
        <h3>แผนเป้าหมายระยะยาว (2 เฟส)</h3>
        <ul class="clean-list" style="margin-top:8px;">
          ${roadmap.whyNot48.map((w) => `<li>${w}</li>`).join('')}
        </ul>
        <div class="phase-cards">
          ${roadmap.phases.map((p) => `
            <div class="phase-box">
              <h4>${p.phase}</h4>
              <div class="big-w">${p.weight}</div>
              <div class="muted">${p.fat} • ${p.muscle}</div>
              <div class="muted"><strong>${p.pbf}</strong></div>
              <p style="font-size:0.86rem;margin-top:6px;">${p.result}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <h3>ไลฟ์สไตล์และตารางประจำสัปดาห์</h3>
        <ul class="clean-list" style="margin-top:8px;">
          ${profile.lifestyle.map((l) => `<li>${l}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // ==================== 2. WORKOUT TAB ====================
  const phaseBannerEl = document.getElementById('phaseBanner');
  const daySelectorEl = document.getElementById('daySelector');
  const dayHeaderCardEl = document.getElementById('dayHeaderCard');
  const workoutBodyEl = document.getElementById('workoutBody');
  const weeklyVolumeGridEl = document.getElementById('weeklyVolumeGrid');

  function getExerciseSets(ex) {
    if (!state.setLogs[ex.id] || state.setLogs[ex.id].length !== ex.sets) {
      state.setLogs[ex.id] = Array.from({ length: ex.sets }, () => ({ weight: '', done: false }));
    }
    return state.setLogs[ex.id];
  }

  function recordPR(exName, weightVal, repsLabel) {
    const w = parseFloat(weightVal);
    if (!Number.isFinite(w) || w <= 0) return;
    const prev = state.exercisePRs[exName];
    if (!prev || w >= prev.weight) {
      state.exercisePRs[exName] = { weight: w, reps: repsLabel || '—', date: todayShortTH() };
    }
  }

  function renderPhaseBanner() {
    const isIntro = state.phase === 'w1-2';
    phaseBannerEl.innerHTML = `
      <div class="phase-info">
        <strong>${isIntro ? 'เฟสเก็บฟอร์ม (สัปดาห์ที่ 1–2) • RIR 3–4' : 'เฟสพัฒนาจริง (สัปดาห์ที่ 3+) • RIR 1–2'}</strong>
        <span>${isIntro ? 'ใช้น้ำหนักเบา เน้นโฟกัสกล้ามเนื้อและคุมจังหวะผ่อนลง 2–3 วินาที' : 'เข้าโซน RIR 1–2 และทำ Double Progression เพิ่มน้ำหนักเมื่อครบเพดานทุกเซต'}</span>
      </div>
      <div class="seg-switch" role="group" aria-label="เลือกเฟสการฝึก">
        <button class="seg-btn ${isIntro ? 'active' : ''}" data-set-phase="w1-2">สัปดาห์ 1–2</button>
        <button class="seg-btn ${!isIntro ? 'active' : ''}" data-set-phase="w3+">สัปดาห์ 3+</button>
      </div>
    `;
    phaseBannerEl.querySelectorAll('[data-set-phase]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.phase = btn.dataset.setPhase;
        saveState();
        renderWorkout();
      });
    });
  }

  function renderWorkout() {
    renderPhaseBanner();

    daySelectorEl.innerHTML = PLAI_DATA.days.map((d) => {
      const active = d.id === state.activeDayId;
      return `
        <button class="day-btn ${active ? 'active' : ''}" data-day-id="${d.id}" role="tab" aria-selected="${active}">
          <span class="day-short">${d.shortLabel}</span>
          <span class="day-tag">${d.shortSub}</span>
        </button>
      `;
    }).join('');

    daySelectorEl.querySelectorAll('.day-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeDayId = btn.dataset.dayId;
        saveState();
        renderWorkout();
      });
    });

    const day = PLAI_DATA.days.find((d) => d.id === state.activeDayId) || PLAI_DATA.days[0];
    state.activeDayId = day.id;

    if (day.isRest) {
      const walkKey = day.id === 'mon' ? 'w-mon' : 'w-fri';
      const walkDone = Boolean(state.restWalkDone[walkKey]);
      dayHeaderCardEl.innerHTML = '';
      workoutBodyEl.innerHTML = `
        <div class="card">
          <div class="eyebrow">${day.fullDay} • REST DAY</div>
          <h2 style="margin-bottom:6px;">${day.title}</h2>
          <p class="muted" style="margin-bottom:12px;">${day.subtitle}</p>
          <div class="cardio-strip" style="margin-bottom:12px;">
            <span><strong>เป้าหมายเดินเติมก้าว:</strong> ${day.stepsGoal}</span>
            <button id="restWalkToggleBtn" class="btn-sm ${walkDone ? 'btn-primary' : 'btn-ghost'}">${walkDone ? '✓ เดินแล้ว' : 'เสร็จ'}</button>
          </div>
          <ul class="clean-list">
            ${day.notes.map((n) => `<li>${n}</li>`).join('')}
          </ul>
        </div>
      `;
      document.getElementById('restWalkToggleBtn').addEventListener('click', () => {
        state.restWalkDone[walkKey] = !state.restWalkDone[walkKey];
        saveState();
        renderWorkout();
        renderCardio();
      });
    } else {
      let totalSets = 0;
      let doneSets = 0;
      day.exercises.forEach((ex) => {
        const sets = getExerciseSets(ex);
        totalSets += sets.length;
        doneSets += sets.filter((s) => s.done).length;
      });
      const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;
      const isCardioDone = Boolean(state.cardioDone[day.id]);
      const lastSession = state.workoutSessions.find((s) => s.dayId === day.id);
      const lastText = lastSession ? ` • ล่าสุด ${lastSession.date}` : '';

      dayHeaderCardEl.innerHTML = `
        <div class="day-header-card">
          <div class="day-header-top">
            <div>
              <div class="eyebrow">${day.dayTag} • ${day.fullDay}</div>
              <div class="day-title">${day.title}</div>
              <div class="day-meta">${day.focus} • ${day.setsSummary} • ${day.duration}${lastText}</div>
            </div>
            <div class="day-header-actions">
              ${doneSets > 0 || isCardioDone ? `<button id="finishDayBtn" class="btn-secondary btn-sm">บันทึกวันฝึก</button>` : ''}
              <button id="resetDayBtn" class="btn-ghost btn-sm">รีเซ็ต</button>
            </div>
          </div>

          <div class="info-strip"><strong>Warm-up:</strong> ${day.warmup}</div>
          <div class="info-strip"><strong>Tip:</strong> ${day.tip}</div>

          <div class="cardio-strip ${day.noCardio ? 'is-none' : ''}">
            <span><strong>Cardio:</strong> ${day.cardio}</span>
            ${day.noCardio ? '' : `<button id="cardioToggleBtn" class="btn-sm ${isCardioDone ? 'btn-primary' : 'btn-ghost'}">${isCardioDone ? '✓ เสร็จ' : 'เสร็จ'}</button>`}
          </div>

          <div class="progress-row">
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
            <span class="progress-text">${doneSets}/${totalSets} เซต (${pct}%)</span>
          </div>
        </div>
      `;

      const cardioBtn = document.getElementById('cardioToggleBtn');
      if (cardioBtn) {
        cardioBtn.addEventListener('click', () => {
          state.cardioDone[day.id] = !state.cardioDone[day.id];
          saveState();
          renderWorkout();
          renderCardio();
        });
      }

      const finishBtn = document.getElementById('finishDayBtn');
      if (finishBtn) {
        finishBtn.addEventListener('click', () => {
          day.exercises.forEach((ex) => {
            const subIdx = state.selectedSubs[ex.id] || 0;
            const activeName = subIdx === 0 ? ex.name : ex.subs[subIdx - 1].name;
            getExerciseSets(ex).forEach((s) => {
              if (s.weight) recordPR(activeName, s.weight, ex.reps);
              s.done = false;
            });
          });
          state.workoutSessions.unshift({
            id: String(Date.now()),
            date: todayShortTH(),
            dayId: day.id,
            title: `${day.fullDay} (${day.title})`,
            cardio: !day.noCardio && isCardioDone
          });
          state.cardioDone[day.id] = false;
          expandedCompleted.clear();
          const curIdx = PLAI_DATA.days.findIndex((d) => d.id === day.id);
          const nextDay = PLAI_DATA.days[(curIdx + 1) % PLAI_DATA.days.length];
          state.activeDayId = nextDay.id;
          saveState();
          renderWorkout();
          showToast(`บันทึกแล้ว • รอบหน้า ${nextDay.shortLabel}`);
        });
      }

      document.getElementById('resetDayBtn').addEventListener('click', () => {
        if ((doneSets > 0 || isCardioDone) && !confirm('รีเซ็ตเซตที่ติ๊กของวันนี้?')) return;
        day.exercises.forEach((ex) => getExerciseSets(ex).forEach((s) => { s.done = false; }));
        state.cardioDone[day.id] = false;
        saveState();
        renderWorkout();
      });

      const firstIncompleteIdx = day.exercises.findIndex((ex) => !getExerciseSets(ex).every((s) => s.done));

      workoutBodyEl.innerHTML = `<div class="exercise-list">${day.exercises.map((ex, idx) => {
        const subIdx = state.selectedSubs[ex.id] || 0;
        const activeName = subIdx === 0 ? ex.name : ex.subs[subIdx - 1].name;
        const activeImg = subIdx === 0 ? ex.img : ex.subs[subIdx - 1].img;
        const sets = getExerciseSets(ex);
        const allDone = sets.every((s) => s.done);
        const isCurrent = idx === firstIncompleteIdx;
        const rirDisplay = state.phase === 'w1-2' ? 'RIR 3–4 (เก็บฟอร์ม)' : ex.rir;
        const pr = state.exercisePRs[activeName];

        if (allDone && !expandedCompleted.has(ex.id)) {
          const lastW = sets.map((s) => s.weight).filter(Boolean).pop();
          return `
            <article class="exercise-card completed-card collapsed-card" data-expand-ex="${ex.id}">
              <div class="collapsed-row">
                <div class="collapsed-left">
                  <span class="ex-num">✓</span>
                  <div style="min-width:0">
                    <div class="collapsed-name">${activeName}</div>
                    <div class="muted">${ex.muscle} • ${ex.sets} เซต${lastW ? ` • ${lastW} kg` : ''}</div>
                  </div>
                </div>
                <span class="muted" style="font-weight:600;flex-shrink:0;">ดู/แก้</span>
              </div>
            </article>
          `;
        }

        const setsHtml = sets.map((s, sIdx) => `
          <div class="set-row ${s.done ? 'done' : ''}">
            <span class="set-label">เซต ${sIdx + 1}</span>
            <input type="number" inputmode="decimal" step="0.5" min="0" class="set-input" placeholder="น้ำหนัก" value="${s.weight}" data-ex-id="${ex.id}" data-set-idx="${sIdx}" aria-label="น้ำหนักเซต ${sIdx + 1}" />
            <span class="set-unit">kg</span>
            <button class="set-check-btn" data-check-ex="${ex.id}" data-check-set="${sIdx}" data-rest-sec="${ex.restSec}" data-ex-name="${escapeHtml(activeName)}" data-ex-reps="${ex.reps}">${s.done ? '✓ เสร็จ' : 'เสร็จ'}</button>
          </div>
        `).join('');

        return `
          <article class="exercise-card ${allDone ? 'completed-card' : ''} ${isCurrent ? 'current-focus' : ''}">
            <div class="ex-top">
              <div class="ex-top-left">
                <span class="ex-num">${allDone ? '✓' : String(idx + 1).padStart(2, '0')}</span>
                <span class="pill pill-rose">${ex.muscle}</span>
                ${allDone ? `<button type="button" class="pill pill-rose" data-collapse-ex="${ex.id}" style="border:none;cursor:pointer;">✓ เสร็จแล้ว • พับ</button>` : isCurrent ? `<span class="pill">กำลังฝึก</span>` : ''}
              </div>
              <button class="btn-secondary btn-sm start-rest-btn" data-rest-sec="${ex.restSec}" data-ex-name="${escapeHtml(activeName)}">พัก ${ex.restLabel}</button>
            </div>

            <h3 class="ex-name">${activeName}</h3>

            <div class="ex-specs">
              <span class="pill">${ex.sets} × ${ex.reps}</span>
              <span class="pill ${state.phase === 'w1-2' ? 'pill-warn' : ''}">${rirDisplay}</span>
              ${pr ? `<span class="pill pill-sage">PR ${pr.weight} kg</span>` : ''}
            </div>

            <div class="ex-media" data-zoom-src="${activeImg}" data-zoom-title="${escapeHtml(activeName)}">
              <img src="${activeImg}" alt="${escapeHtml(activeName)}" loading="lazy" />
            </div>

            <div class="subs-box">
              <div class="subs-caption">ท่าหลัก & ท่าสำรอง (แตะเพื่อสลับ)</div>
              <div class="subs-panel">
                <button type="button" class="sub-choice ${subIdx === 0 ? 'active' : ''}" data-pick-sub="${ex.id}" data-sub-idx="0">
                  <span class="sub-kicker">ท่าหลัก</span>
                  <span class="sub-title">${ex.name.split('(')[0].trim()}</span>
                </button>
                <button type="button" class="sub-choice ${subIdx === 1 ? 'active' : ''}" data-pick-sub="${ex.id}" data-sub-idx="1">
                  <span class="sub-kicker">สำรอง 1</span>
                  <span class="sub-title">${ex.subs[0].name}</span>
                </button>
                <button type="button" class="sub-choice ${subIdx === 2 ? 'active' : ''}" data-pick-sub="${ex.id}" data-sub-idx="2">
                  <span class="sub-kicker">สำรอง 2</span>
                  <span class="sub-title">${ex.subs[1].name}</span>
                </button>
              </div>
            </div>

            <div class="sets-list">${setsHtml}</div>
          </article>
        `;
      }).join('')}</div>`;

      workoutBodyEl.querySelectorAll('[data-pick-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedSubs[btn.dataset.pickSub] = Number(btn.dataset.subIdx);
          saveState();
          renderWorkout();
        });
      });

      workoutBodyEl.querySelectorAll('.set-input').forEach((input) => {
        input.addEventListener('input', () => {
          state.setLogs[input.dataset.exId][Number(input.dataset.setIdx)].weight = input.value;
          saveState();
        });
        input.addEventListener('change', () => {
          const exId = input.dataset.exId;
          const sIdx = Number(input.dataset.setIdx);
          if (sIdx === 0 && input.value.trim() !== '') {
            let filled = false;
            state.setLogs[exId].forEach((s, i) => {
              if (i > 0 && !s.weight) { s.weight = input.value; filled = true; }
            });
            if (filled) { saveState(); renderWorkout(); }
          }
        });
      });

      workoutBodyEl.querySelectorAll('.set-check-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const exId = btn.dataset.checkEx;
          const sIdx = Number(btn.dataset.checkSet);
          const setObj = state.setLogs[exId][sIdx];
          const wasDone = setObj.done;
          setObj.done = !wasDone;
          if (!wasDone && setObj.weight) recordPR(btn.dataset.exName, setObj.weight, btn.dataset.exReps);
          const justFinished = !wasDone && state.setLogs[exId].every((s) => s.done);
          if (justFinished) expandedCompleted.delete(exId);
          saveState();
          renderWorkout();
          if (!wasDone) startRestTimer(Number(btn.dataset.restSec), `พัก • ${btn.dataset.exName}`);
          if (justFinished) {
            setTimeout(() => {
              const next = workoutBodyEl.querySelector('.current-focus');
              if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 280);
          }
        });
      });

      workoutBodyEl.querySelectorAll('.start-rest-btn').forEach((btn) => {
        btn.addEventListener('click', () => startRestTimer(Number(btn.dataset.restSec), `พัก • ${btn.dataset.exName}`));
      });

      workoutBodyEl.querySelectorAll('.ex-media').forEach((box) => {
        box.addEventListener('click', () => openLightbox(box.dataset.zoomSrc, box.dataset.zoomTitle));
      });

      workoutBodyEl.querySelectorAll('[data-expand-ex]').forEach((card) => {
        card.addEventListener('click', () => { expandedCompleted.add(card.dataset.expandEx); renderWorkout(); });
      });

      workoutBodyEl.querySelectorAll('[data-collapse-ex]').forEach((btn) => {
        btn.addEventListener('click', () => { expandedCompleted.delete(btn.dataset.collapseEx); renderWorkout(); });
      });
    }

    weeklyVolumeGridEl.innerHTML = PLAI_DATA.weeklyVolume.map((v) => `
      <div class="vol-item"><strong>${v.group}</strong><span>${v.detail}</span></div>
    `).join('');
  }

  // ==================== 3. CARDIO & BURN TAB ====================
  function renderCardio() {
    const c = PLAI_DATA.cardioSummary;
    const el = document.getElementById('cardioContent');

    const mapDay = { 'c-day1': 'day1', 'c-day3': 'day3', 'c-day4': 'day4' };

    el.innerHTML = `
      <div class="page-head">
        <div class="eyebrow">ZONE 2 CARDIO & WEEKLY BURN</div>
        <h1>คาดิโอ & แคลอรีเผาผลาญรายสัปดาห์</h1>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">เวลาคาดิโอในยิม</div><div class="kpi-value" style="color:var(--accent)">115–130 น.</div><div class="kpi-range">กระจาย 3 วัน (อ. / พฤ. / ส.)</div></div>
        <div class="kpi-card"><div class="kpi-label">เผาผลาญรวมออกกำลัง</div><div class="kpi-value">1,400–1,650</div><div class="kpi-range">kcal / สัปดาห์ (เวท+คาดิโอ)</div></div>
        <div class="kpi-card"><div class="kpi-label">เฉพาะคาดิโอ Zone 2</div><div class="kpi-value">650–750</div><div class="kpi-range">kcal / สัปดาห์</div></div>
        <div class="kpi-card"><div class="kpi-label">เฉพาะเวท 5 วัน</div><div class="kpi-value">750–900</div><div class="kpi-range">kcal / สัปดาห์ (~150–180/ครั้ง)</div></div>
      </div>

      <div class="card">
        <h3>เช็กลิสต์คาดิโอในยิม (3 วัน/สัปดาห์)</h3>
        <p class="muted" style="margin-bottom:10px;">ชดเชยการเดินวันละ ~3,000 ก้าว และงดคาดิโอวันพุธ–อาทิตย์เพื่อให้ขาฟื้นตัว</p>
        <div class="history-list">
          ${c.schedule.map((item) => {
            const dKey = mapDay[item.id];
            const done = Boolean(state.cardioDone[dKey]);
            return `
              <div class="history-item">
                <div>
                  <strong>${item.day}</strong> <span class="pill pill-rose">${item.duration} • ${item.burn}</span>
                  <div class="muted" style="margin-top:3px;">${item.mode}</div>
                </div>
                <button class="btn-sm ${done ? 'btn-primary' : 'btn-ghost'}" data-toggle-cardio="${dKey}">${done ? '✓ เสร็จแล้ว' : 'เสร็จ'}</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <h3>เดินเติมก้าววันพัก (จันทร์ & ศุกร์)</h3>
        <p class="muted" style="margin-bottom:10px;">เดินชีวิตประจำวัน (~3,000 ก้าว) เผาผลาญ ${c.dailyWalkBurn}</p>
        <div class="history-list">
          ${c.restWalks.map((w) => {
            const done = Boolean(state.restWalkDone[w.id]);
            return `
              <div class="history-item">
                <div>
                  <strong>${w.day}</strong>
                  <div class="muted">${w.goal}</div>
                </div>
                <button class="btn-sm ${done ? 'btn-primary' : 'btn-ghost'}" data-toggle-walk="${w.id}">${done ? '✓ เดินแล้ว' : 'เสร็จ'}</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <h3>ทำไม Zone 2 จึงเหมาะกับปลายที่สุด</h3>
        <p style="font-size:0.92rem;color:var(--text-secondary);margin-top:6px;">${c.benefit}</p>
      </div>
    `;

    el.querySelectorAll('[data-toggle-cardio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.toggleCardio;
        state.cardioDone[k] = !state.cardioDone[k];
        saveState();
        renderCardio();
        renderWorkout();
      });
    });

    el.querySelectorAll('[data-toggle-walk]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.toggleWalk;
        state.restWalkDone[k] = !state.restWalkDone[k];
        saveState();
        renderCardio();
        renderWorkout();
      });
    });
  }

  // ==================== 4. NUTRITION & WATER TAB ====================
  function nowTimeShort() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function getFoodCatalog() {
    return [...(state.customFoods || []), ...(PLAI_DATA.foodPresets || [])];
  }

  function getFavFoodSet() {
    if (Array.isArray(state.favFoodIds)) return new Set(state.favFoodIds);
    return new Set((PLAI_DATA.foodPresets || []).filter((f) => f.fav).map((f) => f.id));
  }

  function toggleFoodFav(foodId) {
    const favs = getFavFoodSet();
    if (favs.has(foodId)) favs.delete(foodId);
    else favs.add(foodId);
    state.favFoodIds = Array.from(favs);
    saveState();
    renderNutrition();
  }

  function addFoodToLog(food) {
    if (!Array.isArray(state.foodLog)) state.foodLog = [];
    state.foodLog.unshift({
      id: `fl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      foodId: food.id || null,
      name: food.name,
      kcal: Math.round(Number(food.kcal) || 0),
      p: Math.round((Number(food.p) || 0) * 10) / 10,
      c: Math.round((Number(food.c) || 0) * 10) / 10,
      f: Math.round((Number(food.f) || 0) * 10) / 10,
      time: nowTimeShort()
    });
    state.foodLogDate = localDateKey();
    saveState();
    renderNutrition();
    showToast(`+${Math.round(Number(food.kcal) || 0)} kcal • โปรตีน ${Math.round((Number(food.p) || 0) * 10) / 10}g`);
  }

  function renderMacroMini(label, eaten, target) {
    const e = Math.round(eaten * 10) / 10;
    const diff = Math.round((target - e) * 10) / 10;
    const pct = target > 0 ? Math.min(100, Math.round((e / target) * 100)) : 0;
    const isOver = e > target;
    const isDone = diff === 0;
    const diffText = isOver ? `เกิน +${Math.abs(diff)}g` : isDone ? 'ครบเป้า ✓' : `ขาด ${diff}g`;
    const diffCls = isOver ? 'is-over' : isDone ? 'is-done' : '';
    return `
      <div class="macro-mini">
        <div class="macro-mini-top">
          <span class="macro-mini-label">${label}</span>
          <span class="macro-mini-val">${e}/${target}g</span>
        </div>
        <div class="macro-mini-track">
          <div class="macro-mini-fill ${isOver ? 'is-over' : ''}" style="width:${pct}%"></div>
        </div>
        <div class="macro-mini-diff ${diffCls}">${diffText}</div>
      </div>
    `;
  }

  function renderFoodRow(food, isFav) {
    return `
      <div class="food-row">
        <button type="button" class="food-add-btn" data-log-food="${escapeHtml(food.id)}">
          <span class="food-info">
            <span class="food-name">+ ${escapeHtml(food.name)}</span>
            <span class="food-macros">P ${food.p}g • C ${food.c}g • F ${food.f}g</span>
          </span>
          <span class="food-kcal-badge">${food.kcal} kcal</span>
        </button>
        <button type="button" class="food-fav-btn ${isFav ? 'is-fav' : ''}" data-fav-food="${escapeHtml(food.id)}" aria-label="รายการโปรด">${isFav ? '♥' : '♡'}</button>
        ${food.custom ? `<button type="button" class="food-del-btn" data-del-custom="${escapeHtml(food.id)}" aria-label="ลบเมนู">×</button>` : ''}
      </div>
    `;
  }

  function renderNutrition() {
    const n = PLAI_DATA.nutrition;
    const targetKcal = n.kcalNum || 1375;
    const targetP = n.proteinNum || 100;
    const targetC = n.carbsNum || 140;
    const targetF = n.fatNum || 45;

    const log = Array.isArray(state.foodLog) ? state.foodLog : [];
    const totals = log.reduce((acc, item) => {
      acc.kcal += Number(item.kcal) || 0;
      acc.p += Number(item.p) || 0;
      acc.c += Number(item.c) || 0;
      acc.f += Number(item.f) || 0;
      return acc;
    }, { kcal: 0, p: 0, c: 0, f: 0 });

    const eatenKcal = Math.round(totals.kcal);
    const kcalDiff = targetKcal - eatenKcal;
    const kcalPct = Math.min(100, Math.round((eatenKcal / targetKcal) * 100));
    const isOverKcal = eatenKcal > targetKcal;
    const isNearKcal = !isOverKcal && eatenKcal >= targetKcal * 0.95;
    const statusCls = isOverKcal ? 'is-over' : isNearKcal ? 'is-warn' : '';
    const statusText = isOverKcal
      ? `เกินเป้า +${Math.abs(kcalDiff).toLocaleString()} kcal`
      : kcalDiff === 0
        ? 'ครบเป้าพอดี ✓'
        : `เหลืออีก ${kcalDiff.toLocaleString()} kcal`;

    const catalog = getFoodCatalog();
    const favSet = getFavFoodSet();
    const favFoods = catalog.filter((f) => favSet.has(f.id));

    const waterLiters = ((state.waterGlasses || 0) * 0.25).toFixed(2);
    const wPct = Math.min(100, Math.round(((state.waterGlasses || 0) / 10) * 100));
    const el = document.getElementById('nutritionContent');

    const glassesHtml = Array.from({ length: 10 }, (_, i) => {
      const filled = i < (state.waterGlasses || 0);
      return `<button type="button" class="glass-btn ${filled ? 'filled' : ''}" data-glass="${i + 1}"><span>${filled ? '●' : '○'}</span><span>${((i + 1) * 0.25).toFixed(2)}L</span></button>`;
    }).join('');

    el.innerHTML = `
      <div class="page-head">
        <div class="eyebrow">NUTRITION & HYDRATION</div>
        <h1>แผนโภชนาการ & นับแคลวันนี้</h1>
      </div>

      <!-- Daily Calorie & Macro Counter -->
      <div class="card">
        <div class="card-header-row">
          <div>
            <h3>นับแคล & มาโครวันนี้</h3>
            <p class="muted">เป้า ${n.targetKcal} kcal • รีเซ็ตอัตโนมัติเที่ยงคืน</p>
          </div>
          <button id="resetFoodLogBtn" class="btn-ghost btn-sm">รีเซ็ตวันนี้</button>
        </div>

        <div class="cal-hero">
          <div class="cal-hero-top">
            <div class="cal-numbers">
              <span class="cal-eaten ${isOverKcal ? 'is-over' : ''}">${eatenKcal.toLocaleString()}</span>
              <span class="cal-target">/ ${targetKcal.toLocaleString()} kcal</span>
            </div>
            <span class="cal-status ${statusCls}">${statusText}</span>
          </div>
          <div class="progress-row">
            <div class="progress-track"><div class="progress-fill ${statusCls}" style="width:${kcalPct}%"></div></div>
            <span class="progress-text">${Math.round((eatenKcal / targetKcal) * 100)}%</span>
          </div>
          <div class="macro-bars-grid">
            ${renderMacroMini('โปรตีน', totals.p, targetP)}
            ${renderMacroMini('คาร์บ', totals.c, targetC)}
            ${renderMacroMini('ไขมัน', totals.f, targetF)}
          </div>
        </div>

        <div class="food-section-head">
          <span class="food-section-title">รายการโปรด ♥ (แตะเพื่อเพิ่มทันที)</span>
          <span class="muted" style="font-size:0.75rem;">${favFoods.length} เมนู</span>
        </div>
        ${favFoods.length
          ? `<div class="food-list">${favFoods.map((f) => renderFoodRow(f, true)).join('')}</div>`
          : `<p class="muted" style="font-size:0.82rem;">ยังไม่มีรายการโปรด — กด ♡ ที่เมนูทั้งหมดหรือเพิ่มเมนูเอง</p>`
        }

        <div class="food-actions-row">
          <button type="button" id="toggleAllFoodsBtn" class="btn-secondary btn-sm">${showAllFoods ? 'ซ่อนเมนูทั้งหมด' : `เมนูทั้งหมด (${catalog.length})`}</button>
          <button type="button" id="toggleCustomFoodBtn" class="btn-primary btn-sm">${showCustomFoodForm ? 'ปิดฟอร์มเพิ่มเมนู' : '+ เพิ่มเมนูเอง'}</button>
        </div>

        <div class="food-drawer ${showCustomFoodForm ? '' : 'hidden'}">
          <form id="customFoodForm" class="custom-food-form">
            <input type="text" id="cfName" placeholder="ชื่อเมนู (เช่น ยำวุ้นเส้นอกไก่)" maxlength="60" required />
            <div class="custom-macro-inputs">
              <input type="number" inputmode="decimal" id="cfKcal" min="0" max="5000" step="1" placeholder="แคลอรี (เว้น=คำนวณเอง)" />
              <input type="number" inputmode="decimal" id="cfP" min="0" max="300" step="0.5" placeholder="โปรตีน (g)" />
              <input type="number" inputmode="decimal" id="cfC" min="0" max="600" step="0.5" placeholder="คาร์บ (g)" />
              <input type="number" inputmode="decimal" id="cfF" min="0" max="200" step="0.5" placeholder="ไขมัน (g)" />
            </div>
            <div class="custom-food-footer">
              <label class="fav-check-label">
                <input type="checkbox" id="cfFav" checked />
                <span>เก็บในรายการโปรด ♥</span>
              </label>
              <button type="submit" class="btn-primary btn-sm">บันทึก & เพิ่มวันนี้</button>
            </div>
          </form>
        </div>

        <div class="food-drawer ${showAllFoods ? '' : 'hidden'}">
          <div class="food-section-head" style="margin-top:0;">
            <span class="food-section-title">เมนูทั้งหมด (กด ♡ เพื่อปักหมุดรายการโปรด)</span>
          </div>
          <div class="food-list">${catalog.map((f) => renderFoodRow(f, favSet.has(f.id))).join('')}</div>
        </div>

        <div class="food-section-head">
          <span class="food-section-title">รายการที่กินวันนี้ (${log.length})</span>
        </div>
        ${log.length
          ? `<div class="food-log-list">${log.map((item) => `
              <div class="food-log-item">
                <div class="food-log-main">
                  <div class="food-log-name">${escapeHtml(item.name)}</div>
                  <div class="food-log-meta">${item.time || ''} • ${item.kcal} kcal • P ${item.p}g / C ${item.c}g / F ${item.f}g</div>
                </div>
                <button type="button" class="food-log-remove" data-remove-log="${escapeHtml(item.id)}" aria-label="ลบรายการ">×</button>
              </div>
            `).join('')}</div>`
          : `<p class="muted" style="font-size:0.82rem;">ยังไม่ได้บันทึกรายการอาหารวันนี้</p>`
        }
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">เป้าหมายพลังงาน</div><div class="kpi-value" style="color:var(--accent)">${n.targetKcal}</div><div class="kpi-range">kcal / วัน (สม่ำเสมอทุกวัน)</div></div>
        <div class="kpi-card"><div class="kpi-label">BMR จริง (InBody)</div><div class="kpi-value">${n.bmr}</div><div class="kpi-range">ห้ามกินต่ำกว่า BMR</div></div>
        <div class="kpi-card"><div class="kpi-label">TDEE รวม</div><div class="kpi-value">${n.tdee}</div><div class="kpi-range">เวท 5 วัน + คาดิโอ + 3,000 ก้าว</div></div>
        <div class="kpi-card"><div class="kpi-label">เป้าน้ำดื่ม</div><div class="kpi-value">2.0–2.5 L</div><div class="kpi-range">ชดเชยน้ำในร่างกาย 26.4 L</div></div>
      </div>

      <div class="callout-warn">${n.deficitNote}</div>

      <div class="card">
        <h3>สัดส่วนสารอาหารต่อวัน (Macros)</h3>
        <div class="history-list">
          ${n.macros.map((m) => `
            <div class="history-item">
              <div><strong>${m.label}</strong><div class="muted">${m.sub}</div></div>
              <span class="pr-weight">${m.val}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Water Mini-Tracker (2.0 - 2.5 L) -->
      <div class="card">
        <div class="card-header-row">
          <div>
            <h3>นับแก้วน้ำวันนี้ (250 ml / แก้ว)</h3>
            <p class="muted">เป้าหมาย 8–10 แก้ว (2.0–2.5 ลิตร/วัน)</p>
          </div>
          <button id="resetWaterBtn" class="btn-ghost btn-sm">รีเซ็ต</button>
        </div>
        <div class="progress-row">
          <strong style="font-family:'Inter',sans-serif;font-size:1.35rem;color:var(--accent);">${waterLiters} L</strong>
          <span class="muted">/ 2.50 L</span>
          <div class="progress-track"><div class="progress-fill" style="width:${wPct}%"></div></div>
          <span class="progress-text">${state.waterGlasses}/10</span>
        </div>
        <div class="water-glasses">${glassesHtml}</div>
      </div>

      <!-- 4 Meals -->
      <div class="card">
        <h3>ตัวอย่าง 4 มื้อหลักต่อวัน (1,350–1,400 kcal | โปรตีน 95–100g)</h3>
        <div class="callout-blush" style="margin-top:8px;margin-bottom:12px;">${n.coupleTip}</div>
        <div class="meal-grid">
          ${n.meals.map((m) => `
            <div class="meal-card">
              <div class="meal-top">
                <strong>${m.title}</strong>
                <span class="pill pill-rose">โปรตีน ${m.protein}</span>
              </div>
              <p class="meal-desc">${m.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Bone & Health Care -->
      <div class="card">
        <h3>การดูแลสุขภาพเสริมจากผล InBody</h3>
        <div class="history-list">
          ${n.healthCare.map((h) => `
            <div class="history-item" style="flex-direction:column;align-items:flex-start;gap:3px;">
              <strong>${h.title}</strong>
              <span class="muted">${h.detail}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    el.querySelectorAll('[data-glass]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nGlass = Number(btn.dataset.glass);
        state.waterGlasses = state.waterGlasses === nGlass ? nGlass - 1 : nGlass;
        state.waterDate = localDateKey();
        saveState();
        renderNutrition();
      });
    });

    document.getElementById('resetWaterBtn').addEventListener('click', () => {
      if (state.waterGlasses > 0 && !confirm('รีเซ็ตแก้วน้ำวันนี้?')) return;
      state.waterGlasses = 0;
      saveState();
      renderNutrition();
    });

    el.querySelectorAll('[data-log-food]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const food = catalog.find((f) => f.id === btn.dataset.logFood);
        if (food) addFoodToLog(food);
      });
    });

    el.querySelectorAll('[data-fav-food]').forEach((btn) => {
      btn.addEventListener('click', () => toggleFoodFav(btn.dataset.favFood));
    });

    el.querySelectorAll('[data-del-custom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delCustom;
        if (!confirm('ลบเมนูนี้ออกจากรายการที่บันทึกไว้?')) return;
        state.customFoods = (state.customFoods || []).filter((f) => f.id !== id);
        if (Array.isArray(state.favFoodIds)) {
          state.favFoodIds = state.favFoodIds.filter((fid) => fid !== id);
        }
        saveState();
        renderNutrition();
      });
    });

    el.querySelectorAll('[data-remove-log]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.removeLog;
        state.foodLog = (state.foodLog || []).filter((item) => item.id !== id);
        saveState();
        renderNutrition();
      });
    });

    document.getElementById('resetFoodLogBtn').addEventListener('click', () => {
      if (log.length > 0 && !confirm('ล้างรายการอาหารทั้งหมดของวันนี้?')) return;
      state.foodLog = [];
      state.foodLogDate = localDateKey();
      saveState();
      renderNutrition();
    });

    document.getElementById('toggleAllFoodsBtn').addEventListener('click', () => {
      showAllFoods = !showAllFoods;
      renderNutrition();
    });

    document.getElementById('toggleCustomFoodBtn').addEventListener('click', () => {
      showCustomFoodForm = !showCustomFoodForm;
      renderNutrition();
    });

    const cfForm = document.getElementById('customFoodForm');
    if (cfForm) {
      cfForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cfName').value.trim();
        if (!name) return;
        const p = parseFloat(document.getElementById('cfP').value) || 0;
        const c = parseFloat(document.getElementById('cfC').value) || 0;
        const f = parseFloat(document.getElementById('cfF').value) || 0;
        const kcalRaw = document.getElementById('cfKcal').value.trim();
        const kcal = kcalRaw !== '' ? (parseFloat(kcalRaw) || 0) : Math.round(p * 4 + c * 4 + f * 9);
        const isFav = document.getElementById('cfFav').checked;

        const newFood = {
          id: `cf_${Date.now()}`,
          name,
          kcal: Math.round(kcal),
          p: Math.round(p * 10) / 10,
          c: Math.round(c * 10) / 10,
          f: Math.round(f * 10) / 10,
          custom: true
        };
        if (!Array.isArray(state.customFoods)) state.customFoods = [];
        state.customFoods.unshift(newFood);
        if (isFav) {
          const favs = getFavFoodSet();
          favs.add(newFood.id);
          state.favFoodIds = Array.from(favs);
        }
        showCustomFoodForm = false;
        addFoodToLog(newFood);
      });
    }
  }

  // ==================== 5. GUIDE & TRACKER TAB ====================
  const trackerSummaryEl = document.getElementById('trackerSummary');
  const measureUnitSelect = document.getElementById('measureUnitSelect');
  const measureChartWrapEl = document.getElementById('measureChartWrap');
  const measureHistoryListEl = document.getElementById('measureHistoryList');
  const prLiftSelect = document.getElementById('prLiftSelect');
  const prListEl = document.getElementById('prList');
  const sessionHistoryListEl = document.getElementById('sessionHistoryList');

  prLiftSelect.innerHTML = PLAI_DATA.keyLifts.map((name) => `<option value="${escapeHtml(name)}">${name}</option>`).join('');

  function convertLen(val, fromU, toU) {
    const n = parseFloat(val);
    if (!Number.isFinite(n)) return null;
    const f = fromU || 'นิ้ว';
    const t = toU || 'นิ้ว';
    if (f === t) return n;
    return f === 'นิ้ว' && t === 'ซม.' ? +(n * 2.54).toFixed(1) : +(n / 2.54).toFixed(1);
  }

  function syncUnitLabels() {
    const u = state.measureUnit || 'นิ้ว';
    measureUnitSelect.value = u;
    document.getElementById('mWaistLabel').textContent = `รอบเอวระดับสะดือ (${u})`;
    document.getElementById('mHipLabel').textContent = `รอบก้น / สะโพก (${u})`;
    document.getElementById('mThighLabel').textContent = `รอบต้นขาจุดกว้างสุด (${u})`;
  }

  measureUnitSelect.addEventListener('change', () => {
    state.measureUnit = measureUnitSelect.value;
    saveState();
    renderTracker();
  });

  function renderTracker() {
    syncUnitLabels();
    const u = state.measureUnit || 'นิ้ว';
    const logs = state.measureLogs || [];
    const latest = logs[0];
    const first = logs[logs.length - 1];

    const wDelta = latest ? +(parseFloat(latest.weight) - PLAI_DATA.inbody.weight.val).toFixed(1) : null;
    const latestWaist = latest ? convertLen(latest.waist, latest.unit, u) : null;
    const firstWaist = first ? convertLen(first.waist, first.unit, u) : null;
    const waistDelta = logs.length > 1 ? +(latestWaist - firstWaist).toFixed(1) : null;

    trackerSummaryEl.innerHTML = `
      <div class="summary-card">
        <div class="summary-label">น้ำหนักล่าสุด</div>
        <div class="summary-val">${latest ? latest.weight : '57.8'}</div>
        <div class="summary-delta ${wDelta !== null && wDelta < 0 ? 'good' : ''}">${wDelta !== null ? `${wDelta > 0 ? '+' : ''}${wDelta} kg` : 'Baseline'}</div>
      </div>
      <div class="summary-card">
        <div class="summary-label">รอบเอว (${u})</div>
        <div class="summary-val">${latestWaist !== null ? latestWaist : '—'}</div>
        <div class="summary-delta ${waistDelta !== null && waistDelta < 0 ? 'good' : ''}">${waistDelta !== null ? `${waistDelta > 0 ? '+' : ''}${waistDelta} ${u}` : 'รอบันทึก'}</div>
      </div>
      <div class="summary-card">
        <div class="summary-label">ฝึกสะสม</div>
        <div class="summary-val">${state.workoutSessions.length}</div>
        <div class="summary-delta">ครั้ง</div>
      </div>
    `;

    // Waist Trend Chart
    const chartLogs = [...logs].reverse().slice(-12);
    if (chartLogs.length < 2) {
      measureChartWrapEl.innerHTML = `<p class="muted">บันทึกอย่างน้อย 2 ครั้งเพื่อดูกราฟแนวโน้มรอบเอว</p>`;
    } else {
      const vals = chartLogs.map((l) => convertLen(l.waist, l.unit, u));
      const minV = Math.min(...vals);
      const maxV = Math.max(...vals);
      const pad = maxV === minV ? 1 : (maxV - minV) * 0.25;
      const yMin = minV - pad;
      const yMax = maxV + pad;
      const W = 420;
      const H = 148;
      const padX = 28;
      const padTop = 24;
      const padBottom = 26;
      const plotW = W - padX * 2;
      const plotH = H - padTop - padBottom;

      const pts = chartLogs.map((l, i) => ({
        x: padX + (i / (chartLogs.length - 1)) * plotW,
        y: padTop + ((yMax - vals[i]) / (yMax - yMin)) * plotH,
        v: vals[i],
        date: l.date
      }));
      const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
      const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${H - padBottom} L ${pts[0].x.toFixed(1)} ${H - padBottom} Z`;

      measureChartWrapEl.innerHTML = `
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}">
          <defs>
            <linearGradient id="roseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          <path d="${areaPath}" fill="url(#roseGrad)"/>
          <path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          ${pts.map((p) => `
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/>
            <text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">${p.v}</text>
            <text x="${p.x.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">${p.date.split(' ').slice(0, 2).join(' ')}</text>
          `).join('')}
        </svg>
      `;
    }

    measureHistoryListEl.innerHTML = logs.length
      ? logs.map((m) => {
          const mu = m.unit || 'นิ้ว';
          const parts = [
            `เอว ${m.waist}`,
            m.hip ? `สะโพก ${m.hip}` : '',
            m.thigh ? `ต้นขา ${m.thigh}` : ''
          ].filter(Boolean).join(' • ');
          return `
            <div class="history-item">
              <div><strong>${m.date}</strong> • ${m.weight} kg<div class="muted">${parts} (${mu})</div></div>
              <button class="btn-ghost btn-sm" data-del-m="${m.id}">ลบ</button>
            </div>
          `;
        }).join('')
      : `<p class="muted">ยังไม่มีบันทึกสัดส่วน</p>`;

    measureHistoryListEl.querySelectorAll('[data-del-m]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!confirm('ลบบันทึกนี้?')) return;
        state.measureLogs = state.measureLogs.filter((m) => m.id !== btn.dataset.delM);
        saveState();
        renderTracker();
      });
    });

    const prEntries = Object.entries(state.exercisePRs || {});
    prListEl.innerHTML = prEntries.length
      ? prEntries.sort((a, b) => b[1].weight - a[1].weight).map(([name, info]) => `
          <div class="pr-item">
            <div><strong>${escapeHtml(name)}</strong><div class="muted">${info.reps} ครั้ง • ${info.date}</div></div>
            <span class="pr-weight">${info.weight} kg</span>
          </div>
        `).join('')
      : `<p class="muted">กรอกน้ำหนักในหน้า Workout หรือเพิ่มด้านบน</p>`;

    sessionHistoryListEl.innerHTML = state.workoutSessions.length
      ? state.workoutSessions.slice(0, 10).map((s) => `
          <div class="history-item">
            <div><strong>${s.date}</strong> <span class="muted">— ${escapeHtml(s.title)}</span></div>
            <div style="display:flex;align-items:center;gap:8px;">
              ${s.cardio ? `<span class="pill pill-rose">Cardio ✓</span>` : ''}
              <button class="btn-ghost btn-sm" data-del-s="${s.id}">ลบ</button>
            </div>
          </div>
        `).join('')
      : `<p class="muted">ยังไม่มีประวัติวันฝึก</p>`;

    sessionHistoryListEl.querySelectorAll('[data-del-s]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!confirm('ลบประวัติวันฝึกนี้?')) return;
        state.workoutSessions = state.workoutSessions.filter((s) => s.id !== btn.dataset.delS);
        saveState();
        renderTracker();
      });
    });
  }

  document.getElementById('measureForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const weight = document.getElementById('mWeight').value.trim();
    const waist = document.getElementById('mWaist').value.trim();
    if (!weight || !waist) return;
    state.measureLogs.unshift({
      id: String(Date.now()),
      date: todayShortTH(),
      unit: state.measureUnit || 'นิ้ว',
      weight: parseFloat(weight).toFixed(1),
      waist,
      hip: document.getElementById('mHip').value.trim(),
      thigh: document.getElementById('mThigh').value.trim()
    });
    saveState();
    e.target.reset();
    renderTracker();
    showToast('บันทึกสัดส่วนแล้ว');
  });

  document.getElementById('manualPrForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const lift = prLiftSelect.value;
    const w = parseFloat(document.getElementById('prWeightInput').value);
    const reps = document.getElementById('prRepsInput').value.trim();
    if (!Number.isFinite(w) || w <= 0) return;
    state.exercisePRs[lift] = { weight: w, reps, date: todayShortTH() };
    saveState();
    e.target.reset();
    renderTracker();
    renderWorkout();
    showToast('บันทึกสถิติแล้ว');
  });

  document.getElementById('exportDataBtn').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `plai-recomp-hub-backup-${localDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('importDataInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (imported && typeof imported === 'object') {
          if (!confirm('นำเข้าข้อมูลจะแทนที่ข้อมูลปัจจุบันทั้งหมด ยืนยันหรือไม่?')) {
            e.target.value = '';
            return;
          }
          state = { ...defaultState, ...imported };
          saveState();
          applyTheme(state.theme);
          renderAll();
          showToast('นำเข้าข้อมูลเรียบร้อย');
        }
      } catch {
        // ignore invalid json
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  function renderAll() {
    renderOverview();
    renderWorkout();
    renderCardio();
    renderNutrition();
    renderTracker();
  }

  renderAll();
  switchTab(state.activeTab || 'overview');

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
