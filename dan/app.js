(() => {
  const STORAGE_KEY = 'dan_recomp_hub_v3';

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
    phase: 'w1-2',         // 'w1-2' | 'w3+'
    nutritionOption: 'A',  // 'A' | 'B'
    selectedSubs: {},      // { [exId]: 0 (primary) | 1 (sub1) | 2 (sub2) }
    setLogs: {},           // { [exId]: [{ weight, done }, ...] }
    cardioDone: {},        // { [dayId]: boolean }
    proteinToday: 0,
    proteinDate: localDateKey(),
    foodLogsByDate: {},    // { 'YYYY-MM-DD': [{ id, foodId, name, meal, qty, kcal, p, c, f, time }] }
    customFoods: [],       // [{ id, name, kcal, p, c, f, custom: true }]
    presetOverrides: {},   // { [presetId]: { name, kcal, p, c, f } }
    deletedPresetIds: [],  // [presetId, ...]
    favFoodIds: null,      // null => default preset favorites
    measureUnit: 'นิ้ว',
    weightLogs: [],        // [{ id, date, isoDate, weight }]
    measureLogs: [],       // [{ id, date, unit, waist, chest, arm, thigh }]
    exercisePRs: {},       // { [exName]: { weight, reps, date } }
    workoutSessions: [],   // [{ id, date, dayId, title, cardio }]
    inbodyLogs: []         // [{ id, date, tag, score, weight, smm, bfm, pbf, trunkFat, visceral, whr, bmr, water, minerals }]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      const merged = { ...defaultState, ...parsed };
      const today = localDateKey();
      if (merged.proteinDate !== today) {
        merged.proteinToday = 0;
        merged.proteinDate = today;
      }
      if (!merged.foodLogsByDate || typeof merged.foodLogsByDate !== 'object') {
        merged.foodLogsByDate = {};
      }
      if (Array.isArray(merged.foodLog) && merged.foodLog.length) {
        const dKey = merged.foodLogDate || today;
        if (!Array.isArray(merged.foodLogsByDate[dKey]) || !merged.foodLogsByDate[dKey].length) {
          merged.foodLogsByDate[dKey] = merged.foodLog.map((item) => ({
            meal: 'lunch',
            qty: 1,
            ...item
          }));
        }
        delete merged.foodLog;
      }
      if (!Array.isArray(merged.customFoods)) merged.customFoods = [];
      if (!merged.presetOverrides || typeof merged.presetOverrides !== 'object') merged.presetOverrides = {};
      if (!Array.isArray(merged.deletedPresetIds)) merged.deletedPresetIds = [];
      if (!Array.isArray(merged.inbodyLogs)) merged.inbodyLogs = [];
      return merged;
    } catch {
      return { ...defaultState };
    }
  }

  let state = loadState();
  const openSubs = new Set();
  const expandedCompleted = new Set();
  let calSelectedDate = localDateKey();
  let calSubTab = 'log';      // 'log' | 'menu' | 'week'
  let calMenuSearch = '';
  let calMenuOnlyFav = false;
  let showInbodyForm = false;
  let ibCompareMode = 'first'; // 'first' | 'prev'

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
      themeColorMeta.setAttribute('content', theme === 'dark' ? '#0B1220' : '#12233D');
    }
  }

  applyTheme(state.theme);
  themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(state.theme);
    saveState();
  });

  // ==================== NAVIGATION (DESKTOP + MOBILE) ====================
  const allTabBtns = document.querySelectorAll('[data-tab]');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function switchTab(tabId) {
    const validTab = document.getElementById(`tab-${tabId}`) ? tabId : 'overview';
    state.activeTab = validTab;
    saveState();
    allTabBtns.forEach((b) => {
      const active = b.dataset.tab === validTab;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    tabPanels.forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${validTab}`);
    });
    if (validTab === 'tracker') renderTracker();
    if (validTab === 'calories') renderCalories();
    if (validTab === 'nutrition') renderNutrition();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  allTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      const today = localDateKey();
      if (state.proteinDate !== today) {
        state.proteinToday = 0;
        state.proteinDate = today;
        saveState();
      }
      renderCalories();
      renderNutrition();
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
  function formatDeltaBadge(prevVal, currVal, unit, goodDir = 'up', decimals = 1) {
    const p = Number(prevVal);
    const c = Number(currVal);
    if (!Number.isFinite(p) || !Number.isFinite(c)) return '';
    const rawDiff = c - p;
    const diff = decimals === 0 ? Math.round(rawDiff) : Number(rawDiff.toFixed(decimals));
    if (diff === 0) return `<span class="ib-delta-badge">คงที่</span>`;
    const sign = diff > 0 ? '+' : '';
    let cls = '';
    if (goodDir === 'up') cls = diff > 0 ? 'is-good' : 'is-bad';
    else if (goodDir === 'down') cls = diff < 0 ? 'is-good' : 'is-bad';
    return `<span class="ib-delta-badge ${cls}">${sign}${diff}${unit}</span>`;
  }

  function renderOverview() {
    const { profile, inbody, roadmap } = HUB_DATA;
    const el = document.getElementById('overviewContent');

    const allScans = [...(HUB_DATA.inbodyHistory || []), ...(state.inbodyLogs || [])];
    const latest = allScans[allScans.length - 1] || {};
    const base = (ibCompareMode === 'prev' && allScans.length >= 2)
      ? allScans[allScans.length - 2]
      : (allScans[0] || latest);

    const leanBars = inbody.segmentalLean.map((s) => `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${s.part} <span class="muted">(${s.note})</span></span>
          <strong>${s.kg} (${s.pct}%)</strong>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, s.pct)}%"></div></div>
      </div>
    `).join('');

    const fatBars = inbody.segmentalFat.map((s) => `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${s.part} ${s.note ? `<span class="muted">— ${s.note}</span>` : ''}</span>
          <strong>${s.kg} (${s.pct}%)</strong>
        </div>
        <div class="bar-track"><div class="bar-fill ${s.highlight ? 'fill-danger' : 'fill-warn'}" style="width:${Math.min(100, (s.pct / 250) * 100)}%"></div></div>
      </div>
    `).join('');

    const deltaItems = [
      { label: 'คะแนน InBody', b: base.score, c: latest.score, u: '', dir: 'up', dec: 0 },
      { label: 'กล้ามเนื้อ (SMM)', b: base.smm, c: latest.smm, u: ' kg', dir: 'up', dec: 1 },
      { label: 'มวลไขมัน (BFM)', b: base.bfm, c: latest.bfm, u: ' kg', dir: 'down', dec: 1 },
      { label: '% ไขมัน (PBF)', b: base.pbf, c: latest.pbf, u: '%', dir: 'down', dec: 1 },
      { label: 'ไขมันพุง (Trunk)', b: base.trunkFat, c: latest.trunkFat, u: ' kg', dir: 'down', dec: 1 },
      { label: 'น้ำในตัว (TBW)', b: base.water, c: latest.water, u: ' L', dir: 'up', dec: 1 },
      { label: 'เผาผลาญ (BMR)', b: base.bmr, c: latest.bmr, u: '', dir: 'up', dec: 0 },
      { label: 'น้ำหนักตัว', b: base.weight, c: latest.weight, u: ' kg', dir: 'neutral', dec: 1 }
    ];

    const compareCardHtml = `
      <div class="card">
        <div class="card-header-row">
          <div>
            <div class="eyebrow">INBODY PROGRESS COMPARISON</div>
            <h3>เปรียบเทียบพัฒนาการ InBody (${escapeHtml(base.date)} → ${escapeHtml(latest.date)})</h3>
            <p class="muted">บันทึกไว้แล้ว ${allScans.length} ครั้ง • สีเขียว = ดีขึ้นตามเป้าหมาย</p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${allScans.length > 2 ? `
              <button type="button" class="btn-sm ${ibCompareMode === 'first' ? 'btn-secondary' : 'btn-ghost'}" data-ib-mode="first">เทียบวันแรก</button>
              <button type="button" class="btn-sm ${ibCompareMode === 'prev' ? 'btn-secondary' : 'btn-ghost'}" data-ib-mode="prev">เทียบครั้งก่อน</button>
            ` : ''}
            <button type="button" id="toggleIbFormBtn" class="btn-primary btn-sm">${showInbodyForm ? 'ปิดฟอร์ม' : '+ บันทึกรอบใหม่'}</button>
          </div>
        </div>

        <div class="food-drawer ${showInbodyForm ? '' : 'hidden'}" style="margin-bottom:14px;">
          <form id="inbodyLogForm" class="custom-food-form">
            <div class="ib-form-grid">
              <div><label class="modal-field-label">วันที่ตรวจ</label><input type="text" id="ibDate" value="${todayShortTH()}" placeholder="เช่น 20 ม.ค. 2027" required /></div>
              <div><label class="modal-field-label">หมายเหตุ / สัปดาห์</label><input type="text" id="ibTag" placeholder="เช่น ครบ 1 เดือน" /></div>
              <div><label class="modal-field-label">คะแนน InBody</label><input type="number" inputmode="numeric" id="ibScore" step="1" placeholder="71" required /></div>
              <div><label class="modal-field-label">น้ำหนัก (kg)</label><input type="number" inputmode="decimal" id="ibWeight" step="0.1" placeholder="78.3" required /></div>
              <div><label class="modal-field-label">กล้ามเนื้อ SMM (kg)</label><input type="number" inputmode="decimal" id="ibSmm" step="0.1" placeholder="33.7" required /></div>
              <div><label class="modal-field-label">มวลไขมัน BFM (kg)</label><input type="number" inputmode="decimal" id="ibBfm" step="0.1" placeholder="18.6" required /></div>
              <div><label class="modal-field-label">% ไขมัน PBF (%)</label><input type="number" inputmode="decimal" id="ibPbf" step="0.1" placeholder="23.8" required /></div>
              <div><label class="modal-field-label">ไขมันพุง Trunk (kg)</label><input type="number" inputmode="decimal" id="ibTrunk" step="0.1" placeholder="10.2" /></div>
              <div><label class="modal-field-label">น้ำในตัว TBW (L)</label><input type="number" inputmode="decimal" id="ibWater" step="0.1" placeholder="43.8" /></div>
              <div><label class="modal-field-label">เผาผลาญ BMR (kcal)</label><input type="number" inputmode="numeric" id="ibBmr" step="1" placeholder="1659" /></div>
              <div><label class="modal-field-label">ไขมันช่องท้อง (เกรด)</label><input type="number" inputmode="numeric" id="ibVisceral" step="1" placeholder="8" /></div>
              <div><label class="modal-field-label">เอวต่อสะโพก (WHR)</label><input type="number" inputmode="decimal" id="ibWhr" step="0.01" placeholder="0.96" /></div>
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:8px;">
              <button type="submit" class="btn-primary btn-sm">บันทึกผล InBody</button>
            </div>
          </form>
        </div>

        <div class="ib-delta-grid">
          ${deltaItems.map((d) => {
            const hasBoth = Number.isFinite(Number(d.b)) && Number.isFinite(Number(d.c));
            return `
              <div class="ib-delta-box">
                <div class="ib-delta-top">
                  <span class="ib-delta-label">${d.label}</span>
                  ${hasBoth ? formatDeltaBadge(d.b, d.c, d.u, d.dir, d.dec) : ''}
                </div>
                <div class="ib-delta-vals">
                  <span class="ib-val-old">${d.b ?? '—'}</span>
                  <span class="ib-val-arrow">→</span>
                  <strong class="ib-val-new">${d.c ?? '—'}${d.u}</strong>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="food-section-head" style="margin-top:16px;">
          <span class="food-section-title">ประวัติผลตรวจ InBody ทั้งหมด (${allScans.length} ครั้ง)</span>
        </div>
        <div class="ledger-list">
          ${[...allScans].reverse().map((s, idx) => `
            <div class="ib-scan-row ${idx === 0 ? 'is-latest' : ''}">
              <div class="ib-scan-head">
                <div>
                  <strong>${escapeHtml(s.date)}</strong>
                  ${s.tag ? `<span class="pill ${idx === 0 ? 'pill-sage' : ''}" style="margin-left:6px;">${escapeHtml(s.tag)}</span>` : ''}
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="ledger-kcal">Score ${s.score}</span>
                  ${!s.builtIn ? `<button type="button" class="icon-mini-btn is-del" data-del-ib="${escapeHtml(s.id)}" aria-label="ลบ">×</button>` : ''}
                </div>
              </div>
              <div class="ib-scan-metrics">
                <span class="macro-chip">นน. ${s.weight} kg</span>
                <span class="macro-chip">กล้าม ${s.smm} kg</span>
                <span class="macro-chip">ไขมัน ${s.bfm} kg (${s.pbf}%)</span>
                ${s.trunkFat ? `<span class="macro-chip">พุง ${s.trunkFat} kg</span>` : ''}
                ${s.water ? `<span class="macro-chip">น้ำ ${s.water} L</span>` : ''}
                ${s.bmr ? `<span class="macro-chip">BMR ${s.bmr}</span>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    el.innerHTML = `
      <div class="editorial-hero">
        <div>
          <div class="eyebrow">INBODY 270 LATEST • ID ${inbody.id}</div>
          <h1>${profile.name} • Body Recomposition</h1>
          <p class="muted">${profile.gender} • อายุ ${profile.age} ปี • สูง ${profile.heightCm} ซม. • อกตั้งต้น ~${profile.baselineChestIn}" / เอว ~${profile.baselineWaistIn}"</p>
          <p class="muted" style="margin-top:4px;">อัปเดตล่าสุด ${escapeHtml(latest.date || inbody.date)} • ${inbody.curveType}</p>
        </div>
        <div class="score-pill">
          <div class="score-num">${latest.score ?? inbody.score}<span style="font-size:1rem;opacity:0.7">/100</span></div>
          <div class="score-sub">InBody Score</div>
        </div>
      </div>

      <!-- Key Metrics -->
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">น้ำหนัก (Weight)</div>
          <div class="kpi-value">${latest.weight ?? inbody.weight.val} kg</div>
          <div class="kpi-range">ปกติ ${inbody.weight.range}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">กล้ามเนื้อโครงร่าง (SMM)</div>
          <div class="kpi-value">${latest.smm ?? inbody.smm.val} kg</div>
          <div class="kpi-range">เกณฑ์ ${inbody.smm.range}</div>
        </div>
        <div class="kpi-card is-high">
          <div class="kpi-label">มวลไขมัน (BFM)</div>
          <div class="kpi-value">${latest.bfm ?? inbody.bfm.val} kg</div>
          <div class="kpi-range">เกณฑ์ปกติ ${inbody.bfm.range}</div>
        </div>
        <div class="kpi-card is-high">
          <div class="kpi-label">เปอร์เซ็นต์ไขมัน (PBF)</div>
          <div class="kpi-value">${latest.pbf ?? inbody.pbf.val}%</div>
          <div class="kpi-range">ปกติ ${inbody.pbf.range}</div>
        </div>
        <div class="kpi-card is-warn">
          <div class="kpi-label">ไขมันช่องท้อง (Visceral)</div>
          <div class="kpi-value">เกรด ${latest.visceral ?? inbody.visceralFat.val}</div>
          <div class="kpi-range">${inbody.visceralFat.range}</div>
        </div>
        <div class="kpi-card is-high">
          <div class="kpi-label">เอวต่อสะโพก (WHR)</div>
          <div class="kpi-value">${latest.whr ?? inbody.whr.val}</div>
          <div class="kpi-range">ปกติ ${inbody.whr.range}</div>
        </div>
        <div class="kpi-card is-warn">
          <div class="kpi-label">เผาผลาญพื้นฐาน (BMR)</div>
          <div class="kpi-value">${(latest.bmr ?? inbody.bmr.val).toLocaleString()} kcal</div>
          <div class="kpi-range">เกณฑ์ ${inbody.bmr.range}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">น้ำในร่างกาย (TBW)</div>
          <div class="kpi-value">${latest.water ?? inbody.water.val} L</div>
          <div class="kpi-range">เกณฑ์ ${inbody.water.range} L</div>
        </div>
      </div>

      ${compareCardHtml}

      <!-- Muscle-Fat C-Curve + Other Composition -->
      <div class="two-col">
        <div class="card">
          <h3>Muscle–Fat Analysis (20 ธ.ค. 2026)</h3>
          <p class="muted" style="margin-bottom:14px;">กล้ามเนื้อขยับขึ้น +1.1 kg และไขมันลดลง -1.0 kg จากวันแรก</p>
          <div class="bar-group">
            <div class="bar-row">
              <div class="bar-meta"><span>Weight</span><strong>78.3 kg (110%)</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:70%"></div></div>
            </div>
            <div class="bar-row">
              <div class="bar-meta"><span>SMM (กล้ามเนื้อ)</span><strong>33.7 kg (98% • +1.1 kg)</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:62%"></div></div>
            </div>
            <div class="bar-row">
              <div class="bar-meta"><span>BFM (ไขมัน)</span><strong>18.6 kg (144% • -1.0 kg)</strong></div>
              <div class="bar-track"><div class="bar-fill fill-danger" style="width:82%"></div></div>
            </div>
          </div>
        </div>

        <div class="card">
          <h3>องค์ประกอบร่างกายอื่น & คำแนะนำใบ InBody</h3>
          <div class="mini-kv-grid" style="margin-top:10px;">
            <div class="mini-kv"><span>น้ำในร่างกาย</span><strong>43.8 L (+1.4 L)</strong></div>
            <div class="mini-kv"><span>โปรตีนในร่างกาย</span><strong>11.8 kg (+0.4 kg)</strong></div>
            <div class="mini-kv"><span>แร่ธาตุ</span><strong>4.11 kg (+0.11 kg)</strong></div>
            <div class="mini-kv"><span>ดัชนีกล้ามเนื้อ (SMI)</span><strong>8.0 kg/m² (+0.2)</strong></div>
            <div class="mini-kv"><span>เป้าใบ InBody</span><strong>${inbody.inbodyAdvice.targetWeight}</strong></div>
            <div class="mini-kv"><span>ปรับไขมัน / กล้าม</span><strong>${inbody.inbodyAdvice.fatControl} / ${inbody.inbodyAdvice.muscleControl}</strong></div>
          </div>
        </div>
      </div>

      <!-- Segmental Analysis -->
      <div class="two-col">
        <div class="card">
          <h3>Segmental Lean (กล้ามเนื้อรายส่วน)</h3>
          <p class="muted" style="margin-bottom:12px;">ซ้าย–ขวาสมดุลดีมาก แต่ทุกส่วนต่ำกว่า 100% เล็กน้อย</p>
          <div class="bar-group">${leanBars}</div>
        </div>
        <div class="card">
          <h3>Segmental Fat (ไขมันรายส่วน)</h3>
          <p class="muted" style="margin-bottom:12px;">ไขมัน 55% ของร่างกายกระจุกอยู่ที่ลำตัวและพุง</p>
          <div class="bar-group">${fatBars}</div>
        </div>
      </div>

      <!-- 6-Month Roadmap -->
      <div class="card">
        <div class="eyebrow">6-MONTH ROADMAP</div>
        <h3>${roadmap.buildGoal}</h3>
        <div class="roadmap-targets">
          ${roadmap.targets.map((t) => `
            <div class="target-box">
              <span>${t.label}</span>
              <strong>${t.value}</strong>
              <small>${t.sub}</small>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:16px;">
          <h3 style="font-size:0.95rem;margin-bottom:6px;">ลำดับความสำคัญ</h3>
          <ul class="clean-list">
            ${roadmap.priorities.map((p) => `<li>${p}</li>`).join('')}
          </ul>
        </div>
      </div>

      <!-- Lifestyle -->
      <div class="card">
        <h3>ไลฟ์สไตล์และบริบทการฝึก</h3>
        <ul class="clean-list" style="margin-top:8px;">
          ${profile.lifestyle.map((l) => `<li>${l}</li>`).join('')}
        </ul>
      </div>
    `;

    const toggleIbBtn = document.getElementById('toggleIbFormBtn');
    if (toggleIbBtn) {
      toggleIbBtn.addEventListener('click', () => {
        showInbodyForm = !showInbodyForm;
        renderOverview();
      });
    }

    el.querySelectorAll('[data-ib-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ibCompareMode = btn.dataset.ibMode;
        renderOverview();
      });
    });

    const ibForm = document.getElementById('inbodyLogForm');
    if (ibForm) {
      ibForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const getNum = (id) => {
          const v = parseFloat(document.getElementById(id).value);
          return Number.isFinite(v) ? v : null;
        };
        const entry = {
          id: `ib_${Date.now()}`,
          date: document.getElementById('ibDate').value.trim() || todayShortTH(),
          tag: document.getElementById('ibTag').value.trim() || `ครั้งที่ ${allScans.length + 1}`,
          score: getNum('ibScore'),
          weight: getNum('ibWeight'),
          smm: getNum('ibSmm'),
          bfm: getNum('ibBfm'),
          pbf: getNum('ibPbf'),
          trunkFat: getNum('ibTrunk'),
          water: getNum('ibWater'),
          bmr: getNum('ibBmr'),
          visceral: getNum('ibVisceral'),
          whr: getNum('ibWhr'),
          builtIn: false
        };
        if (!Array.isArray(state.inbodyLogs)) state.inbodyLogs = [];
        state.inbodyLogs.push(entry);
        showInbodyForm = false;
        saveState();
        renderOverview();
        showToast('บันทึกผล InBody รอบใหม่แล้ว');
      });
    }

    el.querySelectorAll('[data-del-ib]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!confirm('ลบประวัติผลตรวจ InBody รอบนี้?')) return;
        state.inbodyLogs = (state.inbodyLogs || []).filter((x) => x.id !== btn.dataset.delIb);
        saveState();
        renderOverview();
      });
    });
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
        <span>${isIntro ? 'ใช้น้ำหนักเบา เก็บฟอร์มและคุมจังหวะผ่อนลง 2–3 วินาทีให้แม่นก่อน' : 'เข้า RIR เป้าหมายและทำ Double Progression เพิ่มน้ำหนักเมื่อครบเพดานทุกเซต'}</span>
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

    daySelectorEl.innerHTML = HUB_DATA.days.map((d) => {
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

    const day = HUB_DATA.days.find((d) => d.id === state.activeDayId) || HUB_DATA.days[0];
    state.activeDayId = day.id;

    if (day.isRest) {
      dayHeaderCardEl.innerHTML = '';
      workoutBodyEl.innerHTML = `
        <div class="card">
          <div class="eyebrow">${day.fullDay} • REST DAY</div>
          <h2 style="margin-bottom:6px;">${day.title}</h2>
          <p class="muted" style="margin-bottom:12px;">${day.subtitle}</p>
          <div class="info-strip" style="margin-bottom:12px;"><strong>เป้าหมายการเดิน:</strong> ${day.stepsGoal}</div>
          <ul class="clean-list">
            ${day.notes.map((n) => `<li>${n}</li>`).join('')}
          </ul>
        </div>
      `;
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
      const cardioText = state.nutritionOption === 'A' ? day.cardioA : day.cardioB;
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

          <div class="cardio-strip ${day.noCardio ? 'is-none' : ''} ${isCardioDone ? 'done' : ''}">
            <span><strong>Cardio:</strong> ${cardioText}</span>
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
        });
      }

      const finishBtn = document.getElementById('finishDayBtn');
      if (finishBtn) {
        finishBtn.addEventListener('click', () => {
          day.exercises.forEach((ex) => {
            const subIdx = state.selectedSubs[ex.id] || 0;
            const activeName = subIdx === 0 ? ex.name : ex.subs[subIdx - 1].name;
            const sets = getExerciseSets(ex);
            sets.forEach((s) => {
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
          const curIdx = HUB_DATA.days.findIndex((d) => d.id === day.id);
          const nextDay = HUB_DATA.days[(curIdx + 1) % HUB_DATA.days.length];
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
        const isSubsOpen = openSubs.has(ex.id) || subIdx > 0;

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
                <span class="pill pill-sage">${ex.muscle}</span>
                ${allDone ? `<button type="button" class="pill pill-sage" data-collapse-ex="${ex.id}" style="border:none;cursor:pointer;">✓ เสร็จแล้ว • พับ</button>` : isCurrent ? `<span class="pill">กำลังฝึก</span>` : ''}
              </div>
              <span class="pill">พัก ${ex.restLabel}</span>
            </div>

            <h3 class="ex-name">${activeName}</h3>
            ${ex.note ? `<div class="ex-note">${ex.note}</div>` : ''}

            <div class="ex-specs">
              <span class="pill">${ex.sets} × ${ex.reps}</span>
              <span class="pill ${state.phase === 'w1-2' ? 'pill-warn' : ''}">${rirDisplay}</span>
              ${pr ? `<span class="pill pill-sage">PR ${pr.weight} kg</span>` : ''}
            </div>

            <div class="ex-media" data-zoom-src="${activeImg}" data-zoom-title="${escapeHtml(activeName)}">
              <img src="${activeImg}" alt="${escapeHtml(activeName)}" loading="lazy" />
            </div>

            <div class="subs-wrap">
              <button type="button" class="subs-toggle-btn ${isSubsOpen ? 'open' : ''}" data-toggle-subs="${ex.id}">
                ${isSubsOpen ? 'ซ่อนท่าสำรอง' : `ดูท่าสำรอง (2 ตัวเลือก)`}
              </button>
              <div class="subs-panel ${isSubsOpen ? '' : 'hidden'}">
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

      // Bind Workout Card Events
      workoutBodyEl.querySelectorAll('[data-toggle-subs]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggleSubs;
          if (openSubs.has(id)) openSubs.delete(id); else openSubs.add(id);
          renderWorkout();
        });
      });

      workoutBodyEl.querySelectorAll('[data-pick-sub]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.pickSub;
          state.selectedSubs[id] = Number(btn.dataset.subIdx);
          openSubs.add(id);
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
          if (!wasDone && setObj.weight) {
            recordPR(btn.dataset.exName, setObj.weight, btn.dataset.exReps);
          }
          const justFinished = !wasDone && state.setLogs[exId].every((s) => s.done);
          if (justFinished) expandedCompleted.delete(exId);
          saveState();
          renderWorkout();
          if (justFinished) {
            setTimeout(() => {
              const next = workoutBodyEl.querySelector('.current-focus');
              if (next) next.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 280);
          }
        });
      });

      workoutBodyEl.querySelectorAll('.ex-media').forEach((box) => {
        box.addEventListener('click', () => openLightbox(box.dataset.zoomSrc, box.dataset.zoomTitle));
      });

      workoutBodyEl.querySelectorAll('[data-expand-ex]').forEach((card) => {
        card.addEventListener('click', () => {
          expandedCompleted.add(card.dataset.expandEx);
          renderWorkout();
        });
      });

      workoutBodyEl.querySelectorAll('[data-collapse-ex]').forEach((btn) => {
        btn.addEventListener('click', () => {
          expandedCompleted.delete(btn.dataset.collapseEx);
          renderWorkout();
        });
      });
    }

    weeklyVolumeGridEl.innerHTML = HUB_DATA.weeklyVolume.map((v) => `
      <div class="vol-item"><strong>${v.group}</strong><span>${v.detail}</span></div>
    `).join('');
  }

  // ==================== 3. NUTRITION TAB ====================
  function renderNutrition() {
    const n = HUB_DATA.nutrition;
    const opt = n.options[state.nutritionOption] || n.options.A;
    const todayTotals = getDayTotals(localDateKey());
    const targetKcal = opt.kcalNum || 2100;
    const kcalDiff = targetKcal - todayTotals.kcal;
    const kcalPct = Math.min(100, Math.round((todayTotals.kcal / targetKcal) * 100));
    const el = document.getElementById('nutritionContent');

    el.innerHTML = `
      <div class="page-head">
        <div class="eyebrow">NUTRITION & MACRO PLAN</div>
        <h1>แผนโภชนาการ & อาหารเสริม</h1>
      </div>

      <!-- Today Quick Calorie Link Card -->
      <div class="card">
        <div class="card-header-row">
          <div>
            <h3>ยอดแคลอรีวันนี้</h3>
            <p class="muted">${todayTotals.kcal.toLocaleString()} / ${targetKcal.toLocaleString()} kcal • ${kcalDiff < 0 ? `เกิน +${Math.abs(kcalDiff).toLocaleString()} kcal` : `เหลือ ${kcalDiff.toLocaleString()} kcal`}</p>
          </div>
          <button type="button" id="goCaloriesBtn" class="btn-primary btn-sm">เปิดหน้านับแคล →</button>
        </div>
        <div class="progress-row">
          <div class="progress-track"><div class="progress-fill ${kcalDiff < 0 ? 'is-over' : ''}" style="width:${kcalPct}%"></div></div>
          <span class="progress-text">${Math.round((todayTotals.kcal / targetKcal) * 100)}%</span>
        </div>
      </div>

      <!-- Option A / Option B Switcher -->
      <div class="card">
        <div class="card-header-row">
          <div>
            <h3>เลือกแผนพลังงาน (Option A / B)</h3>
            <p class="muted">BMR จริง ${n.bmr} • TDEE ${state.nutritionOption === 'A' ? n.tdeeOptionA : n.tdeeBase}</p>
          </div>
          <div class="seg-switch" role="group" aria-label="เลือกแผนแคลอรี">
            <button class="seg-btn ${state.nutritionOption === 'A' ? 'active' : ''}" data-set-opt="A">Option A</button>
            <button class="seg-btn ${state.nutritionOption === 'B' ? 'active' : ''}" data-set-opt="B">Option B</button>
          </div>
        </div>

        <div class="info-strip" style="background:var(--accent-soft);border:1px solid var(--accent-border);margin-bottom:14px;">
          <strong>${opt.title}</strong> — ${opt.badge}
        </div>

        <div class="kpi-grid" style="margin-bottom:12px;">
          <div class="kpi-card"><div class="kpi-label">แคลอรี / วัน</div><div class="kpi-value">${opt.calories}</div><div class="kpi-range">kcal (เท่ากันทุกวัน)</div></div>
          <div class="kpi-card"><div class="kpi-label">โปรตีน</div><div class="kpi-value">${opt.protein}</div><div class="kpi-range">${opt.proteinPct}</div></div>
          <div class="kpi-card"><div class="kpi-label">คาร์โบไฮเดรต</div><div class="kpi-value">${opt.carbs}</div><div class="kpi-range">${opt.carbsPct}</div></div>
          <div class="kpi-card"><div class="kpi-label">ไขมันดี</div><div class="kpi-value">${opt.fat}</div><div class="kpi-range">${opt.fatPct}</div></div>
        </div>

        <div class="info-strip"><strong>เงื่อนไขกิจกรรม:</strong> ${opt.activity}</div>
        <p class="muted" style="margin-top:8px;">Protein Sweet Spot: ${n.proteinSweetSpot}</p>
      </div>

      <!-- Daily Meals -->
      <div class="card">
        <h3>ตัวอย่างการจัดมื้ออาหารรายวัน (~2,100 kcal | โปรตีน ~150g)</h3>
        <p class="muted" style="margin-bottom:12px;">${n.coffeeWaterNote}</p>
        <div class="meal-grid">
          ${n.meals.map((m) => `
            <div class="meal-card">
              <div class="meal-top">
                <div><strong>${m.title}</strong> <span class="muted">${m.time}</span></div>
                <span class="pill pill-sage">${m.kcal} • โปรตีน ${m.protein}</span>
              </div>
              <p class="meal-desc">${m.desc}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Protein Sources & Supplements -->
      <div class="two-col">
        <div class="card">
          <h3>แหล่งโปรตีนอ้างอิง</h3>
          <div class="history-list">
            ${n.proteinSources.map((s) => `
              <div class="history-item">
                <span>${s.food}</span>
                <strong class="pr-weight">${s.protein}</strong>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="card">
          <h3>อาหารเสริม & อุปกรณ์แนะนำ</h3>
          <div class="history-list">
            ${n.supplements.map((s) => `
              <div class="history-item" style="flex-direction:column;align-items:flex-start;gap:3px;">
                <strong>${s.name}</strong>
                <span class="muted">${s.detail}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    const goBtn = document.getElementById('goCaloriesBtn');
    if (goBtn) goBtn.addEventListener('click', () => switchTab('calories'));

    el.querySelectorAll('[data-set-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.nutritionOption = btn.dataset.setOpt;
        saveState();
        renderNutrition();
        renderCalories();
        renderWorkout();
        showToast(`เปลี่ยนเป็นแผน Option ${state.nutritionOption}`);
      });
    });
  }

  // ==================== 4. CALORIE & MACRO TRACKER TAB ====================
  const MEAL_TYPES = [
    { id: 'breakfast', label: 'มื้อเช้า' },
    { id: 'lunch', label: 'มื้อเที่ยง' },
    { id: 'dinner', label: 'มื้อเย็น' },
    { id: 'snack', label: 'ว่าง / หลังเวท' }
  ];

  function nowTimeShort() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function defaultMealByHour() {
    const h = new Date().getHours();
    if (h < 11) return 'breakfast';
    if (h < 15) return 'lunch';
    if (h < 18) return 'snack';
    return 'dinner';
  }

  function shiftDateKey(dateKey, deltaDays) {
    const [y, m, d] = dateKey.split('-').map(Number);
    const dt = new Date(y, m - 1, d + deltaDays);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  function formatDateLabelTH(dateKey) {
    const today = localDateKey();
    const yesterday = shiftDateKey(today, -1);
    const [y, m, d] = dateKey.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    const short = dt.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' });
    if (dateKey === today) return `วันนี้ • ${short}`;
    if (dateKey === yesterday) return `เมื่อวาน • ${short}`;
    return dt.toLocaleDateString('th-TH', { weekday: 'short', day: 'numeric', month: 'short' });
  }

  function getCalTargets() {
    const opt = HUB_DATA.nutrition.options[state.nutritionOption] || HUB_DATA.nutrition.options.A;
    return {
      kcal: opt.kcalNum || 2100,
      p: opt.proteinNum || 150,
      c: opt.carbsNum || 240,
      f: opt.fatNum || 60
    };
  }

  function getDayLog(dateKey) {
    if (!state.foodLogsByDate || typeof state.foodLogsByDate !== 'object') state.foodLogsByDate = {};
    const list = state.foodLogsByDate[dateKey];
    return Array.isArray(list) ? list : [];
  }

  function getDayTotals(dateKey) {
    const list = getDayLog(dateKey);
    const sums = list.reduce((acc, item) => {
      acc.kcal += Number(item.kcal) || 0;
      acc.p += Number(item.p) || 0;
      acc.c += Number(item.c) || 0;
      acc.f += Number(item.f) || 0;
      return acc;
    }, { kcal: 0, p: 0, c: 0, f: 0 });
    return {
      kcal: Math.round(sums.kcal),
      p: Math.round(sums.p * 10) / 10,
      c: Math.round(sums.c * 10) / 10,
      f: Math.round(sums.f * 10) / 10
    };
  }

  function getFoodCatalog() {
    const overrides = state.presetOverrides || {};
    const deleted = new Set(Array.isArray(state.deletedPresetIds) ? state.deletedPresetIds : []);
    const presets = (HUB_DATA.foodPresets || [])
      .filter((f) => !deleted.has(f.id))
      .map((f) => {
        const ov = overrides[f.id];
        return ov ? { ...f, ...ov, editedPreset: true } : { ...f };
      });
    return [...(state.customFoods || []), ...presets];
  }

  function getFavFoodSet() {
    if (Array.isArray(state.favFoodIds)) return new Set(state.favFoodIds);
    return new Set((HUB_DATA.foodPresets || []).filter((f) => f.fav).map((f) => f.id));
  }

  function toggleFoodFav(foodId) {
    const favs = getFavFoodSet();
    if (favs.has(foodId)) favs.delete(foodId);
    else favs.add(foodId);
    state.favFoodIds = Array.from(favs);
    saveState();
    renderCalories();
  }

  function addEntryToDate(dateKey, entry) {
    if (!state.foodLogsByDate || typeof state.foodLogsByDate !== 'object') state.foodLogsByDate = {};
    if (!Array.isArray(state.foodLogsByDate[dateKey])) state.foodLogsByDate[dateKey] = [];
    state.foodLogsByDate[dateKey].unshift({
      id: `fl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      foodId: entry.foodId || null,
      name: entry.name,
      meal: entry.meal || defaultMealByHour(),
      qty: Number(entry.qty) || 1,
      kcal: Math.round(Number(entry.kcal) || 0),
      p: Math.round((Number(entry.p) || 0) * 10) / 10,
      c: Math.round((Number(entry.c) || 0) * 10) / 10,
      f: Math.round((Number(entry.f) || 0) * 10) / 10,
      time: entry.time || nowTimeShort()
    });
    saveState();
    renderCalories();
    renderNutrition();
    showToast(`+${Math.round(Number(entry.kcal) || 0)} kcal • โปรตีน ${Math.round((Number(entry.p) || 0) * 10) / 10}g`);
  }

  function renderDonutSvg(totals, targetKcal) {
    const r = 72;
    const C = 2 * Math.PI * r;
    const eaten = totals.kcal;
    const diff = targetKcal - eaten;
    const isOver = eaten > targetKcal;
    const totalFrac = targetKcal > 0 ? Math.min(1, eaten / targetKcal) : 0;
    const filledLen = totalFrac * C;

    const pKcal = totals.p * 4;
    const cKcal = totals.c * 4;
    const fKcal = totals.f * 9;
    const macroSum = pKcal + cKcal + fKcal;

    let segsHtml = '';
    if (eaten > 0) {
      if (isOver) {
        segsHtml = `<circle class="cal-donut-seg" cx="88" cy="88" r="${r}" stroke="var(--danger)" stroke-dasharray="${C} ${C}" stroke-dashoffset="0" />`;
      } else if (macroSum > 0) {
        const pLen = (pKcal / macroSum) * filledLen;
        const cLen = (cKcal / macroSum) * filledLen;
        const fLen = (fKcal / macroSum) * filledLen;
        segsHtml = `
          <circle class="cal-donut-seg" cx="88" cy="88" r="${r}" stroke="var(--macro-p)" stroke-dasharray="${pLen} ${C}" stroke-dashoffset="0" />
          <circle class="cal-donut-seg" cx="88" cy="88" r="${r}" stroke="var(--macro-c)" stroke-dasharray="${cLen} ${C}" stroke-dashoffset="${-pLen}" />
          <circle class="cal-donut-seg" cx="88" cy="88" r="${r}" stroke="var(--macro-f)" stroke-dasharray="${fLen} ${C}" stroke-dashoffset="${-(pLen + cLen)}" />
        `;
      } else {
        segsHtml = `<circle class="cal-donut-seg" cx="88" cy="88" r="${r}" stroke="var(--accent)" stroke-dasharray="${filledLen} ${C}" stroke-dashoffset="0" />`;
      }
    }

    const pShare = macroSum > 0 ? Math.round((pKcal / macroSum) * 100) : 0;
    const cShare = macroSum > 0 ? Math.round((cKcal / macroSum) * 100) : 0;
    const fShare = macroSum > 0 ? Math.max(0, 100 - pShare - cShare) : 0;

    return `
      <div class="cal-donut-block">
        <div class="cal-donut-wrap">
          <svg class="cal-donut-svg" viewBox="0 0 176 176" aria-hidden="true">
            <circle class="cal-donut-bg" cx="88" cy="88" r="${r}" />
            ${segsHtml}
          </svg>
          <div class="cal-donut-center">
            <div class="cal-donut-big ${isOver ? 'is-over' : ''}">${isOver ? `+${Math.abs(diff).toLocaleString()}` : diff.toLocaleString()}</div>
            <div class="cal-donut-sub">${isOver ? 'เกินเป้า (kcal)' : 'เหลืออีก (kcal)'}</div>
            <div class="cal-donut-sub2">${eaten.toLocaleString()} / ${targetKcal.toLocaleString()}</div>
          </div>
        </div>
        <div class="macro-legend">
          <span class="macro-legend-item"><span class="macro-dot" style="background:var(--macro-p)"></span>โปรตีน ${pShare}%</span>
          <span class="macro-legend-item"><span class="macro-dot" style="background:var(--macro-c)"></span>คาร์บ ${cShare}%</span>
          <span class="macro-legend-item"><span class="macro-dot" style="background:var(--macro-f)"></span>ไขมัน ${fShare}%</span>
        </div>
      </div>
    `;
  }

  function renderEnergyBar(label, cls, dotColor, eaten, target) {
    const e = Math.round(eaten * 10) / 10;
    const diff = Math.round((target - e) * 10) / 10;
    const pct = target > 0 ? Math.min(100, Math.round((e / target) * 100)) : 0;
    const rawPct = target > 0 ? Math.round((e / target) * 100) : 0;
    const isOver = e > target;
    const isDone = diff === 0;
    const statusText = isOver ? `เกิน +${Math.abs(diff)} g` : isDone ? 'ครบเป้า ✓' : `ขาด ${diff} g`;
    const statusCls = isOver ? 'is-over' : isDone ? 'is-done' : '';
    return `
      <div class="energy-item">
        <div class="energy-head">
          <span class="energy-name"><span class="macro-dot" style="background:${dotColor}"></span>${label}</span>
          <span class="energy-nums">${e} / ${target} g</span>
        </div>
        <div class="energy-track">
          <div class="energy-fill ${isOver ? 'is-over' : cls}" style="width:${pct}%"></div>
        </div>
        <div class="energy-foot">
          <span>${rawPct}%</span>
          <span class="${statusCls}">${statusText}</span>
        </div>
      </div>
    `;
  }

  // Modal CRUD (Add/Edit Log Entry OR Add/Edit Menu Item)
  const calModalEl = document.getElementById('calModal');
  const calModalBodyEl = document.getElementById('calModalBody');

  function closeCalModal() {
    if (calModalEl) calModalEl.classList.add('hidden');
  }

  if (calModalEl) {
    calModalEl.addEventListener('click', (e) => {
      if (e.target === calModalEl) closeCalModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !calModalEl.classList.contains('hidden')) closeCalModal();
    });
  }

  function openEntryModal({ mode = 'add', entry = null } = {}) {
    const isEdit = mode === 'edit' && entry;
    let currentQty = isEdit ? (entry.qty || 1) : 1;

    calModalBodyEl.innerHTML = `
      <div class="cal-modal-head">
        <span class="cal-modal-title">${isEdit ? 'แก้ไขรายการอาหาร' : 'บันทึกรายการอาหาร'}</span>
        <button type="button" class="timer-close" id="closeCalModalBtn" aria-label="ปิด">✕</button>
      </div>
      <form id="calEntryForm" class="custom-food-form" style="background:transparent;border:none;padding:0;gap:12px;">
        <div>
          <label class="modal-field-label" for="ceName">ชื่อรายการ</label>
          <input type="text" id="ceName" value="${isEdit ? escapeHtml(entry.name) : ''}" placeholder="เช่น ข้าวกะเพราอกไก่ไข่ดาว" maxlength="60" required />
        </div>
        ${isEdit ? `
        <div>
          <label class="modal-field-label">ปรับปริมาณ (คูณจากค่าปัจจุบัน)</label>
          <div class="portion-pills">
            ${[0.5, 1, 1.5, 2].map((q) => `<button type="button" class="choice-pill ${currentQty === q ? 'active' : ''}" data-pick-qty="${q}">×${q}</button>`).join('')}
          </div>
        </div>` : ''}
        <div class="custom-macro-inputs">
          <div>
            <label class="modal-field-label" for="ceKcal">แคลอรี (kcal)</label>
            <input type="number" inputmode="decimal" id="ceKcal" min="0" max="5000" step="1" value="${isEdit ? entry.kcal : ''}" placeholder="เว้น=คำนวณเอง" />
          </div>
          <div>
            <label class="modal-field-label" for="ceP">โปรตีน (g)</label>
            <input type="number" inputmode="decimal" id="ceP" min="0" max="300" step="0.5" value="${isEdit ? entry.p : ''}" placeholder="0" />
          </div>
          <div>
            <label class="modal-field-label" for="ceC">คาร์บ (g)</label>
            <input type="number" inputmode="decimal" id="ceC" min="0" max="600" step="0.5" value="${isEdit ? entry.c : ''}" placeholder="0" />
          </div>
          <div>
            <label class="modal-field-label" for="ceF">ไขมัน (g)</label>
            <input type="number" inputmode="decimal" id="ceF" min="0" max="200" step="0.5" value="${isEdit ? entry.f : ''}" placeholder="0" />
          </div>
        </div>
        ${!isEdit ? `
        <div class="custom-food-footer" style="margin-top:2px;">
          <label class="fav-check-label"><input type="checkbox" id="ceSaveMenu" checked /><span>เก็บเข้าคลังเมนูด้วย</span></label>
          <label class="fav-check-label"><input type="checkbox" id="ceFav" checked /><span>รายการโปรด ♥</span></label>
        </div>` : ''}
        <div class="cal-cta-row" style="margin-top:6px;">
          <button type="button" class="btn-ghost" id="cancelCalModalBtn">ยกเลิก</button>
          <button type="submit" class="btn-primary">${isEdit ? 'บันทึกการแก้ไข' : 'เพิ่มรายการ'}</button>
        </div>
      </form>
    `;

    calModalEl.classList.remove('hidden');
    document.getElementById('closeCalModalBtn').addEventListener('click', closeCalModal);
    document.getElementById('cancelCalModalBtn').addEventListener('click', closeCalModal);

    calModalBodyEl.querySelectorAll('[data-pick-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const newQ = Number(btn.dataset.pickQty);
        const ratio = newQ / (currentQty || 1);
        currentQty = newQ;
        const kEl = document.getElementById('ceKcal');
        const pEl = document.getElementById('ceP');
        const cEl = document.getElementById('ceC');
        const fEl = document.getElementById('ceF');
        kEl.value = Math.round((parseFloat(kEl.value) || 0) * ratio);
        pEl.value = Math.round((parseFloat(pEl.value) || 0) * ratio * 10) / 10;
        cEl.value = Math.round((parseFloat(cEl.value) || 0) * ratio * 10) / 10;
        fEl.value = Math.round((parseFloat(fEl.value) || 0) * ratio * 10) / 10;
        calModalBodyEl.querySelectorAll('[data-pick-qty]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    document.getElementById('calEntryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('ceName').value.trim();
      if (!name) return;
      const p = parseFloat(document.getElementById('ceP').value) || 0;
      const c = parseFloat(document.getElementById('ceC').value) || 0;
      const f = parseFloat(document.getElementById('ceF').value) || 0;
      const kRaw = document.getElementById('ceKcal').value.trim();
      const kcal = kRaw !== '' ? (parseFloat(kRaw) || 0) : Math.round(p * 4 + c * 4 + f * 9);

      if (isEdit) {
        const list = getDayLog(calSelectedDate);
        const idx = list.findIndex((item) => item.id === entry.id);
        if (idx !== -1) {
          list[idx] = {
            ...list[idx],
            name,
            qty: currentQty,
            kcal: Math.round(kcal),
            p: Math.round(p * 10) / 10,
            c: Math.round(c * 10) / 10,
            f: Math.round(f * 10) / 10
          };
          saveState();
          renderCalories();
          renderNutrition();
          showToast('แก้ไขรายการแล้ว');
        }
      } else {
        let newFoodId = null;
        if (document.getElementById('ceSaveMenu').checked) {
          const newMenu = {
            id: `cf_${Date.now()}`,
            name,
            kcal: Math.round(kcal),
            p: Math.round(p * 10) / 10,
            c: Math.round(c * 10) / 10,
            f: Math.round(f * 10) / 10,
            custom: true
          };
          newFoodId = newMenu.id;
          if (!Array.isArray(state.customFoods)) state.customFoods = [];
          state.customFoods.unshift(newMenu);
          if (document.getElementById('ceFav').checked) {
            const favs = getFavFoodSet();
            favs.add(newMenu.id);
            state.favFoodIds = Array.from(favs);
          }
        }
        addEntryToDate(calSelectedDate, { foodId: newFoodId, name, qty: 1, kcal, p, c, f });
      }
      closeCalModal();
    });
  }

  function openMenuModal({ mode = 'add', food = null } = {}) {
    const isEdit = mode === 'edit' && food;
    const favSet = getFavFoodSet();
    const isFavNow = isEdit ? favSet.has(food.id) : true;

    calModalBodyEl.innerHTML = `
      <div class="cal-modal-head">
        <span class="cal-modal-title">${isEdit ? 'แก้ไขเมนูในคลัง' : 'เพิ่มเมนูใหม่เข้าคลัง'}</span>
        <button type="button" class="timer-close" id="closeCalModalBtn" aria-label="ปิด">✕</button>
      </div>
      <form id="calMenuForm" class="custom-food-form" style="background:transparent;border:none;padding:0;">
        <div>
          <label class="modal-field-label" for="cmName">ชื่อเมนู</label>
          <input type="text" id="cmName" value="${isEdit ? escapeHtml(food.name) : ''}" placeholder="เช่น อกไก่ย่าง 150g + ข้าว 1 ทัพพี" maxlength="60" required />
        </div>
        <div class="custom-macro-inputs">
          <div>
            <label class="modal-field-label" for="cmKcal">แคลอรี (kcal)</label>
            <input type="number" inputmode="decimal" id="cmKcal" min="0" max="5000" step="1" value="${isEdit ? food.kcal : ''}" placeholder="เว้น=คำนวณเอง" />
          </div>
          <div>
            <label class="modal-field-label" for="cmP">โปรตีน (g)</label>
            <input type="number" inputmode="decimal" id="cmP" min="0" max="300" step="0.5" value="${isEdit ? food.p : ''}" placeholder="0" />
          </div>
          <div>
            <label class="modal-field-label" for="cmC">คาร์บ (g)</label>
            <input type="number" inputmode="decimal" id="cmC" min="0" max="600" step="0.5" value="${isEdit ? food.c : ''}" placeholder="0" />
          </div>
          <div>
            <label class="modal-field-label" for="cmF">ไขมัน (g)</label>
            <input type="number" inputmode="decimal" id="cmF" min="0" max="200" step="0.5" value="${isEdit ? food.f : ''}" placeholder="0" />
          </div>
        </div>
        <div class="custom-food-footer" style="margin-top:4px;">
          <label class="fav-check-label"><input type="checkbox" id="cmFav" ${isFavNow ? 'checked' : ''} /><span>เก็บในรายการโปรด ♥</span></label>
        </div>
        <div class="cal-cta-row" style="margin-top:8px;">
          <button type="button" class="btn-ghost" id="cancelCalModalBtn">ยกเลิก</button>
          <button type="submit" class="btn-primary">${isEdit ? 'บันทึกเมนู' : 'เพิ่มเข้าคลัง'}</button>
        </div>
      </form>
    `;

    calModalEl.classList.remove('hidden');
    document.getElementById('closeCalModalBtn').addEventListener('click', closeCalModal);
    document.getElementById('cancelCalModalBtn').addEventListener('click', closeCalModal);

    document.getElementById('calMenuForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cmName').value.trim();
      if (!name) return;
      const p = parseFloat(document.getElementById('cmP').value) || 0;
      const c = parseFloat(document.getElementById('cmC').value) || 0;
      const f = parseFloat(document.getElementById('cmF').value) || 0;
      const kRaw = document.getElementById('cmKcal').value.trim();
      const kcal = kRaw !== '' ? (parseFloat(kRaw) || 0) : Math.round(p * 4 + c * 4 + f * 9);
      const wantFav = document.getElementById('cmFav').checked;

      let targetId;
      if (isEdit) {
        targetId = food.id;
        if (food.custom) {
          const idx = (state.customFoods || []).findIndex((x) => x.id === food.id);
          if (idx !== -1) {
            state.customFoods[idx] = { ...state.customFoods[idx], name, kcal: Math.round(kcal), p: Math.round(p * 10) / 10, c: Math.round(c * 10) / 10, f: Math.round(f * 10) / 10 };
          }
        } else {
          if (!state.presetOverrides || typeof state.presetOverrides !== 'object') state.presetOverrides = {};
          state.presetOverrides[food.id] = { name, kcal: Math.round(kcal), p: Math.round(p * 10) / 10, c: Math.round(c * 10) / 10, f: Math.round(f * 10) / 10 };
        }
        showToast('แก้ไขเมนูแล้ว');
      } else {
        targetId = `cf_${Date.now()}`;
        if (!Array.isArray(state.customFoods)) state.customFoods = [];
        state.customFoods.unshift({ id: targetId, name, kcal: Math.round(kcal), p: Math.round(p * 10) / 10, c: Math.round(c * 10) / 10, f: Math.round(f * 10) / 10, custom: true });
        showToast('เพิ่มเมนูใหม่แล้ว');
      }

      const favs = getFavFoodSet();
      if (wantFav) favs.add(targetId);
      else favs.delete(targetId);
      state.favFoodIds = Array.from(favs);

      saveState();
      renderCalories();
      closeCalModal();
    });
  }

  function renderCalories() {
    const el = document.getElementById('caloriesContent');
    if (!el) return;
    const today = localDateKey();
    if (calSelectedDate > today) calSelectedDate = today;

    const targets = getCalTargets();
    const dayLog = getDayLog(calSelectedDate);
    const totals = getDayTotals(calSelectedDate);
    const catalog = getFoodCatalog();
    const favSet = getFavFoodSet();
    const favFoods = catalog.filter((f) => favSet.has(f.id));

    let bodyHtml = '';
    if (calSubTab === 'log') {
      const favStripHtml = favFoods.length
        ? `
          <div class="fav-section-card">
            <div class="food-section-head" style="margin-top:0;">
              <span class="food-section-title">เพิ่มด่วนจากรายการโปรด ♥</span>
              <button type="button" class="btn-ghost btn-sm" id="jumpMenuBtn">จัดการเมนู</button>
            </div>
            <div class="fav-strip">
              ${favFoods.map((f) => `
                <button type="button" class="fav-chip" data-quick-log="${escapeHtml(f.id)}">
                  <span class="fav-chip-name">+ ${escapeHtml(f.name)}</span>
                  <span class="fav-chip-meta">${f.kcal} kcal • P${f.p}g</span>
                </button>
              `).join('')}
            </div>
          </div>
        `
        : '';

      const prevDateKey = shiftDateKey(calSelectedDate, -1);
      const prevDayLog = getDayLog(prevDateKey);
      const listHtml = `
        <div class="ledger-card">
          <div class="ledger-head">
            <h3>รายการที่กิน (${dayLog.length})</h3>
            ${dayLog.length ? `<button type="button" id="clearDayLogBtn" class="btn-ghost btn-sm">ล้างทั้งหมด</button>` : ''}
          </div>
          ${dayLog.length
            ? `<div class="ledger-list">${dayLog.map((item) => `
                <div class="ledger-row">
                  <div class="ledger-top" data-edit-entry="${escapeHtml(item.id)}">
                    <div class="ledger-title-wrap">
                      <div class="ledger-name">${escapeHtml(item.name)}${item.qty && item.qty !== 1 ? ` <span class="pill" style="font-size:0.7rem;padding:1px 7px;">×${item.qty}</span>` : ''}</div>
                      ${item.time ? `<span class="ledger-time">บันทึกเมื่อ ${item.time} น.</span>` : ''}
                    </div>
                    <span class="ledger-kcal">${item.kcal} kcal</span>
                  </div>
                  <div class="ledger-bottom">
                    <div class="ledger-macros">
                      <span class="macro-chip"><span class="macro-dot" style="background:var(--macro-p)"></span>P ${item.p}g</span>
                      <span class="macro-chip"><span class="macro-dot" style="background:var(--macro-c)"></span>C ${item.c}g</span>
                      <span class="macro-chip"><span class="macro-dot" style="background:var(--macro-f)"></span>F ${item.f}g</span>
                    </div>
                    <div class="ledger-actions">
                      <button type="button" class="icon-mini-btn" data-edit-entry="${escapeHtml(item.id)}" aria-label="แก้ไข">✎</button>
                      <button type="button" class="icon-mini-btn is-del" data-del-entry="${escapeHtml(item.id)}" aria-label="ลบ">×</button>
                    </div>
                  </div>
                </div>
              `).join('')}</div>`
            : `<div class="ledger-empty">
                <div>ยังไม่มีรายการอาหาร — แตะเมนูโปรดด้านบน หรือกด "+ บันทึกรายการ"</div>
                ${prevDayLog.length ? `<button type="button" id="copyPrevDayBtn" class="btn-secondary btn-sm" style="margin-top:12px;">คัดลอก ${prevDayLog.length} รายการจากวันก่อนหน้า</button>` : ''}
              </div>`
          }
        </div>
      `;

      bodyHtml = `${favStripHtml}${listHtml}`;
    } else if (calSubTab === 'menu') {
      const q = calMenuSearch.trim().toLowerCase();
      const filtered = catalog
        .filter((f) => {
          if (calMenuOnlyFav && !favSet.has(f.id)) return false;
          if (q && !f.name.toLowerCase().includes(q)) return false;
          return true;
        })
        .sort((a, b) => Number(favSet.has(b.id)) - Number(favSet.has(a.id)));
      const deletedCount = Array.isArray(state.deletedPresetIds) ? state.deletedPresetIds.length : 0;
      bodyHtml = `
        <div class="card">
          <div class="card-header-row" style="margin-bottom:10px;">
            <div>
              <h3>คลังเมนู & รายการโปรด</h3>
              <p class="muted">แตะชื่อเพื่อเพิ่ม • กด ♥ ขึ้นอันดับแรก • กด ✎ แก้ไข • กด × ลบ</p>
            </div>
            <button type="button" id="addNewMenuBtn" class="btn-primary btn-sm">+ เมนูใหม่</button>
          </div>
          <div class="menu-toolbar">
            <input type="search" id="menuSearchInput" class="menu-search" value="${escapeHtml(calMenuSearch)}" placeholder="ค้นหาเมนู..." />
            <button type="button" id="toggleFavFilterBtn" class="btn-sm ${calMenuOnlyFav ? 'btn-primary' : 'btn-secondary'}">${calMenuOnlyFav ? '♥ เฉพาะโปรด' : 'ทั้งหมด'}</button>
          </div>
          ${filtered.length
            ? `<div class="ledger-list">${filtered.map((f) => {
                const isFav = favSet.has(f.id);
                return `
                  <div class="ledger-row">
                    <div class="ledger-top" data-quick-log="${escapeHtml(f.id)}">
                      <div class="ledger-title-wrap">
                        <div class="ledger-name">+ ${escapeHtml(f.name)}</div>
                      </div>
                      <span class="ledger-kcal">${f.kcal} kcal</span>
                    </div>
                    <div class="ledger-bottom">
                      <div class="ledger-macros">
                        <span class="macro-chip"><span class="macro-dot" style="background:var(--macro-p)"></span>P ${f.p}g</span>
                        <span class="macro-chip"><span class="macro-dot" style="background:var(--macro-c)"></span>C ${f.c}g</span>
                        <span class="macro-chip"><span class="macro-dot" style="background:var(--macro-f)"></span>F ${f.f}g</span>
                      </div>
                      <div class="ledger-actions">
                        <button type="button" class="icon-mini-btn ${isFav ? 'is-fav-active' : ''}" data-fav-food="${escapeHtml(f.id)}" aria-label="รายการโปรด">${isFav ? '♥' : '♡'}</button>
                        <button type="button" class="icon-mini-btn" data-edit-menu="${escapeHtml(f.id)}" aria-label="แก้ไขเมนู">✎</button>
                        <button type="button" class="icon-mini-btn is-del" data-del-menu="${escapeHtml(f.id)}" aria-label="ลบเมนู">×</button>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}</div>`
            : `<p class="muted" style="font-size:0.84rem;text-align:center;padding:16px 0;">ไม่พบเมนูที่ค้นหา</p>`
          }
          ${deletedCount ? `<div style="text-align:right;margin-top:12px;"><button type="button" id="restorePresetsBtn" class="btn-ghost btn-sm">คืนค่าเมนูเริ่มต้น (${deletedCount})</button></div>` : ''}
        </div>
      `;
    } else {
      const days = [];
      for (let i = 6; i >= 0; i--) {
        const dk = shiftDateKey(today, -i);
        const t = getDayTotals(dk);
        const [y, m, d] = dk.split('-').map(Number);
        const dt = new Date(y, m - 1, d);
        days.push({
          key: dk,
          shortDay: i === 0 ? 'วันนี้' : dt.toLocaleDateString('th-TH', { weekday: 'short' }),
          ...t
        });
      }
      const loggedDays = days.filter((d) => d.kcal > 0);
      const avgKcal = loggedDays.length ? Math.round(loggedDays.reduce((s, d) => s + d.kcal, 0) / loggedDays.length) : 0;
      const avgP = loggedDays.length ? Math.round((loggedDays.reduce((s, d) => s + d.p, 0) / loggedDays.length) * 10) / 10 : 0;
      const onTrackCount = loggedDays.filter((d) => d.kcal <= targets.kcal + 100).length;
      const maxVal = Math.max(targets.kcal * 1.15, ...days.map((d) => d.kcal), 1);

      bodyHtml = `
        <div class="card">
          <h3>สรุปย้อนหลัง 7 วัน</h3>
          <p class="muted">เป้า ${targets.kcal.toLocaleString()} kcal/วัน • แตะแท่งเพื่อดูรายการของวันนั้น</p>
          <div class="week-chart-wrap">
            <div class="week-bars">
              ${days.map((d) => {
                const hPct = d.kcal > 0 ? Math.max(6, Math.round((d.kcal / maxVal) * 100)) : 0;
                const isOver = d.kcal > targets.kcal;
                return `
                  <button type="button" class="week-col ${d.key === calSelectedDate ? 'is-selected' : ''}" data-pick-day="${d.key}">
                    <span class="week-val">${d.kcal > 0 ? d.kcal : '—'}</span>
                    <div class="week-bar-track">
                      <div class="week-bar-fill ${isOver ? 'is-over' : ''}" style="height:${hPct}%"></div>
                    </div>
                    <span class="week-day">${d.shortDay}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
          <div class="kpi-grid">
            <div class="kpi-card"><div class="kpi-label">เฉลี่ย / วัน</div><div class="kpi-value">${avgKcal.toLocaleString()}</div><div class="kpi-range">kcal (เฉพาะวันที่บันทึก)</div></div>
            <div class="kpi-card"><div class="kpi-label">โปรตีนเฉลี่ย</div><div class="kpi-value">${avgP}g</div><div class="kpi-range">เป้า ${targets.p}g / วัน</div></div>
            <div class="kpi-card"><div class="kpi-label">อยู่ในเป้า</div><div class="kpi-value">${onTrackCount}/${loggedDays.length}</div><div class="kpi-range">วันในสัปดาห์นี้</div></div>
            <div class="kpi-card"><div class="kpi-label">แผนปัจจุบัน</div><div class="kpi-value">Opt ${state.nutritionOption}</div><div class="kpi-range">${targets.kcal.toLocaleString()} kcal</div></div>
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      <div class="page-head">
        <div class="eyebrow">CALORIE & MACRO LEDGER</div>
        <h1>นับแคลอรี & มาโคร</h1>
      </div>

      <!-- Date Switcher -->
      <div class="cal-date-bar">
        <button type="button" class="cal-date-nav" id="prevCalDay" aria-label="วันก่อนหน้า">◀</button>
        <button type="button" class="cal-date-label" id="jumpTodayBtn">${formatDateLabelTH(calSelectedDate)}</button>
        <button type="button" class="cal-date-nav" id="nextCalDay" aria-label="วันถัดไป" ${calSelectedDate >= today ? 'disabled' : ''}>▶</button>
      </div>

      <!-- Hero Donut + Macro Energy Bars -->
      <div class="card cal-hero-card">
        <div class="cal-dashboard">
          ${renderDonutSvg(totals, targets.kcal)}
          <div class="energy-bars">
            ${renderEnergyBar('โปรตีน (Protein)', 'is-p', 'var(--macro-p)', totals.p, targets.p)}
            ${renderEnergyBar('คาร์บ (Carbs)', 'is-c', 'var(--macro-c)', totals.c, targets.c)}
            ${renderEnergyBar('ไขมัน (Fat)', 'is-f', 'var(--macro-f)', totals.f, targets.f)}
          </div>
        </div>
        <div class="cal-cta-row">
          <button type="button" id="openAddEntryBtn" class="btn-primary">+ บันทึกรายการ</button>
          <button type="button" id="openAddMenuBtn" class="btn-secondary">+ เพิ่มเมนูใหม่</button>
        </div>
      </div>

      <!-- Sub-View Switcher -->
      <div class="cal-subtabs" role="tablist">
        <button type="button" class="cal-subtab ${calSubTab === 'log' ? 'active' : ''}" data-cal-sub="log">รายการ (${dayLog.length})</button>
        <button type="button" class="cal-subtab ${calSubTab === 'menu' ? 'active' : ''}" data-cal-sub="menu">คลังเมนู (♥${favFoods.length})</button>
        <button type="button" class="cal-subtab ${calSubTab === 'week' ? 'active' : ''}" data-cal-sub="week">สรุป 7 วัน</button>
      </div>

      ${bodyHtml}
    `;

    // Bind Date Nav
    document.getElementById('prevCalDay').addEventListener('click', () => {
      calSelectedDate = shiftDateKey(calSelectedDate, -1);
      renderCalories();
    });
    document.getElementById('nextCalDay').addEventListener('click', () => {
      if (calSelectedDate < today) {
        calSelectedDate = shiftDateKey(calSelectedDate, 1);
        renderCalories();
      }
    });
    document.getElementById('jumpTodayBtn').addEventListener('click', () => {
      calSelectedDate = today;
      renderCalories();
    });

    // Bind Hero CTAs & Subtabs
    document.getElementById('openAddEntryBtn').addEventListener('click', () => openEntryModal({ mode: 'add' }));
    document.getElementById('openAddMenuBtn').addEventListener('click', () => openMenuModal({ mode: 'add' }));

    el.querySelectorAll('[data-cal-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        calSubTab = btn.dataset.calSub;
        renderCalories();
      });
    });

    const jumpMenuBtn = document.getElementById('jumpMenuBtn');
    if (jumpMenuBtn) {
      jumpMenuBtn.addEventListener('click', () => { calSubTab = 'menu'; renderCalories(); });
    }

    // Bind Quick Log (Fav strip & Menu Library)
    el.querySelectorAll('[data-quick-log]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const food = catalog.find((f) => f.id === btn.dataset.quickLog);
        if (food) {
          addEntryToDate(calSelectedDate, {
            foodId: food.id,
            name: food.name,
            meal: calSelectedDate === today ? defaultMealByHour() : 'lunch',
            qty: 1,
            kcal: food.kcal,
            p: food.p,
            c: food.c,
            f: food.f
          });
        }
      });
    });

    // Bind Meal + Add
    el.querySelectorAll('[data-add-meal]').forEach((btn) => {
      btn.addEventListener('click', () => openEntryModal({ mode: 'add', meal: btn.dataset.addMeal }));
    });

    // Bind Edit / Delete Entry
    el.querySelectorAll('[data-edit-entry]').forEach((node) => {
      node.addEventListener('click', () => {
        const entry = dayLog.find((item) => item.id === node.dataset.editEntry);
        if (entry) openEntryModal({ mode: 'edit', entry });
      });
    });

    el.querySelectorAll('[data-del-entry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delEntry;
        const target = dayLog.find((item) => item.id === id);
        state.foodLogsByDate[calSelectedDate] = dayLog.filter((item) => item.id !== id);
        saveState();
        renderCalories();
        renderNutrition();
        if (target) showToast(`ลบ "${target.name}" แล้ว`);
      });
    });

    const copyPrevBtn = document.getElementById('copyPrevDayBtn');
    if (copyPrevBtn) {
      copyPrevBtn.addEventListener('click', () => {
        const prevItems = getDayLog(shiftDateKey(calSelectedDate, -1));
        if (!prevItems.length) return;
        const now = nowTimeShort();
        state.foodLogsByDate[calSelectedDate] = prevItems.map((item, idx) => ({
          ...item,
          id: `fl_${Date.now()}_${idx}`,
          time: now
        }));
        saveState();
        renderCalories();
        renderNutrition();
        showToast(`คัดลอก ${prevItems.length} รายการเรียบร้อย`);
      });
    }

    const clearDayBtn = document.getElementById('clearDayLogBtn');
    if (clearDayBtn) {
      clearDayBtn.addEventListener('click', () => {
        if (!confirm('ล้างรายการอาหารทั้งหมดของวันนี้?')) return;
        state.foodLogsByDate[calSelectedDate] = [];
        saveState();
        renderCalories();
        renderNutrition();
      });
    }

    // Bind Menu Library controls
    const searchInput = document.getElementById('menuSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        calMenuSearch = e.target.value;
        renderCalories();
        const nextInput = document.getElementById('menuSearchInput');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
        }
      });
    }

    const favFilterBtn = document.getElementById('toggleFavFilterBtn');
    if (favFilterBtn) {
      favFilterBtn.addEventListener('click', () => { calMenuOnlyFav = !calMenuOnlyFav; renderCalories(); });
    }

    const addNewMenuBtn = document.getElementById('addNewMenuBtn');
    if (addNewMenuBtn) {
      addNewMenuBtn.addEventListener('click', () => openMenuModal({ mode: 'add' }));
    }

    el.querySelectorAll('[data-fav-food]').forEach((btn) => {
      btn.addEventListener('click', () => toggleFoodFav(btn.dataset.favFood));
    });

    el.querySelectorAll('[data-edit-menu]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const food = catalog.find((f) => f.id === btn.dataset.editMenu);
        if (food) openMenuModal({ mode: 'edit', food });
      });
    });

    el.querySelectorAll('[data-del-menu]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delMenu;
        if (!confirm('ลบเมนูนี้ออกจากคลังเมนู?')) return;
        const isCustom = (state.customFoods || []).some((f) => f.id === id);
        if (isCustom) {
          state.customFoods = (state.customFoods || []).filter((f) => f.id !== id);
        } else {
          if (!Array.isArray(state.deletedPresetIds)) state.deletedPresetIds = [];
          if (!state.deletedPresetIds.includes(id)) state.deletedPresetIds.push(id);
          if (state.presetOverrides && state.presetOverrides[id]) delete state.presetOverrides[id];
        }
        if (Array.isArray(state.favFoodIds)) state.favFoodIds = state.favFoodIds.filter((fid) => fid !== id);
        saveState();
        renderCalories();
        showToast('ลบเมนูแล้ว');
      });
    });

    const restorePresetsBtn = document.getElementById('restorePresetsBtn');
    if (restorePresetsBtn) {
      restorePresetsBtn.addEventListener('click', () => {
        if (!confirm('คืนค่าเมนูเริ่มต้นที่ลบไปทั้งหมด?')) return;
        state.deletedPresetIds = [];
        saveState();
        renderCalories();
        showToast('คืนค่าเมนูเริ่มต้นแล้ว');
      });
    }

    // Bind 7-Day Bar click
    el.querySelectorAll('[data-pick-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        calSelectedDate = btn.dataset.pickDay;
        calSubTab = 'log';
        renderCalories();
      });
    });
  }

  // ==================== 5. TRACKER TAB ====================
  const trackerSummaryEl = document.getElementById('trackerSummary');
  const weightTrendNoteEl = document.getElementById('weightTrendNote');
  const weightChartWrapEl = document.getElementById('weightChartWrap');
  const weightHistoryListEl = document.getElementById('weightHistoryList');
  const measureUnitSelect = document.getElementById('measureUnitSelect');
  const measureHistoryListEl = document.getElementById('measureHistoryList');
  const prLiftSelect = document.getElementById('prLiftSelect');
  const prListEl = document.getElementById('prList');
  const sessionHistoryListEl = document.getElementById('sessionHistoryList');

  prLiftSelect.innerHTML = HUB_DATA.keyLifts.map((name) => `<option value="${escapeHtml(name)}">${name}</option>`).join('');

  function convertLen(val, fromU, toU) {
    const n = parseFloat(val);
    if (!Number.isFinite(n)) return null;
    const f = fromU || 'นิ้ว';
    const t = toU || 'นิ้ว';
    if (f === t) return n;
    return f === 'นิ้ว' && t === 'ซม.' ? +(n * 2.54).toFixed(1) : +(n / 2.54).toFixed(1);
  }

  function syncMeasureUnitLabels() {
    const u = state.measureUnit || 'นิ้ว';
    measureUnitSelect.value = u;
    document.getElementById('mWaistLabel').textContent = `รอบเอว (${u})`;
    document.getElementById('mChestLabel').textContent = `รอบอก (${u})`;
    document.getElementById('mArmLabel').textContent = `รอบแขนตอนเบ่ง (${u})`;
    document.getElementById('mThighLabel').textContent = `รอบต้นขา (${u})`;
  }

  measureUnitSelect.addEventListener('change', () => {
    state.measureUnit = measureUnitSelect.value;
    saveState();
    renderTracker();
  });

  function renderTracker() {
    syncMeasureUnitLabels();

    // 7-day average weight
    const recent7 = state.weightLogs.slice(0, 7);
    const avg7 = recent7.length
      ? +(recent7.reduce((sum, l) => sum + parseFloat(l.weight), 0) / recent7.length).toFixed(1)
      : null;
    const wDelta = avg7 !== null ? +(avg7 - HUB_DATA.inbody.weight.val).toFixed(1) : null;

    const u = state.measureUnit || 'นิ้ว';
    const latestM = state.measureLogs[0];
    const latestWaist = latestM ? convertLen(latestM.waist, latestM.unit, u) : null;
    const baseWaist = convertLen(HUB_DATA.profile.baselineWaistIn, 'นิ้ว', u);
    const waistDelta = latestWaist !== null ? +(latestWaist - baseWaist).toFixed(1) : null;

    trackerSummaryEl.innerHTML = `
      <div class="summary-card">
        <div class="summary-label">เฉลี่ย 7 วัน (kg)</div>
        <div class="summary-val">${avg7 !== null ? avg7 : '77.4'}</div>
        <div class="summary-delta ${wDelta !== null && wDelta <= 0 ? 'good' : ''}">${wDelta !== null ? `${wDelta > 0 ? '+' : ''}${wDelta} kg` : 'Baseline'}</div>
      </div>
      <div class="summary-card">
        <div class="summary-label">รอบเอว (${u})</div>
        <div class="summary-val">${latestWaist !== null ? latestWaist : baseWaist}</div>
        <div class="summary-delta ${waistDelta !== null && waistDelta < 0 ? 'good' : ''}">${waistDelta !== null ? `${waistDelta > 0 ? '+' : ''}${waistDelta} ${u}` : 'Baseline'}</div>
      </div>
      <div class="summary-card">
        <div class="summary-label">ฝึกสะสม</div>
        <div class="summary-val">${state.workoutSessions.length}</div>
        <div class="summary-delta">ครั้ง</div>
      </div>
    `;

    // Weight Chart (last 14 entries)
    const chartLogs = [...state.weightLogs].reverse().slice(-14);
    if (chartLogs.length < 2) {
      weightTrendNoteEl.textContent = 'ชั่งตอนเช้าหลังเข้าห้องน้ำ 4–7 วัน/สัปดาห์ (บันทึกอย่างน้อย 2 ครั้งเพื่อดูกราฟ)';
      weightChartWrapEl.innerHTML = `<p class="muted">ยังไม่มีข้อมูลเพียงพอสำหรับสร้างกราฟ</p>`;
    } else {
      weightTrendNoteEl.textContent = `ค่าเฉลี่ย 7 วันล่าสุด: ${avg7} kg (เทียบ Baseline 77.4 kg: ${wDelta > 0 ? '+' : ''}${wDelta} kg)`;
      const vals = chartLogs.map((l) => parseFloat(l.weight));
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
        y: padTop + ((yMax - parseFloat(l.weight)) / (yMax - yMin)) * plotH,
        v: l.weight,
        date: l.date
      }));
      const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
      const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${H - padBottom} L ${pts[0].x.toFixed(1)} ${H - padBottom} Z`;

      weightChartWrapEl.innerHTML = `
        <svg class="chart-svg" viewBox="0 0 ${W} ${H}">
          <defs>
            <linearGradient id="sageGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="var(--accent)" stop-opacity="0.02"/>
            </linearGradient>
          </defs>
          <path d="${areaPath}" fill="url(#sageGrad)"/>
          <path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          ${pts.map((p) => `
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="var(--accent)" stroke="var(--surface)" stroke-width="2"/>
            <text x="${p.x.toFixed(1)}" y="${(p.y - 9).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">${p.v}</text>
            <text x="${p.x.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">${p.date.split(' ').slice(0, 2).join(' ')}</text>
          `).join('')}
        </svg>
      `;
    }

    weightHistoryListEl.innerHTML = state.weightLogs.length
      ? state.weightLogs.slice(0, 7).map((l) => `
          <div class="history-item">
            <span>${l.date}</span>
            <div style="display:flex;align-items:center;gap:10px;">
              <strong>${l.weight} kg</strong>
              <button class="btn-ghost btn-sm" data-del-w="${l.id}">ลบ</button>
            </div>
          </div>
        `).join('')
      : `<p class="muted">ยังไม่มีบันทึกน้ำหนัก</p>`;

    weightHistoryListEl.querySelectorAll('[data-del-w]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!confirm('ลบบันทึกน้ำหนักนี้?')) return;
        state.weightLogs = state.weightLogs.filter((l) => l.id !== btn.dataset.delW);
        saveState();
        renderTracker();
      });
    });

    // Measurements History
    measureHistoryListEl.innerHTML = state.measureLogs.length
      ? state.measureLogs.map((m) => {
          const mu = m.unit || 'นิ้ว';
          const parts = [
            `เอว ${m.waist}`,
            m.chest ? `อก ${m.chest}` : '',
            m.arm ? `แขน ${m.arm}` : '',
            m.thigh ? `ต้นขา ${m.thigh}` : ''
          ].filter(Boolean).join(' • ');
          return `
            <div class="history-item">
              <div><strong>${m.date}</strong><div class="muted">${parts} (${mu})</div></div>
              <button class="btn-ghost btn-sm" data-del-m="${m.id}">ลบ</button>
            </div>
          `;
        }).join('')
      : `<p class="muted">ยังไม่มีบันทึกสัดส่วน (Baseline: อก 40" • เอว 34")</p>`;

    measureHistoryListEl.querySelectorAll('[data-del-m]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!confirm('ลบบันทึกสัดส่วนนี้?')) return;
        state.measureLogs = state.measureLogs.filter((m) => m.id !== btn.dataset.delM);
        saveState();
        renderTracker();
      });
    });

    // PRs
    const prEntries = Object.entries(state.exercisePRs || {});
    prListEl.innerHTML = prEntries.length
      ? prEntries.sort((a, b) => b[1].weight - a[1].weight).map(([name, info]) => `
          <div class="pr-item">
            <div>
              <strong>${escapeHtml(name)}</strong>
              <div class="muted">${info.reps} ครั้ง • ${info.date}</div>
            </div>
            <span class="pr-weight">${info.weight} kg</span>
          </div>
        `).join('')
      : `<p class="muted">กรอกน้ำหนักในหน้า Workout หรือเพิ่มท่าหลักด้านบน</p>`;

    // Session History
    sessionHistoryListEl.innerHTML = state.workoutSessions.length
      ? state.workoutSessions.slice(0, 10).map((s) => `
          <div class="history-item">
            <div><strong>${s.date}</strong> <span class="muted">— ${escapeHtml(s.title)}</span></div>
            <div style="display:flex;align-items:center;gap:8px;">
              ${s.cardio ? `<span class="pill pill-sage">Cardio ✓</span>` : ''}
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

  document.getElementById('weightLogForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('morningWeightInput').value.trim();
    if (!val) return;
    state.weightLogs.unshift({
      id: String(Date.now()),
      date: todayShortTH(),
      isoDate: localDateKey(),
      weight: parseFloat(val).toFixed(1)
    });
    saveState();
    e.target.reset();
    renderTracker();
    showToast('บันทึกน้ำหนักแล้ว');
  });

  document.getElementById('measureForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const waist = document.getElementById('mWaist').value.trim();
    if (!waist) return;
    state.measureLogs.unshift({
      id: String(Date.now()),
      date: todayShortTH(),
      unit: state.measureUnit || 'นิ้ว',
      waist,
      chest: document.getElementById('mChest').value.trim(),
      arm: document.getElementById('mArm').value.trim(),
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
    a.download = `dan-recomp-hub-backup-${localDateKey()}.json`;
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
        // ignore invalid JSON
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  function renderAll() {
    renderOverview();
    renderWorkout();
    renderNutrition();
    renderCalories();
    renderTracker();
  }

  renderAll();
  switchTab(state.activeTab || 'overview');

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
