(() => {
  'use strict';

  const STORAGE_KEY = 'gharchef_state_v1';
  const CATEGORIES = ['All', 'Burgers', 'Sandwiches', 'Pasta', 'Maggi/Snacks', 'Beverages'];

  // Persistent User State
  let state = loadState();

  // Ephemeral UI State
  let activeTab = 'home';
  let selectedCategory = 'All';
  let searchQuery = '';
  let vegOnly = false;
  let activeRecipeId = null;

  // Cooking Mode Ephemeral State
  let currentStepIdx = 0;
  let cookingViewMode = 'focus'; // 'focus' | 'list'
  let stepTimers = {}; // { [stepIdx]: { total, remaining, running, finished, intervalId } }
  let wakeLockSentinel = null;
  let wakeLockDesired = false;
  let deferredInstallPrompt = null;
  let toastTimeout = null;

  // DOM References
  const $ = (id) => document.getElementById(id);
  const els = {
    searchInput: $('searchInput'),
    clearSearchBtn: $('clearSearchBtn'),
    vegFilterBtn: $('vegFilterBtn'),
    categoryChips: $('categoryChips'),
    recipeCountLabel: $('recipeCountLabel'),
    recipeGrid: $('recipeGrid'),
    emptySearchState: $('emptySearchState'),
    resetFiltersBtn: $('resetFiltersBtn'),
    savedGrid: $('savedGrid'),
    emptySavedState: $('emptySavedState'),
    savedBadge: $('savedBadge'),
    missingBadge: $('missingBadge'),
    missingListContainer: $('missingListContainer'),
    emptyMissingState: $('emptyMissingState'),
    copyAllMissingBtn: $('copyAllMissingBtn'),
    installPwaBtn: $('installPwaBtn'),

    // Detail View
    recipeDetailView: $('recipeDetailView'),
    backFromDetailBtn: $('backFromDetailBtn'),
    detailHeaderTitle: $('detailHeaderTitle'),
    detailFavBtn: $('detailFavBtn'),
    detailHero: $('detailHero'),
    servingsDecBtn: $('servingsDecBtn'),
    servingsIncBtn: $('servingsIncBtn'),
    servingsValue: $('servingsValue'),
    spiceDivider: $('spiceDivider'),
    spiceControlWrap: $('spiceControlWrap'),
    spicePills: $('spicePills'),
    spiceNoteText: $('spiceNoteText'),
    ingredientProgressPill: $('ingredientProgressPill'),
    resetChecklistBtn: $('resetChecklistBtn'),
    copyMissingBtn: $('copyMissingBtn'),
    ingredientGroupsContainer: $('ingredientGroupsContainer'),
    startCookingBtn: $('startCookingBtn'),

    // Cooking Mode View
    cookingModeView: $('cookingModeView'),
    exitCookingBtn: $('exitCookingBtn'),
    cookingDishName: $('cookingDishName'),
    cookingStepCounter: $('cookingStepCounter'),
    wakeLockBtn: $('wakeLockBtn'),
    wakeLockLabel: $('wakeLockLabel'),
    cookingProgressFill: $('cookingProgressFill'),
    modeFocusBtn: $('modeFocusBtn'),
    modeListBtn: $('modeListBtn'),
    floatingTimerBanner: $('floatingTimerBanner'),
    floatingTimerText: $('floatingTimerText'),
    floatingTimerJumpBtn: $('floatingTimerJumpBtn'),
    focusModeContainer: $('focusModeContainer'),
    focusStepCard: $('focusStepCard'),
    fullListContainer: $('fullListContainer'),
    cookingFooter: $('cookingFooter'),
    prevStepBtn: $('prevStepBtn'),
    nextStepBtn: $('nextStepBtn'),

    toast: $('toast')
  };

  // --- State Persistence ---
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
          servingsByRecipe: parsed.servingsByRecipe || {},
          spiceByRecipe: parsed.spiceByRecipe || {},
          checkedIngredients: parsed.checkedIngredients || {},
          completedSteps: parsed.completedSteps || {}
        };
      }
    } catch (_) {
      // Ignore storage errors
    }
    return {
      favorites: [],
      servingsByRecipe: {},
      spiceByRecipe: {},
      checkedIngredients: {},
      completedSteps: {}
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors
    }
  }

  // --- Helpers ---
  function getRecipe(id) {
    return RECIPES.find((r) => r.id === id) || null;
  }

  function getServings(recipe) {
    const val = state.servingsByRecipe[recipe.id];
    if (typeof val === 'number' && val >= 1 && val <= 6) return val;
    return Math.min(6, Math.max(1, recipe.baseServings));
  }

  function getSpiceLevel(recipe) {
    return state.spiceByRecipe[recipe.id] || 'medium';
  }

  function formatQuantity(qty, unit, ratio, spiceSensitive, spiceLevel) {
    if (qty === null || qty === undefined) return unit;

    let scaled = qty * ratio;
    if (spiceSensitive) {
      if (spiceLevel === 'mild') scaled *= 0.6;
      else if (spiceLevel === 'spicy') scaled *= 1.5;
    }

    let rounded;
    if (unit === 'g' || unit === 'ml') {
      if (scaled >= 50) {
        rounded = Math.round(scaled / 5) * 5;
      } else {
        rounded = Math.max(1, Math.round(scaled));
      }
    } else if (unit === 'L') {
      rounded = Math.round(scaled * 4) / 4;
    } else {
      // Round to nearest 0.5 for spoons/pieces, or 0.25 if < 0.75
      if (scaled < 0.75) {
        rounded = Math.max(0.25, Math.round(scaled * 4) / 4);
      } else {
        rounded = Math.round(scaled * 2) / 2;
      }
    }

    const numStr = Number.isInteger(rounded) ? String(rounded) : String(rounded);
    const space = unit === 'g' || unit === 'ml' ? '' : ' ';
    return `${numStr}${space}${unit}`;
  }

  function formatTimeMMSS(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      els.toast.classList.remove('show');
    }, 2400);
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      // Fall through to textarea fallback
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  // --- Synthesized Web Audio Chime ---
  function playTimerChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [880, 1174.66, 1318.51]; // A5, D6, E6 warm kitchen bell
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.16);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.24, ctx.currentTime + idx * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.16 + 0.75);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.16);
        osc.stop(ctx.currentTime + idx * 0.16 + 0.8);
      });
    } catch (_) {
      // Ignore audio errors
    }
  }

  // --- Screen Wake Lock ---
  async function toggleWakeLock() {
    if (!('wakeLock' in navigator)) {
      showToast('Screen Wake Lock is not supported on this browser');
      return;
    }
    if (wakeLockDesired) {
      wakeLockDesired = false;
      if (wakeLockSentinel) {
        try { await wakeLockSentinel.release(); } catch (_) {}
        wakeLockSentinel = null;
      }
      updateWakeLockUI();
      showToast('Screen sleep restored');
    } else {
      wakeLockDesired = true;
      await acquireWakeLock();
    }
  }

  async function acquireWakeLock() {
    if (!('wakeLock' in navigator) || !wakeLockDesired) return;
    try {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
        updateWakeLockUI();
      });
      updateWakeLockUI();
      showToast('Screen will stay awake while cooking');
    } catch (_) {
      wakeLockDesired = false;
      updateWakeLockUI();
      showToast('Could not lock screen awake');
    }
  }

  function updateWakeLockUI() {
    const active = Boolean(wakeLockSentinel);
    els.wakeLockBtn.classList.toggle('active', active);
    els.wakeLockBtn.setAttribute('aria-pressed', String(active));
    els.wakeLockLabel.textContent = active ? 'Awake' : 'Screen';
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && wakeLockDesired && !els.cookingModeView.classList.contains('hidden')) {
      acquireWakeLock();
    }
  });

  // --- Home & Saved Rendering ---
  function renderCategoryChips() {
    els.categoryChips.innerHTML = CATEGORIES.map((cat) => `
      <button
        type="button"
        class="chip ${selectedCategory === cat ? 'active' : ''}"
        data-category="${cat}"
        role="tab"
        aria-selected="${selectedCategory === cat}"
      >${cat}</button>
    `).join('');
  }

  function createRecipeCardHTML(recipe) {
    const isSaved = state.favorites.includes(recipe.id);
    return `
      <article class="recipe-card" data-recipe-id="${recipe.id}">
        <div class="recipe-thumb" aria-hidden="true">${recipe.emoji}</div>
        <div class="recipe-card-body">
          <div class="recipe-card-top">
            <span class="fssai-dot ${recipe.isVeg ? 'veg' : 'nonveg'}" title="${recipe.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
            <span class="type-badge">${recipe.category}</span>
          </div>
          <h3 class="recipe-title">${recipe.title}</h3>
          <p class="recipe-tagline">${recipe.tagline}</p>
          <div class="recipe-meta">
            <span>⏱ ${recipe.prepTime} min</span>
            <span>• ${recipe.difficulty}</span>
            <span>• ${recipe.steps.length} steps</span>
          </div>
        </div>
        <button
          type="button"
          class="card-fav-btn ${isSaved ? 'saved' : ''}"
          data-fav-id="${recipe.id}"
          aria-label="${isSaved ? 'Remove from saved' : 'Save recipe'}"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </article>
    `;
  }

  function renderHomeRecipes() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = RECIPES.filter((r) => {
      if (selectedCategory !== 'All' && r.category !== selectedCategory) return false;
      if (vegOnly && !r.isVeg) return false;
      if (q) {
        const hay = `${r.title} ${r.category} ${r.tagline}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    els.recipeCountLabel.textContent = `${filtered.length} ${filtered.length === 1 ? 'recipe' : 'recipes'}`;

    if (filtered.length === 0) {
      els.recipeGrid.innerHTML = '';
      els.emptySearchState.classList.remove('hidden');
    } else {
      els.emptySearchState.classList.add('hidden');
      els.recipeGrid.innerHTML = filtered.map(createRecipeCardHTML).join('');
    }
  }

  function renderSavedRecipes() {
    const saved = RECIPES.filter((r) => state.favorites.includes(r.id));
    if (saved.length === 0) {
      els.savedGrid.innerHTML = '';
      els.emptySavedState.classList.remove('hidden');
    } else {
      els.emptySavedState.classList.add('hidden');
      els.savedGrid.innerHTML = saved.map(createRecipeCardHTML).join('');
    }
  }

  function getMissingItemsForRecipe(recipe) {
    const checkedMap = state.checkedIngredients[recipe.id] || {};
    const servings = getServings(recipe);
    const ratio = servings / recipe.baseServings;
    const spice = getSpiceLevel(recipe);
    const missing = [];
    let totalCount = 0;
    let checkedCount = 0;

    recipe.ingredientGroups.forEach((group) => {
      group.items.forEach((item) => {
        totalCount += 1;
        if (checkedMap[item.id]) {
          checkedCount += 1;
        } else {
          missing.push({
            name: item.name,
            qtyText: formatQuantity(item.qty, item.unit, ratio, item.spiceSensitive, spice)
          });
        }
      });
    });

    return { missing, totalCount, checkedCount, servings };
  }

  function renderMissingListTab() {
    const activeRecipes = [];
    RECIPES.forEach((recipe) => {
      const info = getMissingItemsForRecipe(recipe);
      if (info.checkedCount > 0 && info.missing.length > 0) {
        activeRecipes.push({ recipe, ...info });
      }
    });

    if (activeRecipes.length === 0) {
      els.missingListContainer.innerHTML = '';
      els.emptyMissingState.classList.remove('hidden');
      els.copyAllMissingBtn.classList.add('hidden');
    } else {
      els.emptyMissingState.classList.add('hidden');
      els.copyAllMissingBtn.classList.remove('hidden');
      els.missingListContainer.innerHTML = activeRecipes.map(({ recipe, missing, servings }) => `
        <div class="missing-recipe-card">
          <div class="missing-recipe-head">
            <h3>${recipe.emoji} ${recipe.title} (${servings} srv)</h3>
            <div class="missing-recipe-actions">
              <button type="button" class="btn-text-xs" data-open-recipe="${recipe.id}">Open</button>
              <button type="button" class="btn-text-xs" data-copy-recipe="${recipe.id}">Copy</button>
            </div>
          </div>
          <ul class="missing-items-ul">
            ${missing.map((m) => `
              <li>
                <span>• ${m.name}</span>
                <span class="missing-qty">${m.qtyText}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      `).join('');
    }
  }

  function updateNavBadges() {
    const favCount = state.favorites.length;
    els.savedBadge.textContent = favCount;
    els.savedBadge.classList.toggle('hidden', favCount === 0);

    let missingRecipeCount = 0;
    RECIPES.forEach((r) => {
      const info = getMissingItemsForRecipe(r);
      if (info.checkedCount > 0 && info.missing.length > 0) {
        missingRecipeCount += 1;
      }
    });
    els.missingBadge.textContent = missingRecipeCount;
    els.missingBadge.classList.toggle('hidden', missingRecipeCount === 0);
  }

  function toggleFavorite(recipeId) {
    const idx = state.favorites.indexOf(recipeId);
    if (idx === -1) {
      state.favorites.push(recipeId);
      showToast('Saved to Favorites');
    } else {
      state.favorites.splice(idx, 1);
      showToast('Removed from Favorites');
    }
    saveState();
    updateNavBadges();
    renderHomeRecipes();
    renderSavedRecipes();
    if (activeRecipeId === recipeId) {
      const isSaved = state.favorites.includes(recipeId);
      els.detailFavBtn.classList.toggle('saved', isSaved);
    }
  }

  // --- Recipe Detail & Setup View ---
  function openRecipeDetail(recipeId) {
    const recipe = getRecipe(recipeId);
    if (!recipe) return;
    activeRecipeId = recipeId;

    const isSaved = state.favorites.includes(recipeId);
    els.detailFavBtn.classList.toggle('saved', isSaved);
    els.detailHeaderTitle.textContent = recipe.category;

    els.detailHero.innerHTML = `
      <div class="detail-hero-top">
        <div class="detail-emoji">${recipe.emoji}</div>
        <div>
          <div class="detail-badges">
            <span class="fssai-dot ${recipe.isVeg ? 'veg' : 'nonveg'}"></span>
            <span class="type-badge">${recipe.category}</span>
          </div>
          <h2 class="detail-title">${recipe.title}</h2>
        </div>
      </div>
      <p class="detail-tagline">${recipe.tagline}</p>
      <div class="detail-stats">
        <span class="stat-pill">⏱ ${recipe.prepTime} mins</span>
        <span class="stat-pill">📊 ${recipe.difficulty}</span>
        <span class="stat-pill">🍳 ${recipe.steps.length} steps</span>
      </div>
    `;

    renderSetupAndIngredients();
    els.recipeDetailView.classList.remove('hidden');
    els.detailScroll.scrollTop = 0;
  }

  function renderSetupAndIngredients() {
    const recipe = getRecipe(activeRecipeId);
    if (!recipe) return;

    const servings = getServings(recipe);
    const ratio = servings / recipe.baseServings;
    const spice = getSpiceLevel(recipe);

    els.servingsValue.textContent = servings;
    els.servingsDecBtn.disabled = servings <= 1;
    els.servingsIncBtn.disabled = servings >= 6;

    if (recipe.hasSpiceToggle) {
      els.spiceDivider.classList.remove('hidden');
      els.spiceControlWrap.classList.remove('hidden');
      els.spicePills.querySelectorAll('.spice-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.spice === spice);
      });
      els.spiceNoteText.textContent = recipe.spiceNotes ? recipe.spiceNotes[spice] : '';
    } else {
      els.spiceDivider.classList.add('hidden');
      els.spiceControlWrap.classList.add('hidden');
    }

    const checkedMap = state.checkedIngredients[recipe.id] || {};
    let totalItems = 0;
    let checkedCount = 0;

    els.ingredientGroupsContainer.innerHTML = recipe.ingredientGroups.map((group) => {
      const itemsHtml = group.items.map((item) => {
        totalItems += 1;
        const isChecked = Boolean(checkedMap[item.id]);
        if (isChecked) checkedCount += 1;
        const qtyStr = formatQuantity(item.qty, item.unit, ratio, item.spiceSensitive, spice);

        return `
          <div class="ingredient-item ${isChecked ? 'checked' : ''}" data-item-id="${item.id}" role="checkbox" aria-checked="${isChecked}" tabindex="0">
            <span class="custom-check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </span>
            <span class="ingredient-name">${item.name}</span>
            <span class="ingredient-qty">${qtyStr}</span>
          </div>
        `;
      }).join('');

      return `
        <div class="ingredient-group">
          <div class="group-title">${group.groupName}</div>
          ${itemsHtml}
        </div>
      `;
    }).join('');

    els.ingredientProgressPill.textContent = `${checkedCount} / ${totalItems} ready`;
    updateNavBadges();
    renderMissingListTab();
  }

  function toggleIngredientCheck(itemId) {
    if (!activeRecipeId) return;
    if (!state.checkedIngredients[activeRecipeId]) {
      state.checkedIngredients[activeRecipeId] = {};
    }
    const map = state.checkedIngredients[activeRecipeId];
    if (map[itemId]) {
      delete map[itemId];
    } else {
      map[itemId] = true;
    }
    saveState();
    renderSetupAndIngredients();
  }

  async function copyMissingForRecipe(recipeId) {
    const recipe = getRecipe(recipeId);
    if (!recipe) return;
    const { missing, servings } = getMissingItemsForRecipe(recipe);
    if (missing.length === 0) {
      showToast('All ingredients are already checked!');
      return;
    }
    const lines = [
      `🛒 ${recipe.title} (${servings} ${servings === 1 ? 'serving' : 'servings'}) — Missing Items:`,
      ...missing.map((m) => `• ${m.name} (${m.qtyText})`)
    ];
    const ok = await copyToClipboard(lines.join('\n'));
    showToast(ok ? `Copied ${missing.length} missing items!` : 'Copy failed');
  }

  // --- Guided Cooking Mode ---
  function clearAllTimers() {
    Object.values(stepTimers).forEach((t) => {
      if (t.intervalId) clearInterval(t.intervalId);
    });
    stepTimers = {};
  }

  function openCookingMode() {
    const recipe = getRecipe(activeRecipeId);
    if (!recipe) return;

    clearAllTimers();
    currentStepIdx = 0;
    cookingViewMode = 'focus';
    els.cookingDishName.textContent = recipe.title;
    els.cookingModeView.classList.remove('hidden');
    renderCookingMode();
  }

  function closeCookingMode() {
    clearAllTimers();
    if (wakeLockSentinel) {
      wakeLockSentinel.release().catch(() => {});
      wakeLockSentinel = null;
    }
    wakeLockDesired = false;
    updateWakeLockUI();
    els.cookingModeView.classList.add('hidden');
  }

  function getOrInitTimer(stepIdx, totalSeconds) {
    if (!stepTimers[stepIdx]) {
      stepTimers[stepIdx] = {
        total: totalSeconds,
        remaining: totalSeconds,
        running: false,
        finished: false,
        intervalId: null
      };
    }
    return stepTimers[stepIdx];
  }

  function startTimer(stepIdx, totalSeconds) {
    const timer = getOrInitTimer(stepIdx, totalSeconds);
    if (timer.running) return;
    if (timer.remaining <= 0) {
      timer.remaining = timer.total;
      timer.finished = false;
    }
    timer.running = true;
    timer.intervalId = setInterval(() => {
      timer.remaining -= 1;
      if (timer.remaining <= 0) {
        timer.remaining = 0;
        timer.running = false;
        timer.finished = true;
        clearInterval(timer.intervalId);
        timer.intervalId = null;
        playTimerChime();
        showToast(`⏰ Step ${stepIdx + 1} timer done!`);
      }
      updateTimerDOM();
    }, 1000);
    updateTimerDOM();
  }

  function pauseTimer(stepIdx) {
    const timer = stepTimers[stepIdx];
    if (!timer || !timer.running) return;
    timer.running = false;
    clearInterval(timer.intervalId);
    timer.intervalId = null;
    updateTimerDOM();
  }

  function resetTimer(stepIdx) {
    const timer = stepTimers[stepIdx];
    if (!timer) return;
    timer.running = false;
    timer.finished = false;
    clearInterval(timer.intervalId);
    timer.intervalId = null;
    timer.remaining = timer.total;
    updateTimerDOM();
  }

  function updateTimerDOM() {
    // Re-render current timer display without tearing down whole card if in focus mode
    const recipe = getRecipe(activeRecipeId);
    if (!recipe) return;

    const timerBox = document.querySelector('.timer-box[data-step-idx]');
    if (timerBox) {
      const idx = Number(timerBox.dataset.stepIdx);
      const step = recipe.steps[idx];
      if (step && step.timerSeconds) {
        const timer = getOrInitTimer(idx, step.timerSeconds);
        timerBox.outerHTML = renderTimerBoxHTML(idx, timer);
      }
    }

    // Update list view timer displays if visible
    document.querySelectorAll('.list-timer-display[data-step-idx]').forEach((el) => {
      const idx = Number(el.dataset.stepIdx);
      const timer = stepTimers[idx];
      if (timer) {
        el.textContent = formatTimeMMSS(timer.remaining);
      }
    });

    updateFloatingTimerBanner();
  }

  function updateFloatingTimerBanner() {
    const runningEntry = Object.entries(stepTimers).find(
      ([idx, t]) => t.running && (cookingViewMode === 'list' || Number(idx) !== currentStepIdx)
    );
    if (runningEntry && cookingViewMode === 'focus') {
      const [idx, t] = runningEntry;
      els.floatingTimerText.textContent = `⏱ Step ${Number(idx) + 1} timer: ${formatTimeMMSS(t.remaining)}`;
      els.floatingTimerJumpBtn.dataset.jumpStep = idx;
      els.floatingTimerBanner.classList.remove('hidden');
    } else {
      els.floatingTimerBanner.classList.add('hidden');
    }
  }

  function renderTimerBoxHTML(stepIdx, timer) {
    const stateClass = timer.finished ? 'finished' : timer.running ? 'running' : '';
    const label = timer.finished
      ? 'Timer Complete!'
      : timer.running
      ? 'Timer Running'
      : 'Smart Step Timer';

    let controlsHTML = '';
    if (timer.running) {
      controlsHTML = `
        <button type="button" class="btn-timer-secondary" data-timer-action="pause" data-step-idx="${stepIdx}">Pause</button>
        <button type="button" class="btn-timer-secondary" data-timer-action="reset" data-step-idx="${stepIdx}">Reset</button>
      `;
    } else if (timer.remaining < timer.total && !timer.finished) {
      controlsHTML = `
        <button type="button" class="btn-timer-start" data-timer-action="start" data-step-idx="${stepIdx}">Resume</button>
        <button type="button" class="btn-timer-secondary" data-timer-action="reset" data-step-idx="${stepIdx}">Reset</button>
      `;
    } else {
      controlsHTML = `
        <button type="button" class="btn-timer-start" data-timer-action="start" data-step-idx="${stepIdx}">
          ${timer.finished ? 'Restart' : `Start ${formatTimeMMSS(timer.total)} Timer`}
        </button>
      `;
    }

    return `
      <div class="timer-box ${stateClass}" data-step-idx="${stepIdx}">
        <div>
          <span class="timer-label">${label}</span>
          <span class="timer-display">${formatTimeMMSS(timer.remaining)}</span>
        </div>
        <div class="timer-controls">
          ${controlsHTML}
        </div>
      </div>
    `;
  }

  function renderCookingMode() {
    const recipe = getRecipe(activeRecipeId);
    if (!recipe) return;

    const totalSteps = recipe.steps.length;
    const completedMap = state.completedSteps[recipe.id] || {};
    const step = recipe.steps[currentStepIdx];
    const isStepDone = Boolean(completedMap[currentStepIdx]);

    els.cookingStepCounter.textContent = `Step ${currentStepIdx + 1} of ${totalSteps}`;
    const pct = Math.round(((currentStepIdx + 1) / totalSteps) * 100);
    els.cookingProgressFill.style.width = `${pct}%`;

    els.modeFocusBtn.classList.toggle('active', cookingViewMode === 'focus');
    els.modeListBtn.classList.toggle('active', cookingViewMode === 'list');
    els.modeFocusBtn.setAttribute('aria-selected', String(cookingViewMode === 'focus'));
    els.modeListBtn.setAttribute('aria-selected', String(cookingViewMode === 'list'));

    if (cookingViewMode === 'focus') {
      els.focusModeContainer.classList.remove('hidden');
      els.cookingFooter.classList.remove('hidden');
      els.fullListContainer.classList.add('hidden');

      let timerHTML = '';
      if (step.timerSeconds) {
        const timer = getOrInitTimer(currentStepIdx, step.timerSeconds);
        timerHTML = renderTimerBoxHTML(currentStepIdx, timer);
      }

      els.focusStepCard.innerHTML = `
        <div>
          <span class="step-badge ${isStepDone ? 'done' : ''}">
            ${isStepDone ? '✓ Completed' : `Step ${currentStepIdx + 1}`}
          </span>
          <h2 class="step-title">${step.title}</h2>
          <p class="step-instruction">${step.instruction}</p>
          ${step.tip ? `<div class="step-tip"><strong>Chef Tip:</strong> ${step.tip}</div>` : ''}
        </div>
        ${timerHTML}
      `;

      els.prevStepBtn.disabled = currentStepIdx === 0;
      const isLast = currentStepIdx === totalSteps - 1;
      els.nextStepBtn.textContent = isLast ? 'Finish Dish 🎉' : 'Mark Done & Next →';
      els.nextStepBtn.classList.toggle('finish', isLast);
    } else {
      els.focusModeContainer.classList.add('hidden');
      els.cookingFooter.classList.add('hidden');
      els.fullListContainer.classList.remove('hidden');

      els.fullListContainer.innerHTML = recipe.steps.map((s, idx) => {
        const done = Boolean(completedMap[idx]);
        let miniTimer = '';
        if (s.timerSeconds) {
          const t = getOrInitTimer(idx, s.timerSeconds);
          miniTimer = `
            <div class="timer-controls">
              <button type="button" class="btn-outline-sm list-timer-display" data-step-idx="${idx}" data-timer-action="${t.running ? 'pause' : 'start'}">
                ⏱ ${formatTimeMMSS(t.remaining)} ${t.running ? '(Pause)' : ''}
              </button>
            </div>
          `;
        }
        return `
          <div class="full-step-item ${done ? 'done' : ''}">
            <div class="full-step-head">
              <div class="full-step-left" data-toggle-step="${idx}">
                <span class="full-step-num">${done ? '✓' : idx + 1}</span>
                <span class="full-step-title">${s.title}</span>
              </div>
              ${miniTimer}
            </div>
            <p class="full-step-desc">${s.instruction}</p>
          </div>
        `;
      }).join('');
    }

    updateFloatingTimerBanner();
  }

  // --- Event Listeners ---
  function bindEvents() {
    // Bottom Navigation
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        document.querySelectorAll('.nav-item').forEach((b) => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.tab-view').forEach((v) => v.classList.remove('active'));
        $(`tab-${activeTab}`).classList.add('active');
        if (activeTab === 'saved') renderSavedRecipes();
        if (activeTab === 'missing') renderMissingListTab();
      });
    });

    // Search & Filters
    els.searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      els.clearSearchBtn.classList.toggle('hidden', !searchQuery);
      renderHomeRecipes();
    });

    els.clearSearchBtn.addEventListener('click', () => {
      searchQuery = '';
      els.searchInput.value = '';
      els.clearSearchBtn.classList.add('hidden');
      renderHomeRecipes();
    });

    els.vegFilterBtn.addEventListener('click', () => {
      vegOnly = !vegOnly;
      els.vegFilterBtn.classList.toggle('active', vegOnly);
      els.vegFilterBtn.setAttribute('aria-pressed', String(vegOnly));
      renderHomeRecipes();
    });

    els.categoryChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      selectedCategory = chip.dataset.category;
      renderCategoryChips();
      renderHomeRecipes();
    });

    els.resetFiltersBtn.addEventListener('click', () => {
      searchQuery = '';
      els.searchInput.value = '';
      els.clearSearchBtn.classList.add('hidden');
      selectedCategory = 'All';
      vegOnly = false;
      els.vegFilterBtn.classList.remove('active');
      renderCategoryChips();
      renderHomeRecipes();
    });

    // Recipe Card Clicks (Home & Saved)
    [els.recipeGrid, els.savedGrid].forEach((grid) => {
      grid.addEventListener('click', (e) => {
        const favBtn = e.target.closest('[data-fav-id]');
        if (favBtn) {
          e.stopPropagation();
          toggleFavorite(favBtn.dataset.favId);
          return;
        }
        const card = e.target.closest('.recipe-card');
        if (card) {
          openRecipeDetail(card.dataset.recipeId);
        }
      });
    });

    // Missing List Tab Actions
    els.missingListContainer.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-recipe]');
      if (openBtn) {
        openRecipeDetail(openBtn.dataset.openRecipe);
        return;
      }
      const copyBtn = e.target.closest('[data-copy-recipe]');
      if (copyBtn) {
        copyMissingForRecipe(copyBtn.dataset.copyRecipe);
      }
    });

    els.copyAllMissingBtn.addEventListener('click', async () => {
      const sections = [];
      RECIPES.forEach((recipe) => {
        const info = getMissingItemsForRecipe(recipe);
        if (info.checkedCount > 0 && info.missing.length > 0) {
          sections.push(
            `🛒 ${recipe.title} (${info.servings} srv):\n` +
            info.missing.map((m) => `• ${m.name} (${m.qtyText})`).join('\n')
          );
        }
      });
      if (sections.length === 0) return;
      const ok = await copyToClipboard(sections.join('\n\n'));
      showToast(ok ? 'Copied all missing items!' : 'Copy failed');
    });

    // Detail View Controls
    els.backFromDetailBtn.addEventListener('click', () => {
      els.recipeDetailView.classList.add('hidden');
      activeRecipeId = null;
    });

    els.detailFavBtn.addEventListener('click', () => {
      if (activeRecipeId) toggleFavorite(activeRecipeId);
    });

    els.servingsDecBtn.addEventListener('click', () => {
      const recipe = getRecipe(activeRecipeId);
      if (!recipe) return;
      const cur = getServings(recipe);
      if (cur > 1) {
        state.servingsByRecipe[recipe.id] = cur - 1;
        saveState();
        renderSetupAndIngredients();
      }
    });

    els.servingsIncBtn.addEventListener('click', () => {
      const recipe = getRecipe(activeRecipeId);
      if (!recipe) return;
      const cur = getServings(recipe);
      if (cur < 6) {
        state.servingsByRecipe[recipe.id] = cur + 1;
        saveState();
        renderSetupAndIngredients();
      }
    });

    els.spicePills.addEventListener('click', (e) => {
      const pill = e.target.closest('.spice-pill');
      if (!pill || !activeRecipeId) return;
      state.spiceByRecipe[activeRecipeId] = pill.dataset.spice;
      saveState();
      renderSetupAndIngredients();
    });

    els.ingredientGroupsContainer.addEventListener('click', (e) => {
      const row = e.target.closest('.ingredient-item');
      if (row) toggleIngredientCheck(row.dataset.itemId);
    });

    els.resetChecklistBtn.addEventListener('click', () => {
      if (!activeRecipeId) return;
      delete state.checkedIngredients[activeRecipeId];
      saveState();
      renderSetupAndIngredients();
      showToast('Checklist cleared');
    });

    els.copyMissingBtn.addEventListener('click', () => {
      if (activeRecipeId) copyMissingForRecipe(activeRecipeId);
    });

    els.startCookingBtn.addEventListener('click', openCookingMode);

    // Cooking Mode Controls
    els.exitCookingBtn.addEventListener('click', closeCookingMode);
    els.wakeLockBtn.addEventListener('click', toggleWakeLock);

    els.modeFocusBtn.addEventListener('click', () => {
      cookingViewMode = 'focus';
      renderCookingMode();
    });

    els.modeListBtn.addEventListener('click', () => {
      cookingViewMode = 'list';
      renderCookingMode();
    });

    els.prevStepBtn.addEventListener('click', () => {
      if (currentStepIdx > 0) {
        currentStepIdx -= 1;
        renderCookingMode();
      }
    });

    els.nextStepBtn.addEventListener('click', () => {
      const recipe = getRecipe(activeRecipeId);
      if (!recipe) return;
      if (!state.completedSteps[recipe.id]) {
        state.completedSteps[recipe.id] = {};
      }
      state.completedSteps[recipe.id][currentStepIdx] = true;
      saveState();

      if (currentStepIdx < recipe.steps.length - 1) {
        currentStepIdx += 1;
        renderCookingMode();
      } else {
        showToast('🎉 Dish complete! Enjoy your meal!');
        closeCookingMode();
      }
    });

    // Timer button delegation in Focus & Full List modes
    els.cookingModeView.addEventListener('click', (e) => {
      const timerBtn = e.target.closest('[data-timer-action]');
      if (timerBtn) {
        const action = timerBtn.dataset.timerAction;
        const idx = Number(timerBtn.dataset.stepIdx);
        const recipe = getRecipe(activeRecipeId);
        const step = recipe && recipe.steps[idx];
        if (!step || !step.timerSeconds) return;

        if (action === 'start') startTimer(idx, step.timerSeconds);
        else if (action === 'pause') pauseTimer(idx);
        else if (action === 'reset') resetTimer(idx);
        return;
      }

      const toggleStep = e.target.closest('[data-toggle-step]');
      if (toggleStep && activeRecipeId) {
        const idx = Number(toggleStep.dataset.toggleStep);
        if (!state.completedSteps[activeRecipeId]) {
          state.completedSteps[activeRecipeId] = {};
        }
        const map = state.completedSteps[activeRecipeId];
        if (map[idx]) delete map[idx];
        else map[idx] = true;
        saveState();
        renderCookingMode();
      }
    });

    els.floatingTimerJumpBtn.addEventListener('click', () => {
      const idx = Number(els.floatingTimerJumpBtn.dataset.jumpStep);
      if (!Number.isNaN(idx)) {
        currentStepIdx = idx;
        cookingViewMode = 'focus';
        renderCookingMode();
      }
    });

    // PWA Install Prompt
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      els.installPwaBtn.classList.remove('hidden');
    });

    els.installPwaBtn.addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      const { outcome } = await deferredInstallPrompt.userChoice;
      if (outcome === 'accepted') {
        els.installPwaBtn.classList.add('hidden');
      }
      deferredInstallPrompt = null;
    });
  }

  // --- Service Worker Registration ---
  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {
          // SW registration may fail on file:// or non-HTTPS localhost variants
        });
      });
    }
  }

  // --- Init ---
  function init() {
    renderCategoryChips();
    renderHomeRecipes();
    renderSavedRecipes();
    renderMissingListTab();
    updateNavBadges();
    bindEvents();
    registerServiceWorker();
  }

  init();
})();
