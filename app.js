(function () {
  const DATA = window.STUDY_DATA;
  const EXAM = window.EXAM_DATA || { total: 0, groups: [], keywords: [], questions: [] };
  const STORAGE_DONE = 'khdl_done_chapters_v1';
  const STORAGE_THEME = 'khdl_theme_v1';

  const validChapterIds = new Set(DATA.chapters.map((c) => c.id));
  const savedDone = JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]').filter((id) => validChapterIds.has(id));

  const state = {
    tab: 'chapters',
    query: '',
    chFilter: 'all',
    csFilter: 'all',
    examFilter: 'all',
    examKw: '',
    quizMode: false,
    quizPicks: {},
    quizPeek: new Set(),
    done: new Set(savedDone),
    activeTocId: ''
  };

  const els = {
    root: document.getElementById('contentRoot'),
    tocNav: document.getElementById('tocNav'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    printBtn: document.getElementById('printBtn'),
    menuToggleBtn: document.getElementById('menuToggleBtn'),
    menuCloseBtn: document.getElementById('menuCloseBtn'),
    sidebar: document.getElementById('sidebar'),
    backdrop: document.getElementById('drawerBackdrop'),
    statusBanner: document.getElementById('statusBanner'),
    progressText: document.getElementById('progressText'),
    progressFill: document.getElementById('progressFill'),
    readProgressBar: document.getElementById('readProgressBar'),
    toast: document.getElementById('toast'),
    tabBtns: Array.from(document.querySelectorAll('.tab-btn'))
  };

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderInlineText(text, query) {
    const html = escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');
    return highlightHtml(html, query);
  }

  function stripTags(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  function highlightHtml(html, query) {
    const q = query.trim();
    if (!q) return html;
    const safeQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(${safeQ})`, 'gi');
    return html
      .split(/(<[^>]+>)/g)
      .map((part) => (part.startsWith('<') ? part : part.replace(re, '<mark>$1</mark>')))
      .join('');
  }

  function matchesQuery(text, query) {
    if (!query.trim()) return true;
    return stripTags(text).toLowerCase().includes(query.trim().toLowerCase());
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2000);
  }

  function copyForAI(title, source, bodyText) {
    const payload = `Ngữ cảnh ôn thi KHDL (${source}):\n${title}\n${bodyText}\n\nHãy giải thích ngắn gọn hoặc cho ví dụ trắc nghiệm theo AGENT.md.`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(payload).then(
        () => showToast('Đã copy ngữ cảnh hỏi AI'),
        () => showToast('Không thể copy tự động trên trình duyệt này')
      );
    } else {
      showToast('Trình duyệt không hỗ trợ Clipboard API');
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_THEME, next);
    document.body.style.opacity = '0.999';
    void document.body.offsetHeight;
    requestAnimationFrame(() => {
      document.body.style.opacity = '';
    });
  }

  function openDrawer() {
    els.sidebar.classList.add('is-open');
    els.backdrop.hidden = false;
    els.menuToggleBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    els.sidebar.classList.remove('is-open');
    els.backdrop.hidden = true;
    els.menuToggleBtn.setAttribute('aria-expanded', 'false');
  }

  function updateProgress() {
    const count = state.done.size;
    const total = DATA.chapters.length;
    els.progressText.textContent = `${count} / ${total}`;
    els.progressFill.style.width = `${Math.round((count / total) * 100)}%`;
  }

  function renderStatusBanner(visibleCount) {
    if (!state.query.trim()) {
      els.statusBanner.hidden = true;
      return;
    }
    els.statusBanner.hidden = false;
    els.statusBanner.innerHTML = `
      <span>${escapeHtml(`Tìm "${state.query.trim()}": ${visibleCount} mục khớp`)}</span>
      <button type="button" class="copy-ai-btn" id="resetFilterBtn">Hiện tất cả</button>
    `;
    document.getElementById('resetFilterBtn').addEventListener('click', () => {
      state.query = '';
      els.searchInput.value = '';
      els.searchClearBtn.hidden = true;
      render();
    });
  }

  function renderDataTable(columns, codeCols, rows, q) {
    const codeSet = new Set(codeCols || []);
    return `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>${columns.map((col) => `<th>${escapeHtml(col)}</th>`).join('')}</tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (row) => `
              <tr>
                ${row.map((cell, idx) => `<td>${renderCheatsheetCell(cell, codeSet.has(idx), q)}</td>`).join('')}
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`;
  }

  function renderChapters() {
    const q = state.query;
    const hasQuery = Boolean(q.trim());
    const activeChip = hasQuery ? 'all' : state.chFilter;

    const filtered = DATA.chapters
      .filter((ch) => activeChip === 'all' || activeChip === ch.id)
      .map((ch) => {
        const chMatches = !hasQuery || matchesQuery(ch.title, q);
        const sections = ch.sections
          .map((sec) => {
            const secMatches = chMatches || matchesQuery(sec.title, q);
            const points = sec.points.filter(
              (p) => secMatches || matchesQuery(`${p.lead} ${p.body} ${p.code || ''}`, q)
            );
            const tableText = sec.table
              ? `${sec.table.columns.join(' ')} ${sec.table.rows.map((r) => r.map(cellToSearchText).join(' ')).join(' ')}`
              : '';
            const showTable = Boolean(sec.table && (secMatches || matchesQuery(tableText, q)));
            return { ...sec, visiblePoints: points, showTable };
          })
          .filter((sec) => sec.visiblePoints.length > 0 || sec.showTable);
        const showNote = Boolean(ch.textbookNote && (!hasQuery || chMatches || matchesQuery(ch.textbookNote, q)));
        return { ...ch, visibleSections: sections, showNote };
      })
      .filter((ch) => ch.visibleSections.length > 0 || ch.showNote);

    renderStatusBanner(filtered.length);
    renderToc(
      filtered.map((ch) => ({
        id: ch.id,
        label: `${ch.num}. ${ch.title.replace(/^Chương \d+:\s*/, '')}`,
        done: state.done.has(ch.id),
        children: ch.visibleSections.map((sec) => ({ id: sec.id, label: sec.title }))
      }))
    );

    const chChips = [
      { key: 'all', label: 'Tất cả' },
      ...DATA.chapters.map((ch) => ({ key: ch.id, label: `Ch.${ch.num}` }))
    ];
    const chipBarHtml = `
      <div class="cs-chip-bar" role="group" aria-label="Lọc nhanh theo chương">
        ${chChips
          .map(
            (c) => `<button type="button" class="cs-chip${activeChip === c.key ? ' is-active' : ''}" data-ch-chip="${c.key}" aria-pressed="${activeChip === c.key}">${c.label}</button>`
          )
          .join('')}
      </div>
    `;

    const masthead = !hasQuery
      ? `<header class="masthead">
          <h1>Khoa học dữ liệu trong Kinh tế &amp; Lập trình Python</h1>
          <div class="masthead-meta">
            <span>${DATA.chapters.length} chương trọng tâm</span>
            <span>·</span>
            <span>${DATA.cheatsheet.formulas.length} công thức chuẩn hóa</span>
            <span>·</span>
            <span>${EXAM.questions.length} câu ôn thi vẹt</span>
          </div>
        </header>`
      : '';
    const intro = `<p class="section-intro">Tóm tắt chi tiết theo 7 chuyên đề ôn thi cuối kỳ. Nhấn <strong>Đã ôn</strong> để lưu tiến độ hoặc <strong>Copy AI</strong> để hỏi thêm cùng <code>AGENT.md</code>.</p>${chipBarHtml}`;

    if (filtered.length === 0) {
      els.root.innerHTML = `${masthead}${intro}<div class="empty-state">Không tìm thấy nội dung phù hợp trong 7 chương.</div>`;
      bindChapterChips();
      return;
    }

    const html = filtered
      .map((ch) => {
        const isDone = state.done.has(ch.id);
        const sectionsHtml = ch.visibleSections
          .map((sec) => {
            const pointsHtml = sec.visiblePoints
              .map((p) => {
                const badge = p.cram ? `<span class="cram-badge">Trọng tâm</span>` : '';
                const codeHtml = p.code
                  ? `<pre class="mini-code"><code>${highlightHtml(escapeHtml(p.code), q)}</code></pre>`
                  : '';
                return `
                  <li class="point-item">
                    <div class="point-head">${badge}<strong class="point-lead">${highlightHtml(escapeHtml(p.lead), q)}</strong></div>
                    <div class="point-body">${highlightHtml(p.body, q)}</div>
                    ${codeHtml}
                  </li>`;
              })
              .join('');
            const tableHtml = sec.showTable
              ? renderDataTable(sec.table.columns, sec.table.codeCols, sec.table.rows, q)
              : '';
            return `
              <section class="ch-section" id="${sec.id}">
                <h3 class="ch-sec-title">${highlightHtml(escapeHtml(sec.title), q)}</h3>
                <ul class="point-list">${pointsHtml}</ul>
                ${tableHtml}
              </section>`;
          })
          .join('');

        const noteHtml = ch.showNote
          ? `<div class="textbook-note"><strong>Ghi chú trọng tâm:</strong> ${highlightHtml(ch.textbookNote, q)}</div>`
          : '';
        const cleanTitle = ch.title.replace(/^Chương \d+:\s*/, '');
        const chTag = `CH ${String(ch.num).padStart(2, '0')}`;
        return `
          <article class="chapter-block" id="${ch.id}">
            <div class="chapter-head">
              <div>
                <h2 class="chapter-title"><span class="chapter-num-pill">${chTag}</span>${highlightHtml(escapeHtml(cleanTitle), q)}</h2>
                <span class="source-tag">${escapeHtml(ch.source)}</span>
              </div>
              <div class="chapter-meta">
                <button type="button" class="done-toggle" data-done-id="${ch.id}" aria-pressed="${isDone}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>${isDone ? 'Đã ôn' : 'Đánh dấu ôn'}</span>
                </button>
                <button type="button" class="copy-ai-btn" data-copy-chapter="${ch.id}" title="Copy nội dung chương để hỏi AI">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                  <span>Copy AI</span>
                </button>
              </div>
            </div>
            ${sectionsHtml}
            ${noteHtml}
          </article>
        `;
      })
      .join('');

    els.root.innerHTML = masthead + intro + html;
    bindChapterChips();

    els.root.querySelectorAll('[data-done-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-done-id');
        if (state.done.has(id)) state.done.delete(id);
        else state.done.add(id);
        localStorage.setItem(STORAGE_DONE, JSON.stringify(Array.from(state.done)));
        updateProgress();
        renderChapters();
      });
    });

    els.root.querySelectorAll('[data-copy-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-copy-chapter');
        const ch = DATA.chapters.find((c) => c.id === id);
        if (!ch) return;
        const body = ch.sections
          .map((sec) => {
            const pts = sec.points.map((p) => `- ${p.lead}: ${stripTags(p.body)}${p.code ? '\n  Code: ' + p.code.replace(/\n/g, ' ; ') : ''}`).join('\n');
            return `${sec.title}\n${pts}`;
          })
          .join('\n\n');
        copyForAI(ch.title, ch.source, body);
      });
    });
  }

  function bindChapterChips() {
    els.root.querySelectorAll('[data-ch-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.chFilter = btn.getAttribute('data-ch-chip');
        if (state.query.trim()) {
          state.query = '';
          els.searchInput.value = '';
          els.searchClearBtn.hidden = true;
        }
        state.activeTocId = '';
        renderChapters();
      });
    });
  }

  function cellToSearchText(cell) {
    if (Array.isArray(cell)) return cell.join(' ');
    if (cell && typeof cell === 'object') return `${cell.text || ''} ${cell.trap || ''}`;
    return String(cell || '');
  }

  function renderCheatsheetCell(cell, isCode, q) {
    if (isCode) {
      const items = Array.isArray(cell) ? cell : [cell];
      const codes = items
        .map((line) => `<code>${highlightHtml(escapeHtml(String(line)), q)}</code>`)
        .join('');
      return items.length > 1 ? `<div class="code-stack">${codes}</div>` : codes;
    }
    if (cell && typeof cell === 'object') {
      const mainHtml = highlightHtml(escapeHtml(cell.text || ''), q);
      const trapHtml = cell.trap
        ? `<br><span class="cs-trap">${highlightHtml(escapeHtml(cell.trap), q)}</span>`
        : '';
      return mainHtml + trapHtml;
    }
    return highlightHtml(escapeHtml(String(cell || '')), q);
  }

  function renderCheatsheet() {
    const q = state.query;
    const hasQuery = Boolean(q.trim());
    const activeChip = hasQuery ? 'all' : state.csFilter;
    const showKey = (key) => activeChip === 'all' || activeChip === key;

    const matchItem = (obj) => {
      if (!hasQuery) return true;
      return matchesQuery(Object.values(obj).join(' '), q);
    };

    const formulas = showKey('formulas') ? DATA.cheatsheet.formulas.filter(matchItem) : [];
    const extraApis = showKey('extra') ? DATA.cheatsheet.extraApis.filter(matchItem) : [];

    const commandSections = DATA.cheatsheet.commandSections
      .filter((sec) => showKey(sec.chipKey))
      .map((sec) => {
        const groups = sec.groups
          .map((grp) => {
            const rows = grp.rows.filter((row) => {
              if (!hasQuery) return true;
              const hay = [sec.title, grp.title, grp.note || '', ...row.map(cellToSearchText)].join(' ');
              return matchesQuery(hay, q);
            });
            return { ...grp, visibleRows: rows };
          })
          .filter((grp) => grp.visibleRows.length > 0);
        const rowCount = groups.reduce((acc, g) => acc + g.visibleRows.length, 0);
        return { ...sec, visibleGroups: groups, rowCount };
      })
      .filter((sec) => sec.rowCount > 0);

    const cmdTotal = commandSections.reduce((acc, s) => acc + s.rowCount, 0);
    const total = formulas.length + cmdTotal + extraApis.length;

    renderStatusBanner(total);

    const tocItems = [];
    if (formulas.length > 0) tocItems.push({ id: 'cs-formulas', label: `Công thức chuẩn hóa (${formulas.length})` });
    commandSections.forEach((sec) => {
      tocItems.push({ id: sec.id, label: `${sec.tocLabel} (${sec.rowCount})` });
    });
    if (extraApis.length > 0) tocItems.push({ id: 'cs-extra', label: `Tiền xử lý & Trực quan hóa (${extraApis.length})` });
    renderToc(tocItems);

    const chips = [
      { key: 'all', label: 'Tất cả' },
      { key: 'formulas', label: 'Công thức' },
      { key: 'python', label: 'Python' },
      { key: 'numpy', label: 'NumPy' },
      { key: 'pandas', label: 'Pandas' },
      { key: 'extra', label: 'Ch.5–7' }
    ];
    const chipBarHtml = `
      <div class="cs-chip-bar" role="group" aria-label="Lọc nhanh nhóm Cheat Sheet">
        ${chips
          .map(
            (c) => `<button type="button" class="cs-chip${activeChip === c.key ? ' is-active' : ''}" data-cs-chip="${c.key}" aria-pressed="${activeChip === c.key}">${c.label}</button>`
          )
          .join('')}
      </div>
    `;

    const intro = `<p class="section-intro">Bảng tra cứu nhanh công thức chuẩn hóa, tổng hợp câu lệnh Python, NumPy, Pandas và kỹ thuật Tiền xử lý – Trực quan hóa (Ch.5–7).</p>${chipBarHtml}`;

    if (total === 0) {
      els.root.innerHTML = `${intro}<div class="empty-state">Không tìm thấy công thức hoặc hàm phù hợp.</div>`;
      bindCheatSheetChips();
      return;
    }

    let html = intro;

    if (formulas.length > 0) {
      html += `
        <section id="cs-formulas" class="cs-section">
          <h2 class="chapter-title" style="margin-bottom: 12px;">Công thức chuẩn hóa thang đo (Ch.5)</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Chỉ số / Mục</th><th>Công thức</th><th>Ý nghĩa &amp; Ghi nhớ</th></tr>
              </thead>
              <tbody>
                ${formulas
                  .map(
                    (f) => `
                  <tr>
                    <td>${f.cram ? '<span class="cram-badge">Trọng tâm</span>' : ''}<strong>${highlightHtml(escapeHtml(f.name), q)}</strong><br><span class="source-tag">${escapeHtml(f.group)}</span></td>
                    <td class="formula-cell">${highlightHtml(escapeHtml(f.formula), q)}</td>
                    <td>${highlightHtml(escapeHtml(f.note), q)}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>`;
    }

    commandSections.forEach((sec) => {
      const groupsHtml = sec.visibleGroups
        .map((grp) => `
            <div class="cs-group">
              <h3 class="cs-subtitle">${highlightHtml(escapeHtml(grp.title), q)}</h3>
              ${grp.note ? `<p class="cs-note">${highlightHtml(escapeHtml(grp.note), q)}</p>` : ''}
              ${renderDataTable(grp.columns, grp.codeCols, grp.visibleRows, q)}
            </div>`)
        .join('');

      html += `
        <section id="${sec.id}" class="cs-section">
          <h2 class="chapter-title" style="margin-bottom: 8px;">${escapeHtml(sec.title)}</h2>
          ${sec.intro ? `<p class="cs-note">${highlightHtml(escapeHtml(sec.intro), q)}</p>` : ''}
          ${groupsHtml}
        </section>`;
    });

    if (extraApis.length > 0) {
      html += `
        <section id="cs-extra" class="cs-section">
          <h2 class="chapter-title" style="margin-bottom: 12px;">Tiền xử lý, Tái cấu trúc &amp; Trực quan hóa (Ch.5–7)</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Nhóm</th><th>Cú pháp trọng tâm</th><th>Hành vi cần nhớ</th></tr>
              </thead>
              <tbody>
                ${extraApis
                  .map(
                    (a) => `
                  <tr>
                    <td><strong>${escapeHtml(a.area)}</strong></td>
                    <td><code>${highlightHtml(escapeHtml(a.syntax), q)}</code></td>
                    <td>${highlightHtml(escapeHtml(a.behavior), q)}</td>
                  </tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>`;
    }

    els.root.innerHTML = html;
    bindCheatSheetChips();
  }

  function bindCheatSheetChips() {
    els.root.querySelectorAll('[data-cs-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.csFilter = btn.getAttribute('data-cs-chip');
        if (state.query.trim()) {
          state.query = '';
          els.searchInput.value = '';
          els.searchClearBtn.hidden = true;
        }
        state.activeTocId = '';
        renderCheatsheet();
      });
    });
  }

  const EXAM_ICONS = {
    star: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
    link: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>',
    flame: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
    x: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>',
    eye: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
    eyeOff: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>'
  };

  function getExamScoreStats() {
    let answered = 0;
    let correct = 0;
    EXAM.questions.forEach((item) => {
      const pick = state.quizPicks[item.num];
      if (pick !== undefined) {
        answered += 1;
        if (pick === item.answerIdx) correct += 1;
      }
    });
    return { answered, correct };
  }

  function renderExamCard(item, q) {
    const picked = state.quizPicks[item.num];
    const isAnswered = picked !== undefined;
    const isPeeked = state.quizPeek.has(item.num);
    const revealAnswer = !state.quizMode || isAnswered || isPeeked;

    const badges = [
      item.memo ? `<span class="exam-badge exam-badge--memo">${EXAM_ICONS.star}<span>Ghi nhớ</span></span>` : '',
      item.hot ? `<span class="exam-badge exam-badge--hot">${EXAM_ICONS.flame}<span>Khả năng cao</span></span>` : '',
      item.group !== null
        ? `<button type="button" class="exam-badge exam-badge--group${state.examFilter === `group:${item.group}` ? ' is-active' : ''}" data-pick-group="${item.group}" title="Xem cả cụm Nhóm #${item.group}">${EXAM_ICONS.link}<span>Nhóm #${item.group}</span></button>`
        : ''
    ].filter(Boolean).join('');

    const codeHtml = item.code
      ? `<pre class="mini-code"><code>${highlightHtml(escapeHtml(item.code), q)}</code></pre>`
      : '';

    const optionsHtml = item.options
      .map((opt, idx) => {
        const cls = ['exam-opt'];
        let markIcon = '';
        if (state.quizMode) cls.push('is-clickable');
        if (revealAnswer && idx === item.answerIdx) {
          cls.push('is-correct');
          markIcon = `<span class="exam-opt-mark" aria-label="Đáp án đúng">${EXAM_ICONS.check}</span>`;
        } else if (state.quizMode && isAnswered && idx === picked) {
          cls.push('is-wrong');
          markIcon = `<span class="exam-opt-mark" aria-label="Đã chọn sai">${EXAM_ICONS.x}</span>`;
        }
        const inner = `
          <span class="exam-opt-key">${escapeHtml(opt.label)}</span>
          <span class="exam-opt-text">${renderInlineText(opt.text, q)}</span>
          ${markIcon}
        `;
        const ansAttr = idx === item.answerIdx ? ' data-answer="true"' : '';
        if (state.quizMode) {
          return `<li><button type="button" class="${cls.join(' ')}"${ansAttr} data-quiz-q="${item.num}" data-quiz-opt="${idx}" aria-pressed="${picked === idx}">${inner}</button></li>`;
        }
        return `<li class="${cls.join(' ')}"${ansAttr}>${inner}</li>`;
      })
      .join('');

    const kwHtml = item.keywords
      .map((kw) => {
        const active = state.examKw && state.examKw.toLowerCase() === kw.toLowerCase();
        return `<button type="button" class="exam-kw-tag${active ? ' is-active' : ''}" data-exam-kw="${escapeHtml(kw)}">${highlightHtml(escapeHtml(kw), q)}</button>`;
      })
      .join('');

    const peekBtn = state.quizMode && !revealAnswer
      ? `<button type="button" class="exam-peek-btn" data-peek-q="${item.num}">${EXAM_ICONS.eye}<span>Xem đáp án</span></button>`
      : '';

    return `
      <article class="exam-card" id="q-${item.num}" data-q-num="${item.num}">
        <div class="exam-card-head">
          <div class="exam-card-meta">
            <span class="exam-num-pill">Câu ${item.num}</span>
            ${badges}
          </div>
          <button type="button" class="copy-ai-btn" data-copy-exam="${item.num}" title="Copy câu hỏi để hỏi AI">
            ${EXAM_ICONS.copy}
            <span>Copy AI</span>
          </button>
        </div>
        <p class="exam-stem">${renderInlineText(item.stem, q)}</p>
        ${codeHtml}
        <ul class="exam-options">${optionsHtml}</ul>
        <div class="exam-footer">
          <div class="exam-kw-list">${kwHtml}</div>
          ${peekBtn}
        </div>
      </article>
    `;
  }

  function buildExamToc(items, groupedView) {
    if (items.length === 0) return [];
    if (groupedView) {
      const byGroup = new Map();
      items.forEach((item) => {
        if (!byGroup.has(item.group)) byGroup.set(item.group, []);
        byGroup.get(item.group).push(item);
      });
      return EXAM.groups
        .filter((g) => byGroup.has(g.id))
        .map((g) => ({
          id: `exam-group-${g.id}`,
          label: `Nhóm #${g.id} (${byGroup.get(g.id).length} câu)`
        }));
    }
    const buckets = new Map();
    items.forEach((item) => {
      const bucketIdx = Math.floor((item.num - 1) / 20);
      if (!buckets.has(bucketIdx)) buckets.set(bucketIdx, []);
      buckets.get(bucketIdx).push(item);
    });
    return Array.from(buckets.values()).map((chunk) => {
      const first = chunk[0].num;
      const last = chunk[chunk.length - 1].num;
      const range = first === last ? `Câu ${first}` : `Câu ${first}–${last}`;
      return { id: `q-${first}`, label: `${range} (${chunk.length})` };
    });
  }

  function renderExam() {
    const q = state.query;
    const hasQuery = Boolean(q.trim());
    const activeKwLower = state.examKw.toLowerCase();
    const isSingleGroup = state.examFilter.startsWith('group:');
    const singleGroupId = isSingleGroup ? Number(state.examFilter.split(':')[1]) : null;
    const groupedView = state.examFilter === 'groups' || isSingleGroup;

    const filtered = EXAM.questions.filter((item) => {
      if (state.examFilter === 'memo' && !item.memo) return false;
      if (state.examFilter === 'groups' && item.group === null) return false;
      if (state.examFilter === 'hot' && !item.hot) return false;
      if (isSingleGroup && item.group !== singleGroupId) return false;

      if (activeKwLower && !item.keywords.some((kw) => kw.toLowerCase() === activeKwLower)) {
        return false;
      }

      if (hasQuery) {
        const hay = [
          `Câu ${item.num}`,
          item.stem,
          item.code,
          ...item.options.map((o) => `${o.label} ${o.text}`),
          ...item.keywords
        ]
          .join(' ')
          .replace(/`/g, '');
        if (!matchesQuery(hay, q)) return false;
      }
      return true;
    });

    renderStatusBanner(filtered.length);
    renderToc(buildExamToc(filtered, groupedView));

    const memoCount = EXAM.questions.filter((x) => x.memo).length;
    const hotCount = EXAM.questions.filter((x) => x.hot).length;
    const { answered, correct } = getExamScoreStats();

    const row1Chips = [
      { key: 'all', icon: '', label: `Tất cả (${EXAM.questions.length})` },
      { key: 'memo', icon: EXAM_ICONS.star, label: `Ghi nhớ trọng tâm (${memoCount})` },
      { key: 'groups', icon: EXAM_ICONS.link, label: `Câu tương tự (${EXAM.groups.length} nhóm)` },
      { key: 'hot', icon: EXAM_ICONS.flame, label: `KHẢ NĂNG CAO (${hotCount})` }
    ];
    if (isSingleGroup) {
      row1Chips.push({
        key: state.examFilter,
        icon: EXAM_ICONS.link,
        label: `Nhóm #${singleGroupId} ×`
      });
    }

    const toolbarHtml = `
      <div class="exam-toolbar">
        <button type="button" class="exam-quiz-btn${state.quizMode ? ' is-active' : ''}" id="quizModeBtn" aria-pressed="${state.quizMode}">
          ${state.quizMode ? EXAM_ICONS.eyeOff : EXAM_ICONS.eye}
          <span>${state.quizMode ? 'Đang Tự dò (Ẩn đáp án)' : 'Tự dò (Ẩn đáp án)'}</span>
        </button>
        ${state.quizMode ? `
          <div class="exam-quiz-stats">
            <span class="exam-score" id="examScore">Đúng <strong>${correct}</strong> / ${answered}</span>
            <button type="button" class="copy-ai-btn" id="quizResetBtn">Làm lại</button>
          </div>
        ` : ''}
      </div>
    `;

    const row1Html = `
      <div class="cs-chip-bar exam-filter-row" role="group" aria-label="Bộ lọc chính Ôn thi vẹt">
        ${row1Chips
          .map((c) => {
            const active = state.examFilter === c.key;
            return `<button type="button" class="cs-chip${active ? ' is-active' : ''}" data-exam-filter="${c.key}" aria-pressed="${active}">${c.icon}${escapeHtml(c.label)}</button>`;
          })
          .join('')}
      </div>
    `;

    const row2Html = `
      <div class="cs-chip-bar kw-chip-bar" role="group" aria-label="Lọc theo keyword lặp lại">
        ${EXAM.keywords
          .map((kw) => {
            const active = activeKwLower === kw.label.toLowerCase();
            return `<button type="button" class="cs-chip cs-chip--kw${active ? ' is-active' : ''}" data-exam-kw="${escapeHtml(kw.label)}" aria-pressed="${active}">${escapeHtml(kw.label)} (${kw.count})</button>`;
          })
          .join('')}
      </div>
    `;

    const intro = `
      <p class="section-intro">Ngân hàng <strong>${EXAM.questions.length} câu</strong> nguyên văn từ <code>FORMAT_DE.md</code>. Mặc định hiện sẵn đáp án để đọc lướt nhanh; bật <strong>Tự dò</strong> để ẩn đáp án và bấm chọn A/B/C/D trực tiếp.</p>
      ${toolbarHtml}
      <div class="exam-filter-stack">
        ${row1Html}
        ${row2Html}
      </div>
    `;

    let bodyHtml = '';
    if (filtered.length === 0) {
      const hasFilters = state.examFilter !== 'all' || Boolean(state.examKw) || hasQuery;
      bodyHtml = `
        <div class="empty-state">
          <p style="margin: 0 0 12px;">Không có câu hỏi nào khớp với bộ lọc hiện tại.</p>
          ${hasFilters ? '<button type="button" class="copy-ai-btn" id="examClearFiltersBtn">Xóa tất cả bộ lọc</button>' : ''}
        </div>
      `;
    } else if (groupedView) {
      const byGroup = new Map();
      filtered.forEach((item) => {
        if (!byGroup.has(item.group)) byGroup.set(item.group, []);
        byGroup.get(item.group).push(item);
      });
      bodyHtml = EXAM.groups
        .filter((g) => byGroup.has(g.id))
        .map((g) => {
          const items = byGroup.get(g.id);
          return `
            <section class="exam-group-box" id="exam-group-${g.id}">
              <div class="exam-group-head">
                <h2 class="exam-group-title">${EXAM_ICONS.link}<span>Nhóm #${g.id} — ${renderInlineText(g.title, q)}</span></h2>
                <span class="source-tag">${items.length} câu</span>
              </div>
              <div class="exam-group-cards">
                ${items.map((item) => renderExamCard(item, q)).join('')}
              </div>
            </section>
          `;
        })
        .join('');
    } else {
      bodyHtml = filtered.map((item) => renderExamCard(item, q)).join('');
    }

    els.root.innerHTML = intro + bodyHtml;
    bindExamEvents(q);
  }

  function refreshExamCardInPlace(num, q) {
    const item = EXAM.questions.find((x) => x.num === num);
    const oldEl = document.getElementById(`q-${num}`);
    if (!item || !oldEl) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = renderExamCard(item, q).trim();
    const newEl = tmp.firstElementChild;
    oldEl.replaceWith(newEl);
    bindExamCardEvents(newEl, q);
    const scoreEl = document.getElementById('examScore');
    if (scoreEl) {
      const { answered, correct } = getExamScoreStats();
      scoreEl.innerHTML = `Đúng <strong>${correct}</strong> / ${answered}`;
    }
  }

  function bindExamCardEvents(scopeEl, q) {
    scopeEl.querySelectorAll('[data-pick-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextKey = `group:${btn.getAttribute('data-pick-group')}`;
        state.examFilter = state.examFilter === nextKey ? 'all' : nextKey;
        state.activeTocId = '';
        renderExam();
      });
    });

    scopeEl.querySelectorAll('[data-exam-kw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const kw = btn.getAttribute('data-exam-kw');
        state.examKw = state.examKw.toLowerCase() === kw.toLowerCase() ? '' : kw;
        state.activeTocId = '';
        renderExam();
      });
    });

    scopeEl.querySelectorAll('[data-quiz-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const num = Number(btn.getAttribute('data-quiz-q'));
        const optIdx = Number(btn.getAttribute('data-quiz-opt'));
        state.quizPicks[num] = optIdx;
        refreshExamCardInPlace(num, q);
      });
    });

    scopeEl.querySelectorAll('[data-peek-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const num = Number(btn.getAttribute('data-peek-q'));
        state.quizPeek.add(num);
        refreshExamCardInPlace(num, q);
      });
    });

    scopeEl.querySelectorAll('[data-copy-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const num = Number(btn.getAttribute('data-copy-exam'));
        const item = EXAM.questions.find((x) => x.num === num);
        if (!item) return;
        const opts = item.options.map((o) => `${o.label}. ${o.text.replace(/`/g, '')}`).join('\n');
        const ans = item.options[item.answerIdx];
        const codePart = item.code ? `\n${item.code}` : '';
        const body = `${item.stem.replace(/`/g, '')}${codePart}\n${opts}\nĐáp án đúng: ${ans.label}. ${ans.text.replace(/`/g, '')}`;
        copyForAI(`Câu ${item.num}`, 'Ôn thi vẹt — FORMAT_DE.md', body);
      });
    });
  }

  function bindExamEvents(q) {
    const quizModeBtn = document.getElementById('quizModeBtn');
    if (quizModeBtn) {
      quizModeBtn.addEventListener('click', () => {
        state.quizMode = !state.quizMode;
        renderExam();
      });
    }

    const quizResetBtn = document.getElementById('quizResetBtn');
    if (quizResetBtn) {
      quizResetBtn.addEventListener('click', () => {
        state.quizPicks = {};
        state.quizPeek.clear();
        showToast('Đã đặt lại bài tự dò');
        renderExam();
      });
    }

    const clearFiltersBtn = document.getElementById('examClearFiltersBtn');
    if (clearFiltersBtn) {
      clearFiltersBtn.addEventListener('click', () => {
        state.examFilter = 'all';
        state.examKw = '';
        state.query = '';
        els.searchInput.value = '';
        els.searchClearBtn.hidden = true;
        state.activeTocId = '';
        renderExam();
      });
    }

    els.root.querySelectorAll('[data-exam-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-exam-filter');
        if (key.startsWith('group:')) {
          state.examFilter = 'all';
        } else {
          state.examFilter = state.examFilter === key && key !== 'all' ? 'all' : key;
        }
        state.activeTocId = '';
        renderExam();
      });
    });

    bindExamCardEvents(els.root, q);
  }

  function renderToc(items) {
    if (items.length === 0) {
      els.tocNav.innerHTML = '';
      return;
    }
    els.tocNav.innerHTML = items
      .map((item) => {
        const doneCls = item.done ? ' is-done' : '';
        const activeCls = state.activeTocId === item.id ? ' is-active' : '';
        const dot = state.tab === 'chapters' ? '<span class="toc-done-dot" aria-hidden="true"></span>' : '';
        const subHtml = item.children && item.children.length > 0
          ? `<div class="toc-sublist">${item.children
              .map((sub) => {
                const subActive = state.activeTocId === sub.id ? ' is-active' : '';
                return `<a href="#${sub.id}" class="toc-sublink${subActive}" data-toc-id="${sub.id}">${escapeHtml(sub.label)}</a>`;
              })
              .join('')}</div>`
          : '';
        return `<a href="#${item.id}" class="toc-link${doneCls}${activeCls}" data-toc-id="${item.id}">${dot}<span>${escapeHtml(item.label)}</span></a>${subHtml}`;
      })
      .join('');

    els.tocNav.querySelectorAll('.toc-link, .toc-sublink').forEach((link) => {
      link.addEventListener('click', () => {
        state.activeTocId = link.getAttribute('data-toc-id');
        els.tocNav.querySelectorAll('.toc-link, .toc-sublink').forEach((l) => l.classList.remove('is-active'));
        link.classList.add('is-active');
        closeDrawer();
      });
    });
  }

  function render() {
    updateProgress();
    if (state.tab === 'chapters') renderChapters();
    else if (state.tab === 'cheatsheet') renderCheatsheet();
    else renderExam();
  }

  function bindEvents() {
    els.tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.tab = btn.getAttribute('data-tab');
        els.tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        state.activeTocId = '';
        render();
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    });

    els.searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      els.searchClearBtn.hidden = !state.query;
      render();
    });

    els.searchClearBtn.addEventListener('click', () => {
      state.query = '';
      els.searchInput.value = '';
      els.searchClearBtn.hidden = true;
      els.searchInput.focus();
      render();
    });

    els.themeToggleBtn.addEventListener('click', toggleTheme);
    els.printBtn.addEventListener('click', () => window.print());
    els.menuToggleBtn.addEventListener('click', openDrawer);
    els.menuCloseBtn.addEventListener('click', closeDrawer);
    els.backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== els.searchInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setTimeout(() => els.searchInput.focus(), 0);
      } else if (e.key === 'Escape') {
        closeDrawer();
      }
    });

    window.addEventListener('scroll', () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((window.scrollY / docHeight) * 100)) : 0;
      els.readProgressBar.style.width = `${pct}%`;
    }, { passive: true });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  initTheme();
  bindEvents();
  render();
  registerServiceWorker();
})();
