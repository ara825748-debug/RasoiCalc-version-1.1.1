/* ===========================================================
   RasoiCalc – PDF export
   1) Catering Menu PDF      (dishes only, grouped by category)
   2) Ingredient List PDF    (dishes + ingredients + quantities)

   English PDFs use jsPDF's normal (selectable) text.
   Hindi PDFs (or any text that is not plain Latin, e.g. a client name typed
   in Hindi) are drawn through the browser's own text engine, so Devanagari
   letters join correctly, and are placed on the page as sharp images.

   Needs, loaded BEFORE this file:
     - jsPDF (CDN <script> tag in index.html)
     - hindi.js, lang.js, dialog.js, EvaluateUnit.js
   Reads the data that script.js stores in window.lastOrder.
   =========================================================== */
(function () {
  'use strict';

  /* ---------- Settings you may want to tweak ---------- */
  const MENU_COLUMNS = 2; // category cards per row in the Menu PDF (2 or 3)

  const COLORS = {
    green: [25, 60, 50], // #193c32
    ivory: [245, 243, 236], // #f5f3ec
    border: [217, 222, 215], // #d9ded7
    accent: [217, 154, 69], // #d99a45
    white: [255, 255, 255],
    text: [28, 43, 38], // #1c2b26
    muted: [109, 122, 115], // #6d7a73
    onGreen: [214, 228, 220], // soft text on the dark header
  };

  const PAGE = { w: 210, h: 297, margin: 14, top: 24, bottom: 281 };

  const FONT_STACK =
    '"Noto Sans Devanagari","Nirmala UI","Mangal","Kohinoor Devanagari","Devanagari Sangam MN","Lohit Devanagari","Segoe UI",Arial,sans-serif';

  /* ---------- Small helpers ---------- */
  const fill = (doc, c) => doc.setFillColor(c[0], c[1], c[2]);
  const stroke = (doc, c) => doc.setDrawColor(c[0], c[1], c[2]);

  function getJsPDF() {
    return window.jspdf && window.jspdf.jsPDF ? window.jspdf.jsPDF : null;
  }

  /* ===========================================================
     Text renderer  (R)
     One small interface used by all drawing code:
       R.font(bold, sizePt)  R.color([r,g,b])
       R.text(str, x, y, {align})  R.width(str)  R.wrap(str, maxW, maxLines)
     =========================================================== */
  let R = null;

  function makeRenderer(doc, unicode) {
    const PT = 25.4 / 72; // mm per point
    const SCALE = 12; // canvas pixels per mm (~300 dpi)
    const st = { bold: false, size: 10, color: [0, 0, 0] };
    let cvs = null;
    let ctx = null;

    if (unicode) {
      cvs = document.createElement('canvas');
      ctx = cvs.getContext('2d');
    }

    const cssFont = () =>
      (st.bold ? 700 : 400) + ' ' + st.size * PT * SCALE + 'px ' + FONT_STACK;

    function applyToDoc() {
      doc.setFont('helvetica', st.bold ? 'bold' : 'normal');
      doc.setFontSize(st.size);
      doc.setTextColor(st.color[0], st.color[1], st.color[2]);
    }

    const api = {
      unicode,
      font(bold, size) {
        st.bold = bold;
        st.size = size;
      },
      color(c) {
        st.color = c;
      },
      width(str) {
        if (unicode) {
          ctx.font = cssFont();
          return ctx.measureText(str).width / SCALE;
        }
        applyToDoc();
        return doc.getTextWidth(str);
      },
      text(str, x, y, opts) {
        if (!str) return;
        const align = opts && opts.align;
        if (!unicode) {
          applyToDoc();
          doc.text(str, x, y, align ? { align } : undefined);
          return;
        }
        const em = st.size * PT;
        const pad = 0.5;
        const up = em * 1.25; // room for Devanagari headline marks
        const down = em * 0.6; // room for marks below the line
        const w = api.width(str);
        cvs.width = Math.ceil((w + 2 * pad) * SCALE);
        cvs.height = Math.ceil((up + down) * SCALE);
        ctx.font = cssFont();
        ctx.fillStyle = 'rgb(' + st.color.join(',') + ')';
        ctx.textBaseline = 'alphabetic';
        ctx.fillText(str, pad * SCALE, up * SCALE);
        const x0 =
          align === 'right'
            ? x - w - pad
            : align === 'center'
              ? x - w / 2 - pad
              : x - pad;
        const alias = [str, st.bold, st.size, st.color.join(',')].join('|');
        doc.addImage(
          cvs.toDataURL('image/png'),
          'PNG',
          x0,
          y - up,
          cvs.width / SCALE,
          cvs.height / SCALE,
          alias,
          'FAST',
        );
      },
      ellipsize(str, maxW) {
        if (api.width(str) <= maxW) return str;
        let t = str;
        while (t.length > 1 && api.width(t + '...') > maxW) t = t.slice(0, -1);
        return t.trim() + '...';
      },
      wrap(text, maxW, maxLines) {
        const words = String(text || '-').split(' ');
        const lines = [];
        let cur = '';
        words.forEach((word) => {
          const attempt = cur ? cur + ' ' + word : word;
          if (api.width(attempt) <= maxW) {
            cur = attempt;
            return;
          }
          if (cur) lines.push(cur);
          cur = word;
          while (api.width(cur) > maxW && cur.length > 1) {
            // a single very long word: cut it
            let k = cur.length - 1;
            while (k > 1 && api.width(cur.slice(0, k)) > maxW) k--;
            lines.push(cur.slice(0, k));
            cur = cur.slice(k);
          }
        });
        if (cur) lines.push(cur);
        if (maxLines && lines.length > maxLines) {
          lines.length = maxLines;
          lines[maxLines - 1] = api.ellipsize(
            lines[maxLines - 1] + '...',
            maxW,
          );
        }
        return lines.length ? lines : ['-'];
      },
    };
    return api;
  }

  // Latin-only text can use jsPDF's built-in font.
  function clean(text) {
    let s = String(text == null ? '' : text)
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
    if (!R || !R.unicode) s = s.replace(/[^\x20-\x7E\u00A0-\u00FF]/g, '?');
    return s;
  }

  const hasNonLatin = (s) =>
    /[^\x00-\u00FF\u2018\u2019\u201C\u201D\u2013\u2014]/.test(String(s || ''));

  async function ensureFonts() {
    try {
      if (document.fonts && document.fonts.load) {
        const sample = 'अआइ कखग ABC abc 0123 ,.:()/&-';
        await Promise.all([
          document.fonts.load('400 24px "Noto Sans Devanagari"', sample),
          document.fonts.load('700 24px "Noto Sans Devanagari"', sample),
        ]);
        await document.fonts.ready;
      }
    } catch (e) {
      /* offline: the browser falls back to a Devanagari font on the device */
    }
  }

  // "roastedCuminPowder" -> "Roasted Cumin Powder"
  function prettyName(key) {
    const spaced = key
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2');
    return spaced.charAt(0).toUpperCase() + spaced.slice(1);
  }

  const ingredientName = (key) => lang.ingredient(key, prettyName(key));

  // Uses YOUR EvaluateUnit(): picks g/kg/ml/L, then tidies the number.
  function formatQuantity(ingredient, source) {
    const [value, unit] = EvaluateUnit(ingredient, source);
    const n = Math.round(Number(value) * 100) / 100; // 1.414 -> 1.41, "1.4" -> 1.4
    return n + ' ' + lang.unit(unit);
  }

  function safeFileName(text) {
    return (
      String(text || '')
        .replace(/[^\p{L}\p{M}\p{N}]+/gu, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 40) || 'Order'
    );
  }

  function today() {
    return new Date().toLocaleDateString(lang.isHindi() ? 'hi-IN' : 'en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  /* ---------- Logo (same shapes as logo.svg, drawn as vectors) ---------- */
  function drawLogo(doc, x, y, size) {
    const s = size / 200;
    const X = (v) => x + v * s;
    const Y = (v) => y + v * s;

    fill(doc, COLORS.accent);
    doc.circle(X(100), Y(48), 5 * s, 'F');

    fill(doc, COLORS.ivory); // dome
    doc.lines(
      [
        [0, -28 * s, 92 * s, -28 * s, 92 * s, 0],
        [-92 * s, 0],
      ],
      X(54),
      Y(88),
      [1, 1],
      'F',
      true,
    );
    fill(doc, COLORS.border);
    doc.roundedRect(X(46), Y(92), 108 * s, 5 * s, 2.5 * s, 2.5 * s, 'F');

    doc.roundedRect(X(60), Y(108), 80 * s, 12 * s, 4 * s, 4 * s, 'F'); // tray
    fill(doc, COLORS.green);
    doc.roundedRect(X(112), Y(112), 20 * s, 4 * s, 2 * s, 2 * s, 'F');

    const grid = [
      [128, [COLORS.white, COLORS.white, COLORS.accent]],
      [145, [COLORS.white, COLORS.white, COLORS.ivory]],
    ];
    grid.forEach(([gy, colors]) => {
      [60, 90, 120].forEach((gx, i) => {
        fill(doc, colors[i]);
        doc.roundedRect(X(gx), Y(gy), 20 * s, 11 * s, 3 * s, 3 * s, 'F');
      });
    });
  }

  /* ---------- Headers & footers ---------- */
  function drawHeader(doc, subtitle, catererName) {
    const H = 32;
    fill(doc, COLORS.green);
    doc.rect(0, 0, PAGE.w, H, 'F');
    drawLogo(doc, 11, 5.5, 21);

    R.font(true, 18);
    R.color(COLORS.white);
    R.text('RasoiCalc', 34, 15);

    R.font(false, 9.5);
    R.color(COLORS.onGreen);
    R.text(subtitle, 34, 21.5);

    const right = PAGE.w - PAGE.margin;
    R.font(true, 7.5);
    R.color(COLORS.accent);
    R.text(lang.t('pdfCaterer'), right, 11.5, { align: 'right' });

    R.font(true, 13);
    R.color(COLORS.white);
    const lines = R.wrap(catererName, 95, 2);
    const startY = lines.length === 1 ? 19 : 17.5;
    lines.forEach((l, i) =>
      R.text(l, right, startY + i * 5.6, { align: 'right' }),
    );
    return H;
  }

  // Slim header for pages 2, 3, ...
  function addContinuationPage(doc, order, label) {
    doc.addPage();
    fill(doc, COLORS.green);
    doc.rect(0, 0, PAGE.w, 15, 'F');
    drawLogo(doc, 11, 1.5, 12);
    R.font(true, 12);
    R.color(COLORS.white);
    R.text('RasoiCalc', 25, 8);
    R.font(false, 8.5);
    R.color(COLORS.onGreen);
    R.text(label, 25, 12.2);
    R.text(
      R.ellipsize(lang.t('pdfClientColon') + ' ' + order.clientName, 80),
      PAGE.w - PAGE.margin,
      9.5,
      { align: 'right' },
    );
    return PAGE.top;
  }

  function drawFooters(doc) {
    const total = doc.getNumberOfPages();
    for (let i = 1; i <= total; i++) {
      doc.setPage(i);
      stroke(doc, COLORS.border);
      doc.setLineWidth(0.25);
      doc.line(PAGE.margin, 287, PAGE.w - PAGE.margin, 287);
      R.font(false, 8);
      R.color(COLORS.muted);
      R.text(lang.t('pdfFooter'), PAGE.margin, 292);
      R.text(lang.t('pdfPage', { i, n: total }), PAGE.w - PAGE.margin, 292, {
        align: 'right',
      });
    }
  }

  /* ---------- Data both PDFs share ---------- */
  function orderTexts(order) {
    return {
      catererName: clean(order.catererName),
      clientName: clean(order.clientName),
      clientAddress: clean(order.clientAddress),
      people: order.people,
    };
  }

  function startDocument(order) {
    const JsPDF = getJsPDF();
    const doc = new JsPDF({
      unit: 'mm',
      format: 'a4',
      orientation: 'portrait',
    });
    const unicode =
      lang.isHindi() ||
      hasNonLatin(order.catererName) ||
      hasNonLatin(order.clientName) ||
      hasNonLatin(order.clientAddress);
    R = makeRenderer(doc, unicode);
    return doc;
  }

  /* ===========================================================
     1) CATERING MENU PDF
     =========================================================== */
  const CARD = {
    gap: 5,
    pad: 4.5,
    titleSize: 10,
    itemSize: 9.5,
    itemLine: 4.2,
    itemPadY: 1.9,
    pillW: 17,
  };

  // Groups dishes by category (same order as the form), names in the current language.
  function groupByCategory(dishes) {
    const map = new Map();
    dishes.forEach((d) => {
      if (!map.has(d.category)) map.set(d.category, []);
      map.get(d.category).push(clean(lang.dish(d.label)));
    });
    return [...map].map(([category, items]) => ({
      title: clean(lang.category(category)),
      items,
    }));
  }

  function prepareCard(title, items, cw) {
    R.font(true, CARD.titleSize);
    const titleLines = R.wrap(title, cw - 2 * CARD.pad - CARD.pillW - 2, 3);
    const headH = Math.max(12, titleLines.length * 4.6 + 6.5);

    R.font(false, CARD.itemSize);
    const rows = items.map((t) => {
      const lines = R.wrap(t, cw - 2 * CARD.pad - 4.5, 3);
      return { lines, h: lines.length * CARD.itemLine + 2 * CARD.itemPadY };
    });
    const h = headH + rows.reduce((s, r) => s + r.h, 0) + 2.5;
    return { titleLines, headH, rows, h, count: items.length };
  }

  // Splits a very long category over several cards so it never overflows a page.
  function buildCards(groups, cw, availH) {
    const cards = [];
    groups.forEach((g) => {
      let idx = 0;
      let part = 0;
      while (idx < g.items.length) {
        const title = part ? g.title + ' ' + lang.t('pdfCont') : g.title;
        let k = 1;
        let best = prepareCard(title, g.items.slice(idx, idx + 1), cw);
        while (idx + k < g.items.length) {
          const next = prepareCard(title, g.items.slice(idx, idx + k + 1), cw);
          if (next.h > availH) break;
          best = next;
          k++;
        }
        cards.push(best);
        idx += k;
        part++;
      }
    });
    return cards;
  }

  function drawCard(doc, x, y, cw, h, card) {
    fill(doc, COLORS.white);
    stroke(doc, COLORS.border);
    doc.setLineWidth(0.3);
    doc.roundedRect(x, y, cw, h, 3, 3, 'FD');

    // title
    R.font(true, CARD.titleSize);
    R.color(COLORS.green);
    card.titleLines.forEach((l, i) =>
      R.text(l, x + CARD.pad, y + 7.4 + i * 4.6),
    );

    // "N items" pill
    const pillText = lang.t(card.count === 1 ? 'pdfItem' : 'pdfItems', {
      n: card.count,
    });
    R.font(true, 7.5);
    const pw = R.width(pillText) + 5;
    const px = x + cw - CARD.pad - pw;
    fill(doc, COLORS.ivory);
    stroke(doc, COLORS.border);
    doc.roundedRect(px, y + 3.6, pw, 5.6, 2.8, 2.8, 'FD');
    R.color(COLORS.text);
    R.text(pillText, px + pw / 2, y + 7.5, { align: 'center' });

    // divider under header
    stroke(doc, COLORS.border);
    doc.line(x + CARD.pad, y + card.headH, x + cw - CARD.pad, y + card.headH);

    // items
    R.font(false, CARD.itemSize);
    let iy = y + card.headH;
    card.rows.forEach((r, i) => {
      fill(doc, COLORS.accent);
      doc.circle(x + CARD.pad + 1, iy + CARD.itemPadY + 2.9, 0.9, 'F');
      R.font(false, CARD.itemSize);
      R.color(COLORS.text);
      r.lines.forEach((l, li) =>
        R.text(
          l,
          x + CARD.pad + 4.5,
          iy + CARD.itemPadY + 3.7 + li * CARD.itemLine,
        ),
      );
      iy += r.h;
      if (i < card.rows.length - 1) {
        stroke(doc, COLORS.border);
        doc.setLineWidth(0.2);
        doc.setLineDashPattern([0.6, 0.8], 0);
        doc.line(x + CARD.pad, iy, x + cw - CARD.pad, iy);
        doc.setLineDashPattern([], 0);
      }
    });
  }

  function drawInfoBox(doc, y, cols) {
    const x0 = PAGE.margin;
    const w = PAGE.w - 2 * PAGE.margin;
    const pad = 5;
    const gap = 5;

    R.font(true, 10.5);
    const prepared = cols.map((c) => ({
      ...c,
      lines: R.wrap(c.value, c.w, 3),
    }));
    const maxLines = Math.max(...prepared.map((c) => c.lines.length));
    const h = pad + 4 + maxLines * 5 + pad - 0.5;

    fill(doc, COLORS.ivory);
    stroke(doc, COLORS.border);
    doc.setLineWidth(0.3);
    doc.roundedRect(x0, y, w, h, 3, 3, 'FD');

    let x = x0 + pad;
    prepared.forEach((c) => {
      R.font(true, 7.5);
      R.color(COLORS.muted);
      R.text(c.label.toUpperCase(), x, y + pad + 1.5);
      R.font(true, 10.5);
      R.color(COLORS.text);
      c.lines.forEach((l, i) => R.text(l, x, y + pad + 7 + i * 5));
      x += c.w + gap;
    });
    return y + h;
  }

  async function createMenuPDF(order) {
    const doc = startDocument(order);
    if (R.unicode) await ensureFonts();
    const o = orderTexts(order);
    const sheetTitle = lang.t('pdfMenuTitle');
    doc.setProperties({
      title: 'Catering Menu - RasoiCalc',
      creator: 'RasoiCalc',
    });

    let y = drawHeader(doc, sheetTitle, o.catererName) + 8;
    y = drawInfoBox(doc, y, [
      { label: lang.t('pdfClientName'), value: o.clientName, w: 50 },
      { label: lang.t('pdfClientAddr'), value: o.clientAddress, w: 84 },
      { label: lang.t('pdfGuests'), value: String(o.people), w: 28 },
    ]);

    // "Selected Menu" heading with a rule, like the reference
    y += 11;
    R.font(true, 12);
    R.color(COLORS.green);
    const heading = lang.t('pdfSelectedMenu');
    R.text(heading, PAGE.margin, y);
    const tw = R.width(heading);
    stroke(doc, COLORS.border);
    doc.setLineWidth(0.3);
    doc.line(PAGE.margin + tw + 4, y - 1.3, PAGE.w - PAGE.margin, y - 1.3);
    y += 6;

    const cw =
      (PAGE.w - 2 * PAGE.margin - (MENU_COLUMNS - 1) * CARD.gap) / MENU_COLUMNS;
    const cards = buildCards(
      groupByCategory(order.dishes),
      cw,
      PAGE.bottom - PAGE.top,
    );

    for (let i = 0; i < cards.length; i += MENU_COLUMNS) {
      const row = cards.slice(i, i + MENU_COLUMNS);
      const rowH = Math.max(...row.map((c) => c.h));
      if (y + rowH > PAGE.bottom) {
        y = addContinuationPage(doc, o, sheetTitle);
      }
      row.forEach((card, c) =>
        drawCard(doc, PAGE.margin + c * (cw + CARD.gap), y, cw, rowH, card),
      );
      y += rowH + CARD.gap;
    }

    drawFooters(doc);
    return doc;
  }

  /* ===========================================================
     2) INGREDIENT LIST PDF
     =========================================================== */
  const ROW_H = 8;
  const HEAD_H = 11;

  function drawLabelled(x, y, w, label, value) {
    R.font(true, 9);
    R.color(COLORS.text);
    R.text(label, x, y);
    const lw = R.width(label + ' ');
    R.font(false, 9);
    const lines = R.wrap(value, w - lw, 3);
    lines.forEach((l, i) => R.text(l, x + lw, y + i * 4.4));
    return lines.length;
  }

  function drawInfoBar(doc, y, o) {
    const xL = PAGE.margin;
    const wL = 88;
    const xR = 108;
    const wR = PAGE.w - PAGE.margin - xR;
    const lblClient = lang.t('pdfClientColon');
    const lblAddress = lang.t('pdfAddressColon');

    // measure first so the bar can be the right height
    R.font(true, 9);
    const wClientLabel = R.width(lblClient + ' ');
    const wAddressLabel = R.width(lblAddress + ' ');
    R.font(false, 9);
    const nAddr = R.wrap(o.clientAddress, wR - wAddressLabel, 3).length;
    const nName = R.wrap(o.clientName, wL - wClientLabel, 3).length;
    const row1 = Math.max(nAddr, nName) * 4.4;
    const h = 4 + row1 + 1.6 + 4.4 + 3.2;

    fill(doc, COLORS.ivory);
    doc.rect(0, y, PAGE.w, h, 'F');
    stroke(doc, COLORS.border);
    doc.setLineWidth(0.25);
    doc.line(0, y + h, PAGE.w, y + h);

    const y1 = y + 7;
    drawLabelled(xL, y1, wL, lblClient, o.clientName);
    drawLabelled(xR, y1, wR, lblAddress, o.clientAddress);
    const y2 = y1 + row1 + 1.6;
    drawLabelled(xL, y2, wL, lang.t('pdfGuestsColon'), String(o.people));
    drawLabelled(xR, y2, wR, lang.t('pdfDateColon'), today());
    return y + h;
  }

  function buildSections(order) {
    const sections = order.dishes.map((d) => ({
      title: clean(lang.dish(d.label)),
      rows: Object.keys(d.recipe).map((k) => ({
        name: ingredientName(k),
        qty: formatQuantity(k, d.recipe),
      })),
    }));
    sections.push({
      title: lang.t('overall'),
      total: true,
      rows: Object.keys(order.totals).map((k) => ({
        name: ingredientName(k),
        qty: formatQuantity(k, order.totals),
      })),
    });
    // a dish whose ingredients were all deleted has nothing to list
    return sections.filter((sec) => sec.rows.length > 0);
  }

  async function createIngredientPDF(order) {
    const doc = startDocument(order);
    if (R.unicode) await ensureFonts();
    const o = orderTexts(order);
    const sheetTitle = lang.t('pdfIngTitle');
    doc.setProperties({
      title: 'Ingredient List - RasoiCalc',
      creator: 'RasoiCalc',
    });

    let y = drawHeader(doc, sheetTitle, o.catererName);
    y = drawInfoBar(doc, y, o) + 9;

    const left = PAGE.margin;
    const right = PAGE.w - PAGE.margin;
    const newPage = () => addContinuationPage(doc, o, sheetTitle);

    buildSections(order).forEach((sec) => {
      let i = 0;
      while (i < sec.rows.length) {
        // keep a heading together with at least its first two rows
        const need = HEAD_H + ROW_H * Math.min(2, sec.rows.length - i);
        if (y + need > PAGE.bottom) y = newPage();

        // heading
        R.font(true, 11.5);
        R.color(COLORS.text);
        R.text(
          i === 0 ? sec.title : sec.title + ' ' + lang.t('pdfCont'),
          left,
          y + 4.5,
        );
        R.font(false, 8);
        R.color(COLORS.muted);
        const n = sec.rows.length;
        R.text(
          lang.t(n === 1 ? 'pdfIngredient' : 'pdfIngredients', { n }),
          right,
          y + 4.5,
          {
            align: 'right',
          },
        );
        if (sec.total) {
          stroke(doc, COLORS.accent);
          doc.setLineWidth(0.9);
        } else {
          stroke(doc, COLORS.text);
          doc.setLineWidth(0.4);
        }
        doc.line(left, y + 7, right, y + 7);
        y += HEAD_H;

        // rows
        while (i < sec.rows.length && y + ROW_H <= PAGE.bottom) {
          const r = sec.rows[i];
          fill(doc, COLORS.accent);
          doc.circle(left + 2, y + ROW_H / 2, 0.9, 'F');
          R.font(false, 10);
          R.color(COLORS.text);
          R.text(R.ellipsize(r.name, 110), left + 6, y + ROW_H / 2 + 1.2);
          R.font(true, 10);
          R.text(r.qty, right, y + ROW_H / 2 + 1.2, { align: 'right' });
          stroke(doc, COLORS.border);
          doc.setLineWidth(0.2);
          doc.line(left, y + ROW_H, right, y + ROW_H);
          y += ROW_H;
          i++;
        }
        if (i < sec.rows.length) y = newPage();
      }
      y += 6; // space between sections
    });

    drawFooters(doc);
    return doc;
  }

  /* ===========================================================
     Buttons
     =========================================================== */
  function getOrder() {
    const order = window.lastOrder;
    if (!order || !order.dishes || order.dishes.length === 0) {
      appDialog.alert({
        title: lang.t('dlgNothingTitle'),
        message: lang.t('dlgNothingMsg'),
      });
      return null;
    }
    if (!getJsPDF()) {
      appDialog.alert({
        title: lang.t('dlgLibTitle'),
        message: lang.t('dlgLibMsg'),
      });
      return null;
    }
    return order;
  }

  async function download(button, build, prefix, order) {
    button.disabled = true;
    try {
      const doc = await build(order);
      doc.save(prefix + safeFileName(order.clientName) + '.pdf');
    } catch (err) {
      console.error(err);
      appDialog.alert({
        title: lang.t('dlgNotice'),
        message: String(err && err.message ? err.message : err),
      });
    } finally {
      button.disabled = false;
    }
  }

  // Called by script.js after every successful submit, and when the checkbox changes.
  window.updateDownloadButtons = function () {
    const box = document.getElementById('downloadActions');
    const ingredientBtn = document.getElementById('downloadIngredientBtn');
    const checkbox = document.getElementById('includeIngredients');
    if (!box || !ingredientBtn || !checkbox) return;
    box.hidden = !(window.lastOrder && window.lastOrder.dishes.length > 0); // first button: only after a successful submit
    ingredientBtn.hidden = !checkbox.checked; // second button: only if ticked
  };

  document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.getElementById('downloadMenuBtn');
    const ingredientBtn = document.getElementById('downloadIngredientBtn');
    const checkbox = document.getElementById('includeIngredients');

    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        const order = getOrder();
        if (order) download(menuBtn, createMenuPDF, 'RasoiCalc_Menu_', order);
      });
    }
    if (ingredientBtn) {
      ingredientBtn.addEventListener('click', function () {
        const order = getOrder();
        if (order)
          download(
            ingredientBtn,
            createIngredientPDF,
            'RasoiCalc_Ingredient_List_',
            order,
          );
      });
    }
    if (checkbox)
      checkbox.addEventListener('change', window.updateDownloadButtons);
    window.updateDownloadButtons();
  });

  // exposed so you can test from the console
  window.RasoiPDF = { createMenuPDF, createIngredientPDF };
})();
