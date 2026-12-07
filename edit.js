/* ===========================================================
   RasoiCalc – Edit mode for the static ingredient list
   - Delete a whole dish
   - Delete a single ingredient from a dish
   - Change the quantity of an ingredient in a dish
   The "Over All Ingredients" section is always recalculated from the
   per-dish quantities (same summing logic as script.js).
   Edits change window.lastOrder, which both PDFs read, so the
   downloaded Menu / Ingredient PDFs always match what you see.

   This file also draws the list in Hindi when the language switch is on हिंदी.

   Load AFTER script.js and pdf.js.
   =========================================================== */
(function () {
  'use strict';

  const list = document.querySelector('.ingredient-list');
  const form = document.querySelector('#dishForm');
  const tools = document.getElementById('listTools');
  const editBtn = document.getElementById('editListBtn');
  const hint = document.getElementById('editHint');

  let editing = false;
  let lastSeen = null; // detects when script.js stored a new order

  /* ---------- same summing logic as script.js ---------- */
  function recomputeTotals(order) {
    const totals = {};
    order.dishes.forEach((dish) => {
      Object.entries(dish.recipe).forEach(([ingredient, quantity]) => {
        totals[ingredient] = (totals[ingredient] || 0) + quantity;
      });
    });
    order.totals = totals;
  }

  const roundForInput = (n) => Math.round(n * 100) / 100;

  // Ask before deleting a single ingredient too. Set to false to delete it instantly.
  const CONFIRM_INGREDIENT_DELETE = true;

  /* ---------- In-app confirmation dialog (from dialog.js) ---------- */
  const askConfirm = (options) => appDialog.confirm(options);

  /* ---------- HTML ----------
     English: exactly the same markup as script.js.
     Hindi:   same layout, but Hindi dish / ingredient names and units. */
  function rowHTML(ingredient, source, separator) {
    const [value, unit] = EvaluateUnit(ingredient, source);
    if (lang.isHindi()) {
      return `<div>${lang.ingredient(ingredient)}: ${value} ${lang.unit(unit)}</div>`;
    }
    return `<div>${ingredient}${separator}${value}${unit}</div>`;
  }

  function overallHTML(order) {
    let html = '';
    for (const ingredient in order.totals) {
      html += rowHTML(ingredient, order.totals, ': ');
    }
    return html;
  }

  function buildHTML(order, edit) {
    const hi = lang.isHindi();
    let html = '';

    order.dishes.forEach((dish, d) => {
      const title = hi ? lang.dish(dish.label) : dish.value;
      html += edit
        ? `<h1 class="dish-head"><span>${title}</span>` +
          `<button type="button" class="mini-btn danger" data-act="del-dish" data-d="${d}">${lang.t('delDishBtn')}</button></h1>`
        : `<h1>${title}</h1>`;

      for (const ingredient in dish.recipe) {
        if (edit) {
          const baseUnit = ingredientUnits[ingredient] || 'g';
          const name = hi ? lang.ingredient(ingredient) : ingredient;
          html +=
            `<div class="edit-row"><span>${name}</span>` +
            `<span class="edit-controls">` +
            `<input type="number" min="0" step="any" inputmode="decimal" ` +
            `value="${roundForInput(dish.recipe[ingredient])}" ` +
            `data-d="${d}" data-ing="${ingredient}" aria-label="${name} (${lang.unit(baseUnit)})" />` +
            `<em>${lang.unit(baseUnit)}</em>` +
            `<button type="button" class="mini-btn danger" data-act="del-ing" data-d="${d}" data-ing="${ingredient}" ` +
            `aria-label="${lang.t('btnDelete')} ${name}">&times;</button>` +
            `</span></div>`;
        } else {
          html += rowHTML(ingredient, dish.recipe, ':');
        }
      }
    });

    html +=
      `<h1>${hi ? lang.t('overall') : 'Over All Ingredients'}</h1>` +
      overallHTML(order);
    return html;
  }

  /* ---------- rendering ---------- */
  function render() {
    const order = window.lastOrder;
    if (!order || order.dishes.length === 0) {
      // everything was deleted
      list.innerHTML = '<div>' + lang.t('allRemoved') + '</div>';
      editing = false;
      syncToolbar();
      if (typeof updateDownloadButtons === 'function') updateDownloadButtons();
      return;
    }
    list.innerHTML = buildHTML(order, editing);
  }

  // Only the last section changes when a quantity is edited, so rewrite just that
  // (keeps the cursor where it is while you type through the fields).
  function refreshOverall() {
    const heads = list.querySelectorAll('h1');
    const last = heads[heads.length - 1];
    while (last.nextSibling) last.nextSibling.remove();
    last.insertAdjacentHTML('afterend', overallHTML(window.lastOrder));
  }

  function syncToolbar() {
    const order = window.lastOrder;
    tools.hidden = !(order && order.dishes.length > 0);
    editBtn.textContent = editing ? lang.t('btnDone') : lang.t('btnEdit');
    editBtn.classList.toggle('active', editing);
    hint.hidden = !editing;
  }

  function setEditMode(on) {
    editing = on;
    render();
    syncToolbar();
  }

  /* ---------- events ---------- */
  editBtn.addEventListener('click', () => setEditMode(!editing));

  list.addEventListener('click', async (event) => {
    const btn = event.target.closest('[data-act]');
    if (!btn || !editing) return;
    const order = window.lastOrder;
    const dish = order.dishes[Number(btn.dataset.d)];
    if (!dish) return;

    if (btn.dataset.act === 'del-dish') {
      const ok = await askConfirm({
        title: lang.t('dlgDelDishTitle'),
        message: lang.t('dlgDelDishMsg', { name: lang.dish(dish.label) }),
        confirmText: lang.t('btnDelete'),
        cancelText: lang.t('btnCancel'),
      });
      if (!ok) return;
      const index = order.dishes.indexOf(dish);
      if (index === -1) return;
      order.dishes.splice(index, 1);
    } else if (btn.dataset.act === 'del-ing') {
      const ingredient = btn.dataset.ing;
      if (CONFIRM_INGREDIENT_DELETE) {
        const ok = await askConfirm({
          title: lang.t('dlgDelIngTitle'),
          message: lang.t('dlgDelIngMsg', {
            ing: lang.ingredient(ingredient, ingredient),
            dish: lang.dish(dish.label),
          }),
          confirmText: lang.t('btnDelete'),
          cancelText: lang.t('btnCancel'),
        });
        if (!ok) return;
      }
      delete dish.recipe[ingredient];
    }
    recomputeTotals(order);
    render();
    syncToolbar();
    if (typeof updateDownloadButtons === 'function') updateDownloadButtons();
  });

  list.addEventListener('change', (event) => {
    const input = event.target;
    if (!editing || !input.matches('input[data-ing]')) return;
    const order = window.lastOrder;
    const recipe = order.dishes[Number(input.dataset.d)].recipe;
    const ingredient = input.dataset.ing;
    const value = parseFloat(input.value);

    if (!isFinite(value) || value < 0) {
      input.value = roundForInput(recipe[ingredient]); // reject bad input
      return;
    }
    recipe[ingredient] = value;
    recomputeTotals(order);
    refreshOverall();
  });

  // When script.js stores a freshly submitted order: leave edit mode, show the Edit button.
  form.addEventListener('submit', () => {
    if (window.lastOrder && window.lastOrder !== lastSeen) {
      lastSeen = window.lastOrder;
      editing = false;
      syncToolbar();
      if (lang.isHindi()) render(); // script.js drew the English list; redraw it in Hindi
    }
  });

  // Language switch: redraw the list (and keep edit mode as it is)
  document.addEventListener('langchange', () => {
    if (window.lastOrder && window.lastOrder.dishes.length > 0) render();
    syncToolbar();
  });

  syncToolbar();
})();
