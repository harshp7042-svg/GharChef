(() => {
  'use strict';

  const STORAGE_KEY = 'gharchef_state_v1';
  const CATEGORIES = [
    'All',
    'Delivery Fast',
    'Burgers',
    'South Indian',
    'North Indian',
    'High-Protein',
    'Breakfast',
    'Street Snacks',
    'Mains & Rice',
    'Sandwiches',
    'Pasta',
    'Maggi/Snacks',
    'Beverages',
    'Drinks & Desserts'
  ];
  const CATEGORY_EMOJIS = {
    'Delivery Fast': '📦',
    'Burgers': '🍔',
    'South Indian': '🥞',
    'North Indian': '🥘',
    'High-Protein': '🥗',
    'Breakfast': '🥣',
    'Street Snacks': '🌶️',
    'Mains & Rice': '🍛',
    'Sandwiches': '🥪',
    'Pasta': '🍝',
    'Maggi/Snacks': '🍜',
    'Beverages': '☕',
    'Drinks & Desserts': '🥭'
  };

  // Persistent User State
  let state = loadState();

  // Ephemeral UI State
  let activeTab = 'home';
  let selectedCategory = 'All';
  let searchQuery = '';
  let vegOnly = false;
  let pantryExpanded = false;
  let missingViewMode = 'byRecipe'; // 'byRecipe' | 'merged'
  let activeRecipeId = null;
  let editingRecipeId = null;

  // Cooking Mode Ephemeral State
  let currentStepIdx = 0;
  let cookingViewMode = 'focus'; // 'focus' | 'list'
  let stepTimers = {};
  let wakeLockSentinel = null;
  let wakeLockDesired = false;
  let isSpeaking = false;
  let deferredInstallPrompt = null;
  let toastTimeout = null;

  // DOM References
  const $ = (id) => document.getElementById(id);
  const els = {
    addRecipeBtn: $('addRecipeBtn'),
    installPwaBtn: $('installPwaBtn'),
    searchInput: $('searchInput'),
    clearSearchBtn: $('clearSearchBtn'),
    vegFilterBtn: $('vegFilterBtn'),
    categoryChips: $('categoryChips'),
    pantryToggleBtn: $('pantryToggleBtn'),
    pantryActiveCount: $('pantryActiveCount'),
    pantryBody: $('pantryBody'),
    pantryChips: $('pantryChips'),
    clearPantryBtn: $('clearPantryBtn'),
    recipeCountLabel: $('recipeCountLabel'),
    recipeGrid: $('recipeGrid'),
    emptySearchState: $('emptySearchState'),
    resetFiltersBtn: $('resetFiltersBtn'),
    savedGrid: $('savedGrid'),
    emptySavedState: $('emptySavedState'),
    savedBadge: $('savedBadge'),
    missingBadge: $('missingBadge'),
    missingByRecipeBtn: $('missingByRecipeBtn'),
    missingMergedBtn: $('missingMergedBtn'),
    missingTopActions: $('missingTopActions'),
    copyAllMissingBtn: $('copyAllMissingBtn'),
    whatsappShareBtn: $('whatsappShareBtn'),
    clearMissingListBtn: $('clearMissingListBtn'),
    missingListContainer: $('missingListContainer'),
    emptyMissingState: $('emptyMissingState'),

    // Detail View
    recipeDetailView: $('recipeDetailView'),
    backFromDetailBtn: $('backFromDetailBtn'),
    detailHeaderTitle: $('detailHeaderTitle'),
    editCustomRecipeBtn: $('editCustomRecipeBtn'),
    deleteCustomRecipeBtn: $('deleteCustomRecipeBtn'),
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
    detailPackingTip: $('detailPackingTip'),
    startCookingBtn: $('startCookingBtn'),

    // Cooking Mode View
    cookingModeView: $('cookingModeView'),
    exitCookingBtn: $('exitCookingBtn'),
    cookingDishName: $('cookingDishName'),
    cookingStepCounter: $('cookingStepCounter'),
    readStepBtn: $('readStepBtn'),
    readStepLabel: $('readStepLabel'),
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

    // Swap Modal
    swapModal: $('swapModal'),
    closeSwapModalBtn: $('closeSwapModalBtn'),
    swapModalTitle: $('swapModalTitle'),
    swapModalSub: $('swapModalSub'),
    swapModalRatio: $('swapModalRatio'),

    // Custom Recipe Editor
    recipeEditorModal: $('recipeEditorModal'),
    closeEditorBtn: $('closeEditorBtn'),
    editorModalTitle: $('editorModalTitle'),
    saveRecipeFormBtn: $('saveRecipeFormBtn'),
    edTitle: $('edTitle'),
    edImage: $('edImage'),
    edCategory: $('edCategory'),
    edDifficulty: $('edDifficulty'),
    edPrepTime: $('edPrepTime'),
    edServings: $('edServings'),
    edVeg: $('edVeg'),
    edIngredientsList: $('edIngredientsList'),
    addEdIngredientBtn: $('addEdIngredientBtn'),
    edStepsList: $('edStepsList'),
    addEdStepBtn: $('addEdStepBtn'),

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
          completedSteps: parsed.completedSteps || {},
          pantryItems: Array.isArray(parsed.pantryItems) ? parsed.pantryItems : [],
          missingBought: parsed.missingBought || {},
          customRecipes: Array.isArray(parsed.customRecipes) ? parsed.customRecipes : []
        };
      }
    } catch (_) {}
    return {
      favorites: [],
      servingsByRecipe: {},
      spiceByRecipe: {},
      checkedIngredients: {},
      completedSteps: {},
      pantryItems: [],
      missingBought: {},
      customRecipes: []
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // --- Helpers ---
  function getAllRecipes() {
    return [...state.customRecipes, ...RECIPES];
  }

  function getRecipe(id) {
    return getAllRecipes().find((r) => r.id === id) || null;
  }

  function getServings(recipe) {
    const val = state.servingsByRecipe[recipe.id];
    if (typeof val === 'number' && val >= 1 && val <= 6) return val;
    return Math.min(6, Math.max(1, recipe.baseServings || 2));
  }

  function getSpiceLevel(recipe) {
    return state.spiceByRecipe[recipe.id] || 'medium';
  }

  function formatQuantity(qty, unit, ratio, spiceSensitive, spiceLevel) {
    if (qty === null || qty === undefined || qty === '') return unit || 'to taste';

    let scaled = Number(qty) * ratio;
    if (spiceSensitive) {
      if (spiceLevel === 'mild') scaled *= 0.6;
      else if (spiceLevel === 'spicy') scaled *= 1.5;
    }

    let rounded;
    if (unit === 'g' || unit === 'ml') {
      rounded = scaled >= 50 ? Math.round(scaled / 5) * 5 : Math.max(1, Math.round(scaled));
    } else if (unit === 'L') {
      rounded = Math.round(scaled * 4) / 4;
    } else {
      rounded = scaled < 0.75
        ? Math.max(0.25, Math.round(scaled * 4) / 4)
        : Math.round(scaled * 2) / 2;
    }

    const space = unit === 'g' || unit === 'ml' || !unit ? '' : ' ';
    return `${rounded}${space}${unit || ''}`.trim();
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
    toastTimeout = setTimeout(() => els.toast.classList.remove('show'), 2400);
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function findSubstitute(ingredientName) {
    const lower = ingredientName.toLowerCase();
    return INGREDIENT_SUBSTITUTES.find((entry) =>
      entry.keywords.some((kw) => lower.includes(kw))
    ) || null;
  }

  // --- Pantry Match Logic ---
  function computePantryMatch(recipe) {
    if (state.pantryItems.length === 0) return null;

    const allItemNames = recipe.ingredientGroups.flatMap((g) => g.items.map((i) => i.name.toLowerCase()));
    const requiredStaples = PANTRY_STAPLES.filter((staple) =>
      allItemNames.some((name) => staple.keywords.some((kw) => name.includes(kw)))
    );

    if (requiredStaples.length === 0) {
      return { matched: 0, missing: 0, totalKey: 0 };
    }

    let matched = 0;
    let missing = 0;
    requiredStaples.forEach((staple) => {
      if (state.pantryItems.includes(staple.id)) matched += 1;
      else missing += 1;
    });

    return { matched, missing, totalKey: requiredStaples.length };
  }

  // --- Synthesized Web Audio Chime ---
  function playTimerChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [880, 1174.66, 1318.51].forEach((freq, idx) => {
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
    } catch (_) {}
  }

  // --- Hands-Free Voice Read-Aloud ---
  function stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    updateReadStepUI();
  }

  function updateReadStepUI() {
    els.readStepBtn.classList.toggle('speaking', isSpeaking);
    els.readStepBtn.setAttribute('aria-pressed', String(isSpeaking));
    els.readStepLabel.textContent = isSpeaking ? '⏹ Stop' : '🔊 Read Step';
  }

  function toggleReadStep() {
    if (!('speechSynthesis' in window)) {
      showToast('Voice read-aloud is not supported on this browser');
      return;
    }
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    const recipe = getRecipe(activeRecipeId);
    if (!recipe) return;
    const step = recipe.steps[currentStepIdx];
    if (!step) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `Step ${currentStepIdx + 1}: ${step.title}. ${step.instruction}`
    );
    utterance.rate = 0.96;
    utterance.onend = () => {
      isSpeaking = false;
      updateReadStepUI();
    };
    utterance.onerror = () => {
      isSpeaking = false;
      updateReadStepUI();
    };

    isSpeaking = true;
    updateReadStepUI();
    window.speechSynthesis.speak(utterance);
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

  // --- Home, Pantry & Saved Rendering ---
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

  function renderPantryPanel() {
    const count = state.pantryItems.length;
    els.pantryActiveCount.textContent = count;
    els.pantryActiveCount.classList.toggle('hidden', count === 0);
    els.clearPantryBtn.classList.toggle('hidden', count === 0);
    els.pantryToggleBtn.setAttribute('aria-expanded', String(pantryExpanded));
    els.pantryBody.classList.toggle('hidden', !pantryExpanded);

    els.pantryChips.innerHTML = PANTRY_STAPLES.map((s) => {
      const active = state.pantryItems.includes(s.id);
      return `<button type="button" class="pantry-chip ${active ? 'active' : ''}" data-pantry-id="${s.id}">${s.label}</button>`;
    }).join('');
  }

  // --- Step Visual Illustrations (Offline-Safe SVG Library) ---
  const STEP_SVGS = {
    mix: {
      label: 'Prep & Mix',
      svg: `<svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M38 52 H142 C142 82 118 98 90 98 C62 98 38 82 38 52 Z" fill="#E25822" opacity="0.16" stroke="#E25822" stroke-width="4" stroke-linejoin="round"/>
        <path d="M32 52 H148" stroke="#E25822" stroke-width="5" stroke-linecap="round"/>
        <path d="M108 16 L84 68" stroke="#2D6A4F" stroke-width="5" stroke-linecap="round"/>
        <circle cx="68" cy="36" r="5" fill="#E25822"/>
        <circle cx="122" cy="34" r="4" fill="#2D6A4F"/>
        <circle cx="88" cy="24" r="3.5" fill="#F08C00"/>
      </svg>`
    },
    chop: {
      label: 'Chop & Prep',
      svg: `<svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="26" y="42" width="128" height="48" rx="10" fill="#E25822" opacity="0.15" stroke="#E25822" stroke-width="4"/>
        <circle cx="42" cy="66" r="5" fill="#FFFBF5" stroke="#E25822" stroke-width="3"/>
        <path d="M72 20 L122 52 L112 62 L62 30 Z" fill="#FFFFFF" stroke="#231914" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="76" cy="70" r="8" fill="#2D6A4F"/>
        <circle cx="100" cy="72" r="7" fill="#E25822"/>
        <circle cx="124" cy="68" r="6" fill="#F08C00"/>
      </svg>`
    },
    fry: {
      label: 'Pan-Fry & Sear',
      svg: `<svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M36 62 H126 C126 78 112 88 81 88 C50 88 36 78 36 62 Z" fill="#E25822" opacity="0.2" stroke="#231914" stroke-width="4"/>
        <path d="M126 66 L156 54" stroke="#231914" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="81" cy="60" rx="26" ry="8" fill="#F08C00"/>
        <path d="M64 40 C60 30 68 24 64 14" stroke="#E25822" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M84 36 C80 26 88 20 84 10" stroke="#E25822" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M102 42 C98 32 106 26 102 16" stroke="#E25822" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`
    },
    boil: {
      label: 'Boil & Simmer',
      svg: `<svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="44" y="44" width="92" height="50" rx="12" fill="#E25822" opacity="0.18" stroke="#E25822" stroke-width="4"/>
        <path d="M32 54 H44 M136 54 H148" stroke="#E25822" stroke-width="5" stroke-linecap="round"/>
        <circle cx="72" cy="68" r="5" fill="#FFFFFF" stroke="#E25822" stroke-width="2.5"/>
        <circle cx="96" cy="76" r="6" fill="#FFFFFF" stroke="#E25822" stroke-width="2.5"/>
        <circle cx="112" cy="62" r="4" fill="#FFFFFF" stroke="#E25822" stroke-width="2.5"/>
        <path d="M72 32 C68 22 76 16 72 8" stroke="#2D6A4F" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M96 30 C92 20 100 14 96 6" stroke="#E25822" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`
    },
    grill: {
      label: 'Toast & Grill',
      svg: `<svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="50" width="112" height="36" rx="10" fill="#E25822" opacity="0.18" stroke="#231914" stroke-width="4"/>
        <path d="M56 58 L70 78 M82 58 L96 78 M108 58 L122 78" stroke="#E25822" stroke-width="4" stroke-linecap="round"/>
        <path d="M70 36 Q80 20 90 36 Q100 20 110 36" stroke="#F08C00" stroke-width="4" stroke-linecap="round" fill="none"/>
      </svg>`
    },
    steam: {
      label: 'Steam & Cover',
      svg: `<svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44 64 C44 38 66 26 90 26 C114 26 136 38 136 64 Z" fill="#FFFBF5" stroke="#E25822" stroke-width="4"/>
        <circle cx="90" cy="18" r="6" fill="#E25822"/>
        <rect x="36" y="64" width="108" height="24" rx="8" fill="#E25822" opacity="0.2" stroke="#E25822" stroke-width="4"/>
      </svg>`
    },
    blend: {
      label: 'Blend Smooth',
      svg: `<svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M64 20 H116 L108 72 H72 Z" fill="#E25822" opacity="0.18" stroke="#231914" stroke-width="4" stroke-linejoin="round"/>
        <rect x="66" y="74" width="48" height="20" rx="6" fill="#E25822"/>
        <path d="M76 46 Q90 38 104 46" stroke="#2D6A4F" stroke-width="4" stroke-linecap="round"/>
        <circle cx="90" cy="84" r="4" fill="#FFFBF5"/>
      </svg>`
    },
    assemble: {
      label: 'Assemble & Serve',
      svg: `<svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="90" cy="78" rx="58" ry="14" fill="#E25822" opacity="0.18" stroke="#E25822" stroke-width="4"/>
        <path d="M56 64 C56 44 72 34 90 34 C108 34 124 44 124 64 Z" fill="#F08C00"/>
        <path d="M52 68 H128" stroke="#2D6A4F" stroke-width="6" stroke-linecap="round"/>
        <circle cx="122" cy="34" r="8" fill="#2D6A4F"/>
      </svg>`
    },
    pack: {
      label: 'Pack & Dispatch',
      svg: `<svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="46" y="34" width="88" height="54" rx="10" fill="#E25822" opacity="0.18" stroke="#E25822" stroke-width="4"/>
        <path d="M46 48 H134" stroke="#E25822" stroke-width="4"/>
        <rect x="78" y="34" width="24" height="22" rx="4" fill="#F08C00"/>
        <path d="M72 22 L90 12 L108 22" stroke="#2D6A4F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    }
  };

  function getStepSvgCardHTML(tag, isCompact = false) {
    const entry = STEP_SVGS[tag] || STEP_SVGS.mix;
    if (isCompact) return entry.svg;
    return `
      <div class="step-svg-card">
        ${entry.svg}
        <span class="step-visual-pill">${entry.label}</span>
      </div>
    `;
  }

  window.__gharchefStepImgFallback = (imgEl, tag) => {
    const wrap = imgEl && imgEl.parentElement;
    if (!wrap) return;
    wrap.innerHTML = getStepSvgCardHTML(tag, wrap.classList.contains('full-step-preview'));
  };

  function renderStepVisualHTML(step, isCompact = false) {
    const tag = step.visualTag || 'mix';
    if (step.image) {
      return `
        <img
          src="${step.image}"
          alt="${step.title}"
          loading="lazy"
          class="${isCompact ? '' : 'step-visual-img'}"
          onload="this.classList.add('loaded')"
          onerror="window.__gharchefStepImgFallback(this, '${tag}')"
        />
      `;
    }
    return getStepSvgCardHTML(tag, isCompact);
  }

  function createRecipeCardHTML(recipe, pantryMatch = null) {
    const isSaved = state.favorites.includes(recipe.id);
    let matchBadgeHTML = '';
    if (pantryMatch && pantryMatch.matched > 0) {
      if (pantryMatch.missing === 0) {
        matchBadgeHTML = `<span class="match-badge ready">Ready to Cook!</span>`;
      } else {
        const noun = pantryMatch.missing === 1 ? 'item' : 'items';
        matchBadgeHTML = `<span class="match-badge partial">Only ${pantryMatch.missing} ${noun} missing</span>`;
      }
    }

    const thumbHTML = recipe.image
      ? `<span class="recipe-thumb-fallback">${recipe.emoji}</span>
         <img src="${recipe.image}" alt="${recipe.title}" loading="lazy" class="recipe-thumb-img" onload="this.classList.add('loaded')" onerror="this.remove()" />`
      : `<span class="recipe-thumb-fallback">${recipe.emoji}</span>`;

    return `
      <article class="recipe-card" data-recipe-id="${recipe.id}">
        <div class="recipe-thumb" aria-hidden="true">${thumbHTML}</div>
        <div class="recipe-card-body">
          <div class="recipe-card-top">
            <span class="fssai-dot ${recipe.isVeg ? 'veg' : 'nonveg'}" title="${recipe.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}"></span>
            <span class="type-badge">${recipe.category}</span>
            ${recipe.isCustom ? '<span class="custom-badge">Custom</span>' : ''}
            ${matchBadgeHTML}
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
    let list = getAllRecipes().filter((r) => {
      if (selectedCategory !== 'All' && r.category !== selectedCategory) return false;
      if (vegOnly && !r.isVeg) return false;
      if (q) {
        const hay = `${r.title} ${r.category} ${r.tagline}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const hasPantry = state.pantryItems.length > 0;
    let decorated = list.map((r) => ({ recipe: r, match: computePantryMatch(r) }));

    if (hasPantry) {
      decorated = decorated
        .filter((d) => d.match && d.match.matched > 0)
        .sort((a, b) => a.match.missing - b.match.missing || b.match.matched - a.match.matched);
    }

    els.recipeCountLabel.textContent = `${decorated.length} ${decorated.length === 1 ? 'recipe' : 'recipes'}${hasPantry ? ' matched' : ''}`;

    if (decorated.length === 0) {
      els.recipeGrid.innerHTML = '';
      els.emptySearchState.classList.remove('hidden');
    } else {
      els.emptySearchState.classList.add('hidden');
      els.recipeGrid.innerHTML = decorated.map((d) => createRecipeCardHTML(d.recipe, d.match)).join('');
    }
  }

  function renderSavedRecipes() {
    const saved = getAllRecipes().filter((r) => state.favorites.includes(r.id));
    if (saved.length === 0) {
      els.savedGrid.innerHTML = '';
      els.emptySavedState.classList.remove('hidden');
    } else {
      els.emptySavedState.classList.add('hidden');
      els.savedGrid.innerHTML = saved.map((r) => createRecipeCardHTML(r)).join('');
    }
  }

  function getMissingItemsForRecipe(recipe) {
    const checkedMap = state.checkedIngredients[recipe.id] || {};
    const servings = getServings(recipe);
    const ratio = servings / (recipe.baseServings || 2);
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
            id: item.id,
            name: item.name,
            qtyText: formatQuantity(item.qty, item.unit, ratio, item.spiceSensitive, spice),
            key: `${recipe.id}::${item.id}`
          });
        }
      });
    });

    return { missing, totalCount, checkedCount, servings };
  }

  function buildShareableMissingText(activeRecipes) {
    if (missingViewMode === 'merged') {
      const merged = getMergedMissingItems(activeRecipes);
      return [
        '🛒 *GharChef Grocery List*:',
        ...merged.filter((m) => !m.bought).map((m) => `• ${m.name} (${m.quantities.join(' + ')})`)
      ].join('\n');
    }
    return activeRecipes.map(({ recipe, missing, servings }) => {
      const unbought = missing.filter((m) => !state.missingBought[m.key]);
      if (unbought.length === 0) return null;
      return `🛒 *${recipe.title}* (${servings} srv):\n` +
        unbought.map((m) => `• ${m.name} (${m.qtyText})`).join('\n');
    }).filter(Boolean).join('\n\n');
  }

  function getMergedMissingItems(activeRecipes) {
    const map = new Map();
    activeRecipes.forEach(({ recipe, missing }) => {
      missing.forEach((m) => {
        const norm = m.name.trim().toLowerCase();
        const isBought = Boolean(state.missingBought[m.key]);
        if (!map.has(norm)) {
          map.set(norm, {
            norm,
            name: m.name,
            quantities: [m.qtyText],
            keys: [m.key],
            bought: isBought
          });
        } else {
          const entry = map.get(norm);
          entry.quantities.push(m.qtyText);
          entry.keys.push(m.key);
          entry.bought = entry.bought && isBought;
        }
      });
    });
    return Array.from(map.values());
  }

  function renderMissingListTab() {
    els.missingByRecipeBtn.classList.toggle('active', missingViewMode === 'byRecipe');
    els.missingMergedBtn.classList.toggle('active', missingViewMode === 'merged');

    const activeRecipes = [];
    getAllRecipes().forEach((recipe) => {
      const info = getMissingItemsForRecipe(recipe);
      if (info.checkedCount > 0 && info.missing.length > 0) {
        activeRecipes.push({ recipe, ...info });
      }
    });

    if (activeRecipes.length === 0) {
      els.missingListContainer.innerHTML = '';
      els.emptyMissingState.classList.remove('hidden');
      els.missingTopActions.classList.add('hidden');
      return;
    }

    els.emptyMissingState.classList.add('hidden');
    els.missingTopActions.classList.remove('hidden');

    const shareText = buildShareableMissingText(activeRecipes);
    els.whatsappShareBtn.href = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

    if (missingViewMode === 'merged') {
      const merged = getMergedMissingItems(activeRecipes);
      els.missingListContainer.innerHTML = `
        <div class="missing-recipe-card">
          <div class="missing-recipe-head">
            <h3>🧺 Combined Grocery List (${merged.length} items)</h3>
          </div>
          <div>
            ${merged.map((m) => `
              <div class="missing-check-row ${m.bought ? 'bought' : ''}" data-toggle-bought-keys="${m.keys.join(',')}">
                <div class="missing-check-left">
                  <span class="custom-check" style="${m.bought ? 'background:var(--herb);border-color:var(--herb);color:#fff;' : ''}">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="opacity:${m.bought ? 1 : 0}">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  <span class="missing-item-label">${m.name}</span>
                </div>
                <span class="missing-qty">${m.quantities.join(' + ')}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      els.missingListContainer.innerHTML = activeRecipes.map(({ recipe, missing, servings }) => `
        <div class="missing-recipe-card">
          <div class="missing-recipe-head">
            <h3>${recipe.emoji} ${recipe.title} (${servings} srv)</h3>
            <div class="missing-recipe-actions">
              <button type="button" class="btn-text-xs" data-open-recipe="${recipe.id}">Open</button>
              <button type="button" class="btn-text-xs" data-copy-recipe="${recipe.id}">Copy</button>
            </div>
          </div>
          <div>
            ${missing.map((m) => {
              const bought = Boolean(state.missingBought[m.key]);
              return `
                <div class="missing-check-row ${bought ? 'bought' : ''}" data-toggle-bought-keys="${m.key}">
                  <div class="missing-check-left">
                    <span class="custom-check" style="${bought ? 'background:var(--herb);border-color:var(--herb);color:#fff;' : ''}">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="opacity:${bought ? 1 : 0}">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </span>
                    <span class="missing-item-label">${m.name}</span>
                  </div>
                  <span class="missing-qty">${m.qtyText}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `).join('');
    }
  }

  function updateNavBadges() {
    const favCount = state.favorites.length;
    els.savedBadge.textContent = favCount;
    els.savedBadge.classList.toggle('hidden', favCount === 0);

    let missingRecipeCount = 0;
    getAllRecipes().forEach((r) => {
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
      els.detailFavBtn.classList.toggle('saved', state.favorites.includes(recipeId));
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
    els.editCustomRecipeBtn.classList.toggle('hidden', !recipe.isCustom);
    els.deleteCustomRecipeBtn.classList.toggle('hidden', !recipe.isCustom);

    els.detailHero.innerHTML = `
      <div class="detail-hero-top">
        <div class="detail-emoji">${recipe.emoji}</div>
        <div>
          <div class="detail-badges">
            <span class="fssai-dot ${recipe.isVeg ? 'veg' : 'nonveg'}"></span>
            <span class="type-badge">${recipe.category}</span>
            ${recipe.isCustom ? '<span class="custom-badge">Custom</span>' : ''}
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
    const ratio = servings / (recipe.baseServings || 2);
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
        const sub = findSubstitute(item.name);

        return `
          <div class="ingredient-item ${isChecked ? 'checked' : ''}" data-item-id="${item.id}" role="checkbox" aria-checked="${isChecked}" tabindex="0">
            <span class="custom-check" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </span>
            <span class="ingredient-name">${item.name}</span>
            ${sub ? `<button type="button" class="swap-btn" data-swap-name="${item.name}">⇄ Swap</button>` : ''}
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
    if (recipe.packingTip) {
      els.detailPackingTip.innerHTML = `<span class="packing-tip-title">📦 Cloud Kitchen Packing Tip</span>${recipe.packingTip}`;
      els.detailPackingTip.classList.remove('hidden');
    } else {
      els.detailPackingTip.classList.add('hidden');
    }
    updateNavBadges();
    renderMissingListTab();
  }

  function toggleIngredientCheck(itemId) {
    if (!activeRecipeId) return;
    if (!state.checkedIngredients[activeRecipeId]) {
      state.checkedIngredients[activeRecipeId] = {};
    }
    const map = state.checkedIngredients[activeRecipeId];
    if (map[itemId]) delete map[itemId];
    else map[itemId] = true;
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

  // --- Swap Substitute Modal ---
  function openSwapModal(ingredientName) {
    const sub = findSubstitute(ingredientName);
    if (!sub) return;
    els.swapModalTitle.textContent = ingredientName;
    els.swapModalSub.textContent = sub.substitute;
    els.swapModalRatio.textContent = sub.ratio;
    els.swapModal.classList.remove('hidden');
  }

  // --- Custom Recipe Editor ---
  function createEdIngredientRow(name = '', qty = '', unit = '') {
    const row = document.createElement('div');
    row.className = 'ed-row';
    row.innerHTML = `
      <input type="text" class="ed-ing-name" placeholder="Ingredient name" value="${name.replace(/"/g, '&quot;')}" required />
      <input type="number" step="any" class="ed-ing-qty" placeholder="Qty" value="${qty !== null && qty !== undefined ? qty : ''}" />
      <input type="text" class="ed-ing-unit" placeholder="Unit (g/tbsp)" value="${unit.replace(/"/g, '&quot;')}" />
      <button type="button" class="ed-remove-btn" aria-label="Remove ingredient">&times;</button>
    `;
    row.querySelector('.ed-remove-btn').addEventListener('click', () => {
      if (els.edIngredientsList.children.length > 1) row.remove();
      else showToast('At least 1 ingredient is required');
    });
    return row;
  }

  function createEdStepRow(title = '', instruction = '', timerMins = '') {
    const card = document.createElement('div');
    card.className = 'ed-step-card';
    card.innerHTML = `
      <div class="ed-step-top">
        <input type="text" class="ed-step-title" placeholder="Step title (e.g., Sauté Onions)" value="${title.replace(/"/g, '&quot;')}" required />
        <input type="number" min="0" max="120" class="ed-step-timer" placeholder="Timer (min)" value="${timerMins}" />
        <button type="button" class="ed-remove-btn" aria-label="Remove step">&times;</button>
      </div>
      <textarea rows="2" class="ed-step-inst" placeholder="Describe this cooking step..." required>${instruction}</textarea>
    `;
    card.querySelector('.ed-remove-btn').addEventListener('click', () => {
      if (els.edStepsList.children.length > 1) card.remove();
      else showToast('At least 1 step is required');
    });
    return card;
  }

  function openRecipeEditor(recipeToEdit = null) {
    editingRecipeId = recipeToEdit ? recipeToEdit.id : null;
    els.editorModalTitle.textContent = recipeToEdit ? 'Edit Custom Recipe' : 'Add Custom Recipe';
    els.edTitle.value = recipeToEdit ? recipeToEdit.title : '';
    els.edImage.value = recipeToEdit && recipeToEdit.image ? recipeToEdit.image : '';
    els.edCategory.value = recipeToEdit ? recipeToEdit.category : 'Burgers';
    els.edDifficulty.value = recipeToEdit ? recipeToEdit.difficulty : 'Easy';
    els.edPrepTime.value = recipeToEdit ? recipeToEdit.prepTime : 20;
    els.edServings.value = recipeToEdit ? recipeToEdit.baseServings : 2;
    els.edVeg.value = recipeToEdit ? (recipeToEdit.isVeg ? 'veg' : 'nonveg') : 'veg';

    els.edIngredientsList.innerHTML = '';
    if (recipeToEdit) {
      recipeToEdit.ingredientGroups.flatMap((g) => g.items).forEach((item) => {
        els.edIngredientsList.appendChild(createEdIngredientRow(item.name, item.qty, item.unit));
      });
    } else {
      els.edIngredientsList.appendChild(createEdIngredientRow());
      els.edIngredientsList.appendChild(createEdIngredientRow());
    }

    els.edStepsList.innerHTML = '';
    if (recipeToEdit) {
      recipeToEdit.steps.forEach((s) => {
        const mins = s.timerSeconds ? Math.round(s.timerSeconds / 60) : '';
        els.edStepsList.appendChild(createEdStepRow(s.title, s.instruction, mins));
      });
    } else {
      els.edStepsList.appendChild(createEdStepRow());
    }

    els.recipeEditorModal.classList.remove('hidden');
  }

  function saveCustomRecipe() {
    const title = els.edTitle.value.trim();
    if (!title) {
      showToast('Please enter a dish title');
      return;
    }

    const items = [];
    els.edIngredientsList.querySelectorAll('.ed-row').forEach((row, idx) => {
      const name = row.querySelector('.ed-ing-name').value.trim();
      const rawQty = row.querySelector('.ed-ing-qty').value.trim();
      const unit = row.querySelector('.ed-ing-unit').value.trim() || 'to taste';
      if (name) {
        items.push({
          id: `cust-ing-${Date.now()}-${idx}`,
          name,
          qty: rawQty === '' ? null : Number(rawQty),
          unit
        });
      }
    });

    if (items.length === 0) {
      showToast('Add at least 1 ingredient');
      return;
    }

    const steps = [];
    els.edStepsList.querySelectorAll('.ed-step-card').forEach((card) => {
      const sTitle = card.querySelector('.ed-step-title').value.trim() || `Step ${steps.length + 1}`;
      const inst = card.querySelector('.ed-step-inst').value.trim();
      const timerMins = Number(card.querySelector('.ed-step-timer').value);
      if (inst) {
        const stepObj = { title: sTitle, instruction: inst };
        if (timerMins > 0) stepObj.timerSeconds = Math.round(timerMins * 60);
        steps.push(stepObj);
      }
    });

    if (steps.length === 0) {
      showToast('Add at least 1 cooking step');
      return;
    }

    const category = els.edCategory.value;
    const customImg = els.edImage.value.trim();
    const recipeObj = {
      id: editingRecipeId || `custom-${Date.now()}`,
      isCustom: true,
      title,
      image: customImg || null,
      category,
      isVeg: els.edVeg.value === 'veg',
      prepTime: Math.max(1, Number(els.edPrepTime.value) || 20),
      difficulty: els.edDifficulty.value,
      emoji: CATEGORY_EMOJIS[category] || '🍽️',
      tagline: 'Custom home-kitchen recipe saved on your device.',
      baseServings: Math.min(6, Math.max(1, Number(els.edServings.value) || 2)),
      hasSpiceToggle: false,
      ingredientGroups: [{ groupName: 'Ingredients', items }],
      steps
    };

    if (editingRecipeId) {
      const idx = state.customRecipes.findIndex((r) => r.id === editingRecipeId);
      if (idx !== -1) state.customRecipes[idx] = recipeObj;
      showToast('Recipe updated!');
    } else {
      state.customRecipes.unshift(recipeObj);
      showToast('Custom recipe added!');
    }

    saveState();
    els.recipeEditorModal.classList.add('hidden');
    renderHomeRecipes();
    renderSavedRecipes();
    if (activeRecipeId === recipeObj.id) {
      openRecipeDetail(recipeObj.id);
    }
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
    stopSpeech();
    currentStepIdx = 0;
    cookingViewMode = 'focus';
    els.cookingDishName.textContent = recipe.title;
    els.cookingModeView.classList.remove('hidden');
    renderCookingMode();
  }

  function closeCookingMode() {
    clearAllTimers();
    stopSpeech();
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

    document.querySelectorAll('.list-timer-display[data-step-idx]').forEach((el) => {
      const idx = Number(el.dataset.stepIdx);
      const timer = stepTimers[idx];
      if (timer) el.textContent = `⏱ ${formatTimeMMSS(timer.remaining)} ${timer.running ? '(Pause)' : ''}`;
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
    els.cookingProgressFill.style.width = `${Math.round(((currentStepIdx + 1) / totalSteps) * 100)}%`;

    els.modeFocusBtn.classList.toggle('active', cookingViewMode === 'focus');
    els.modeListBtn.classList.toggle('active', cookingViewMode === 'list');
    els.readStepBtn.classList.toggle('hidden', cookingViewMode !== 'focus');

    if (cookingViewMode === 'focus') {
      els.focusModeContainer.classList.remove('hidden');
      els.cookingFooter.classList.remove('hidden');
      els.fullListContainer.classList.add('hidden');

      let timerHTML = '';
      if (step.timerSeconds) {
        const timer = getOrInitTimer(currentStepIdx, step.timerSeconds);
        timerHTML = renderTimerBoxHTML(currentStepIdx, timer);
      }

      const isLast = currentStepIdx === totalSteps - 1;
      const packingHTML = isLast && recipe.packingTip
        ? `<div class="packing-tip-card"><span class="packing-tip-title">📦 Packing Reminder</span>${recipe.packingTip}</div>`
        : '';

      els.focusStepCard.innerHTML = `
        <div>
          <span class="step-badge ${isStepDone ? 'done' : ''}">
            ${isStepDone ? '✓ Completed' : `Step ${currentStepIdx + 1}`}
          </span>
          <h2 class="step-title">${step.title}</h2>
          <p class="step-instruction">${step.instruction}</p>
          ${step.tip ? `<div class="step-tip"><strong>Chef Tip:</strong> ${step.tip}</div>` : ''}
          <div class="step-visual-wrap">${renderStepVisualHTML(step, false)}</div>
          ${packingHTML}
        </div>
        ${timerHTML}
      `;

      els.prevStepBtn.disabled = currentStepIdx === 0;
      els.nextStepBtn.textContent = isLast ? 'Finish Dish 🎉' : 'Mark Done & Next →';
      els.nextStepBtn.classList.toggle('finish', isLast);
    } else {
      els.focusModeContainer.classList.add('hidden');
      els.cookingFooter.classList.add('hidden');
      els.fullListContainer.classList.remove('hidden');

      const packingListHTML = recipe.packingTip
        ? `<div class="packing-tip-card"><span class="packing-tip-title">📦 Packing Reminder</span>${recipe.packingTip}</div>`
        : '';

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
            <div class="full-step-body">
              <p class="full-step-desc">${s.instruction}</p>
              <div class="full-step-preview">${renderStepVisualHTML(s, true)}</div>
            </div>
          </div>
        `;
      }).join('') + packingListHTML;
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

    // Pantry Matcher
    els.pantryToggleBtn.addEventListener('click', () => {
      pantryExpanded = !pantryExpanded;
      renderPantryPanel();
    });

    els.pantryChips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-pantry-id]');
      if (!chip) return;
      const id = chip.dataset.pantryId;
      const idx = state.pantryItems.indexOf(id);
      if (idx === -1) state.pantryItems.push(id);
      else state.pantryItems.splice(idx, 1);
      saveState();
      renderPantryPanel();
      renderHomeRecipes();
    });

    els.clearPantryBtn.addEventListener('click', () => {
      state.pantryItems = [];
      saveState();
      renderPantryPanel();
      renderHomeRecipes();
    });

    els.resetFiltersBtn.addEventListener('click', () => {
      searchQuery = '';
      els.searchInput.value = '';
      els.clearSearchBtn.classList.add('hidden');
      selectedCategory = 'All';
      vegOnly = false;
      state.pantryItems = [];
      saveState();
      els.vegFilterBtn.classList.remove('active');
      renderCategoryChips();
      renderPantryPanel();
      renderHomeRecipes();
    });

    // Recipe Card Clicks
    [els.recipeGrid, els.savedGrid].forEach((grid) => {
      grid.addEventListener('click', (e) => {
        const favBtn = e.target.closest('[data-fav-id]');
        if (favBtn) {
          e.stopPropagation();
          toggleFavorite(favBtn.dataset.favId);
          return;
        }
        const card = e.target.closest('.recipe-card');
        if (card) openRecipeDetail(card.dataset.recipeId);
      });
    });

    // Missing List Tab Actions
    els.missingByRecipeBtn.addEventListener('click', () => {
      missingViewMode = 'byRecipe';
      renderMissingListTab();
    });

    els.missingMergedBtn.addEventListener('click', () => {
      missingViewMode = 'merged';
      renderMissingListTab();
    });

    els.missingListContainer.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-recipe]');
      if (openBtn) {
        openRecipeDetail(openBtn.dataset.openRecipe);
        return;
      }
      const copyBtn = e.target.closest('[data-copy-recipe]');
      if (copyBtn) {
        copyMissingForRecipe(copyBtn.dataset.copyRecipe);
        return;
      }
      const row = e.target.closest('[data-toggle-bought-keys]');
      if (row) {
        const keys = row.dataset.toggleBoughtKeys.split(',');
        const allBought = keys.every((k) => state.missingBought[k]);
        keys.forEach((k) => {
          if (allBought) delete state.missingBought[k];
          else state.missingBought[k] = true;
        });
        saveState();
        renderMissingListTab();
      }
    });

    els.copyAllMissingBtn.addEventListener('click', async () => {
      const activeRecipes = [];
      getAllRecipes().forEach((recipe) => {
        const info = getMissingItemsForRecipe(recipe);
        if (info.checkedCount > 0 && info.missing.length > 0) {
          activeRecipes.push({ recipe, ...info });
        }
      });
      const text = buildShareableMissingText(activeRecipes);
      if (!text) return;
      const ok = await copyToClipboard(text);
      showToast(ok ? 'Copied shopping list!' : 'Copy failed');
    });

    els.clearMissingListBtn.addEventListener('click', () => {
      state.checkedIngredients = {};
      state.missingBought = {};
      saveState();
      updateNavBadges();
      renderMissingListTab();
      if (activeRecipeId) renderSetupAndIngredients();
      showToast('Missing list cleared');
    });

    // Detail View Controls
    els.backFromDetailBtn.addEventListener('click', () => {
      els.recipeDetailView.classList.add('hidden');
      activeRecipeId = null;
    });

    els.detailFavBtn.addEventListener('click', () => {
      if (activeRecipeId) toggleFavorite(activeRecipeId);
    });

    els.editCustomRecipeBtn.addEventListener('click', () => {
      const recipe = getRecipe(activeRecipeId);
      if (recipe && recipe.isCustom) openRecipeEditor(recipe);
    });

    els.deleteCustomRecipeBtn.addEventListener('click', () => {
      const recipe = getRecipe(activeRecipeId);
      if (!recipe || !recipe.isCustom) return;
      if (!confirm(`Delete "${recipe.title}"?`)) return;

      state.customRecipes = state.customRecipes.filter((r) => r.id !== recipe.id);
      state.favorites = state.favorites.filter((id) => id !== recipe.id);
      delete state.checkedIngredients[recipe.id];
      saveState();
      els.recipeDetailView.classList.add('hidden');
      activeRecipeId = null;
      updateNavBadges();
      renderHomeRecipes();
      renderSavedRecipes();
      renderMissingListTab();
      showToast('Custom recipe deleted');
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
      const swapBtn = e.target.closest('[data-swap-name]');
      if (swapBtn) {
        e.stopPropagation();
        openSwapModal(swapBtn.dataset.swapName);
        return;
      }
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

    // Swap Modal
    els.closeSwapModalBtn.addEventListener('click', () => els.swapModal.classList.add('hidden'));
    els.swapModal.addEventListener('click', (e) => {
      if (e.target === els.swapModal) els.swapModal.classList.add('hidden');
    });

    // Custom Recipe Editor
    els.addRecipeBtn.addEventListener('click', () => openRecipeEditor(null));
    els.closeEditorBtn.addEventListener('click', () => els.recipeEditorModal.classList.add('hidden'));
    els.addEdIngredientBtn.addEventListener('click', () => {
      els.edIngredientsList.appendChild(createEdIngredientRow());
    });
    els.addEdStepBtn.addEventListener('click', () => {
      els.edStepsList.appendChild(createEdStepRow());
    });
    els.saveRecipeFormBtn.addEventListener('click', saveCustomRecipe);

    // Cooking Mode Controls
    els.exitCookingBtn.addEventListener('click', closeCookingMode);
    els.wakeLockBtn.addEventListener('click', toggleWakeLock);
    els.readStepBtn.addEventListener('click', toggleReadStep);

    els.modeFocusBtn.addEventListener('click', () => {
      cookingViewMode = 'focus';
      renderCookingMode();
    });

    els.modeListBtn.addEventListener('click', () => {
      stopSpeech();
      cookingViewMode = 'list';
      renderCookingMode();
    });

    els.prevStepBtn.addEventListener('click', () => {
      if (currentStepIdx > 0) {
        stopSpeech();
        currentStepIdx -= 1;
        renderCookingMode();
      }
    });

    els.nextStepBtn.addEventListener('click', () => {
      const recipe = getRecipe(activeRecipeId);
      if (!recipe) return;
      stopSpeech();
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
        stopSpeech();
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
      if (outcome === 'accepted') els.installPwaBtn.classList.add('hidden');
      deferredInstallPrompt = null;
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  }

  function init() {
    renderCategoryChips();
    renderPantryPanel();
    renderHomeRecipes();
    renderSavedRecipes();
    renderMissingListTab();
    updateNavBadges();
    bindEvents();
    registerServiceWorker();
  }

  init();
})();
