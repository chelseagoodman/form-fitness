// FORM v4.29: scale AI meal estimates by grams and edit logged food.
(function () {
  'use strict';

  const macroKeys = ['calories', 'protein', 'carbs', 'fat'];
  const aiKeys = { calories: 'calories', protein: 'protein_g', carbs: 'carbs_g', fat: 'fat_g' };
  const round = value => Math.round((Number(value) || 0) * 10) / 10;
  const precise = value => Math.round((Number(value) || 0) * 1000000) / 1000000;
  const number = value => {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  };
  const safe = value => typeof window.esc === 'function'
    ? window.esc(String(value ?? ''))
    : String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function aiRowInputs(row) {
    const labels = Array.from(row.querySelectorAll('label'));
    const find = matcher => labels.find(label => matcher.test(label.textContent.trim()))?.querySelector('input');
    return {
      grams: row.querySelector('[data-form-ai-grams]') || find(/^(grams|amount eaten)/i),
      calories: find(/^calories/i),
      protein: find(/^protein/i),
      carbs: find(/^(carbs|carbohydrates)/i),
      fat: find(/^fat/i)
    };
  }

  function decorateAiReview() {
    const host = document.getElementById('formAiReview');
    if (!host || !host.children.length) return;
    const heading = Array.from(host.children).find(el => el.tagName === 'H3');
    if (heading && !host.querySelector('.form-v429-ai-help')) {
      const help = document.createElement('p');
      help.className = 'tiny muted form-v429-ai-help';
      help.textContent = 'Adjust grams to recalculate the ingredient macros. Macro values remain editable.';
      heading.insertAdjacentElement('afterend', help);
    }
    const rows = Array.from(host.children).filter(el => el.classList?.contains('item'));
    for (const row of rows) {
      if (row.dataset.formV429Bound === '1') continue;
      const fields = aiRowInputs(row);
      if (!fields.grams || macroKeys.some(key => !fields[key])) continue;
      fields.grams.dataset.formAiGrams = '1';
      const density = {};
      const startingGrams = number(fields.grams.value) || 0;
      for (const key of macroKeys) density[key] = startingGrams > 0 ? (number(fields[key].value) || 0) / startingGrams : 0;
      row.dataset.formV429Density = JSON.stringify(density);
      row.dataset.formV429Bound = '1';

      fields.grams.closest('label').firstChild.textContent = 'Amount eaten (g)';
      fields.grams.min = '0';
      fields.grams.step = '0.1';
      fields.grams.inputMode = 'decimal';

      fields.grams.addEventListener('input', () => {
        const grams = number(fields.grams.value);
        if (grams === null) return;
        let currentDensity;
        try { currentDensity = JSON.parse(row.dataset.formV429Density || '{}'); } catch { currentDensity = {}; }
        for (const key of macroKeys) {
          const input = fields[key];
          input.value = round((Number(currentDensity[key]) || 0) * grams);
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
        window.formAiUpdateTotal?.();
      });
      for (const key of macroKeys) {
        fields[key].addEventListener('input', () => {
          const grams = number(fields.grams.value);
          if (grams === null || grams === 0) return;
          let currentDensity;
          try { currentDensity = JSON.parse(row.dataset.formV429Density || '{}'); } catch { currentDensity = {}; }
          currentDensity[key] = (number(fields[key].value) || 0) / grams;
          row.dataset.formV429Density = JSON.stringify(currentDensity);
        });
      }
    }
  }

  const modalContent = document.getElementById('modalContent');
  if (modalContent && typeof MutationObserver === 'function') {
    new MutationObserver(decorateAiReview).observe(modalContent, { childList: true, subtree: true });
  }
  const oldAnalyse = window.formAiAnalyse;
  if (typeof oldAnalyse === 'function') window.formAiAnalyse = async function () {
    const response = await oldAnalyse.apply(this, arguments);
    decorateAiReview();
    return response;
  };

  // Keep amount and per-unit nutrition with new AI logs so they can be adjusted later.
  const oldAiSave = window.formAiSaveMeal;
  if (typeof oldAiSave === 'function') window.formAiSaveMeal = function () {
    const before = (db?.foods || []).length;
    const host = document.getElementById('formAiReview');
    const rows = Array.from(host?.children || []).filter(el => el.classList?.contains('item'));
    let amount = 0;
    const totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
    for (const row of rows) {
      const fields = aiRowInputs(row);
      const grams = number(fields.grams?.value);
      if (grams !== null) amount += grams;
      for (const key of macroKeys) totals[key] += number(fields[key]?.value) || 0;
    }
    const response = oldAiSave.apply(this, arguments);
    const added = (db?.foods || []).slice(before);
    if (added.length && amount > 0) {
      const food = added[0];
      const previous = { amount: food.amount, amountUnit: food.amountUnit, macroPerUnit: food.macroPerUnit };
      food.amount = round(amount);
      food.amountUnit = 'g';
      food.macroPerUnit = Object.fromEntries(macroKeys.map(key => [key, precise(totals[key] / amount)]));
      if (!window.save?.()) {
        if (previous.amount === undefined) delete food.amount; else food.amount = previous.amount;
        if (previous.amountUnit === undefined) delete food.amountUnit; else food.amountUnit = previous.amountUnit;
        if (previous.macroPerUnit === undefined) delete food.macroPerUnit; else food.macroPerUnit = previous.macroPerUnit;
      }
    }
    return response;
  };

  function saveAmountDetails(food, amount, unit, macros) {
    if (!food || amount === null || amount <= 0) return;
    const previous = { amount: food.amount, amountUnit: food.amountUnit, macroPerUnit: food.macroPerUnit };
    food.amount = amount;
    food.amountUnit = unit;
    food.macroPerUnit = Object.fromEntries(macroKeys.map((key, i) => [key, precise(macros[i] / amount)]));
    if (!window.save?.()) {
      if (previous.amount === undefined) delete food.amount; else food.amount = previous.amount;
      if (previous.amountUnit === undefined) delete food.amountUnit; else food.amountUnit = previous.amountUnit;
      if (previous.macroPerUnit === undefined) delete food.macroPerUnit; else food.macroPerUnit = previous.macroPerUnit;
    }
  }

  // Barcode logs already calculate macros from grams or millilitres before saving.
  const oldBarcodeSave = window.formBarcodeSave;
  if (typeof oldBarcodeSave === 'function') window.formBarcodeSave = function () {
    const amount = number(document.getElementById('formBarcodeGrams')?.value);
    const unit = document.getElementById('formBarcodeGrams')?.dataset.unit || 'g';
    const ids = ['formBarcodeTotalKcal', 'formBarcodeTotalProtein', 'formBarcodeTotalCarbs', 'formBarcodeTotalFat'];
    const macros = ids.map(id => number(document.getElementById(id)?.value) || 0);
    const before = (db?.foods || []).length;
    const response = oldBarcodeSave.apply(this, arguments);
    const added = (db?.foods || []).slice(before);
    if (added.length) saveAmountDetails(added[0], amount, unit, macros);
    return response;
  };

  function amountDetails(food) {
    const amount = number(food.amount);
    const unit = String(food.amountUnit || '');
    const rates = food.macroPerUnit;
    const validRates = rates && macroKeys.every(key => Number.isFinite(Number(rates[key])));
    return amount !== null && amount > 0 && (unit === 'g' || unit === 'ml') && validRates;
  }

  function editField(label, id, value, attrs = '') {
    return `<label for="${id}">${label}</label><input id="${id}" type="number" min="0" step="0.1" inputmode="decimal" value="${safe(value)}" ${attrs}>`;
  }

  window.formEditFoodRecord = function (id) {
    const food = (db?.foods || []).find(item => String(item.id) === String(id));
    if (!food) return;
    const draft = { ...food, macroPerUnit: food.macroPerUnit ? { ...food.macroPerUnit } : null };
    window.formFoodEditDraft = { id: food.id, draft };
    const hasAmount = amountDetails(draft);
    const amountHtml = hasAmount
      ? editField(`Amount eaten (${draft.amountUnit})`, 'formFoodEditAmount', draft.amount, 'oninput="formFoodEditScale()"')
      : '<p class="tiny muted">This entry has no saved amount. You can still correct its macros below.</p>';
    window.modal(`<h2>Edit logged food</h2><label for="formFoodEditName">Food / meal name</label><input id="formFoodEditName" type="text" value="${safe(draft.name)}">${amountHtml}${editField('Calories (kcal)', 'formFoodEditCalories', draft.calories, 'oninput="formFoodEditMacro(\'calories\')"')}${editField('Protein (g)', 'formFoodEditProtein', draft.protein, 'oninput="formFoodEditMacro(\'protein\')"')}${editField('Carbohydrates (g)', 'formFoodEditCarbs', draft.carbs, 'oninput="formFoodEditMacro(\'carbs\')"')}${editField('Fat (g)', 'formFoodEditFat', draft.fat, 'oninput="formFoodEditMacro(\'fat\')"')}<div class="actions"><button class="button" onclick="formFoodEditSave()">Save changes</button><button class="button secondary" onclick="document.getElementById('modal').close()">Cancel</button></div>`);
  };

  window.formFoodEditScale = function () {
    const state = window.formFoodEditDraft;
    if (!state || !amountDetails(state.draft)) return;
    const amount = number(document.getElementById('formFoodEditAmount')?.value);
    if (amount === null) return;
    const ids = { calories: 'formFoodEditCalories', protein: 'formFoodEditProtein', carbs: 'formFoodEditCarbs', fat: 'formFoodEditFat' };
    for (const key of macroKeys) {
      const input = document.getElementById(ids[key]);
      if (input) input.value = round(Number(state.draft.macroPerUnit[key]) * amount);
    }
  };

  window.formFoodEditMacro = function (key) {
    const state = window.formFoodEditDraft;
    if (!state || !amountDetails(state.draft) || !macroKeys.includes(key)) return;
    const amount = number(document.getElementById('formFoodEditAmount')?.value);
    const ids = { calories: 'formFoodEditCalories', protein: 'formFoodEditProtein', carbs: 'formFoodEditCarbs', fat: 'formFoodEditFat' };
    const value = number(document.getElementById(ids[key])?.value);
    if (amount === null || amount === 0 || value === null) return;
    state.draft.macroPerUnit[key] = precise(value / amount);
  };

  window.formFoodEditSave = function () {
    const state = window.formFoodEditDraft;
    if (!state) return;
    const food = (db?.foods || []).find(item => String(item.id) === String(state.id));
    if (!food) return;
    const name = document.getElementById('formFoodEditName')?.value.trim();
    const values = {
      calories: number(document.getElementById('formFoodEditCalories')?.value),
      protein: number(document.getElementById('formFoodEditProtein')?.value),
      carbs: number(document.getElementById('formFoodEditCarbs')?.value),
      fat: number(document.getElementById('formFoodEditFat')?.value)
    };
    if (!name) return alert('Enter a food name.');
    if (Object.values(values).some(value => value === null)) return alert('Enter all four macro values.');
    const previous = { ...food, macroPerUnit: food.macroPerUnit ? { ...food.macroPerUnit } : undefined };
    Object.assign(food, { name, ...values });
    if (amountDetails(state.draft)) {
      const amount = number(document.getElementById('formFoodEditAmount')?.value);
      if (amount === null || amount <= 0) {
        Object.assign(food, previous);
        return alert('Enter an amount greater than zero.');
      }
      food.amount = amount;
      food.amountUnit = state.draft.amountUnit;
      food.macroPerUnit = Object.fromEntries(macroKeys.map(key => [key, precise(values[key] / amount)]));
    }
    if (!window.save?.()) {
      Object.assign(food, previous);
      return;
    }
    window.formFoodEditDraft = null;
    document.getElementById('modal')?.close();
    window.render?.();
  };

  function decorateFoodRows() {
    const app = document.getElementById('app');
    if (!app) return;
    const foodCard = Array.from(app.querySelectorAll('.card')).find(card => {
      const heading = card.querySelector('h2');
      return heading && /^(today's food|food on )/i.test(heading.textContent.trim());
    });
    if (!foodCard) return;
    const selectedDate = String(window.formFoodDiaryDate || TODAY() || '');
    const foods = (db?.foods || []).filter(food => food.date === selectedDate);
    const rows = Array.from(foodCard.querySelectorAll('.item.row')).filter(row => row.querySelector('button[onclick^="removeFood("]'));
    rows.forEach((row, index) => {
      const food = foods[index];
      if (!food) return;
      row.dataset.formFoodId = String(food.id);
      const content = row.firstElementChild;
      if (content && content.dataset.formFoodEditReady !== '1') {
        content.dataset.formFoodEditReady = '1';
        content.tabIndex = 0;
        content.setAttribute('role', 'button');
        content.setAttribute('aria-label', `Edit ${food.name}`);
        content.style.cursor = 'pointer';
        content.addEventListener('click', () => window.formEditFoodRecord(food.id));
        content.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            window.formEditFoodRecord(food.id);
          }
        });
      }
      const remove = row.querySelector('button[onclick^="removeFood("]');
      if (remove && !row.querySelector('.form-v429-edit-food')) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'button secondary small form-v429-edit-food';
        button.textContent = 'Edit';
        button.setAttribute('aria-label', `Edit ${food.name}`);
        button.addEventListener('click', event => {
          event.stopPropagation();
          window.formEditFoodRecord(food.id);
        });
        remove.before(button);
      }
    });
  }

  const app = document.getElementById('app');
  if (app && typeof MutationObserver === 'function') {
    new MutationObserver(decorateFoodRows).observe(app, { childList: true, subtree: true });
    decorateFoodRows();
  }
})();
