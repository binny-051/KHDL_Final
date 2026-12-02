(function () {
  const DATA = window.STUDY_DATA;
  const STORAGE_DONE = 'khdl_done_chapters_v1';
  const STORAGE_THEME = 'khdl_theme_v1';

  const validChapterIds = new Set(DATA.chapters.map((c) => c.id));
  const savedDone = JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]').filter((id) => validChapterIds.has(id));

  const state = {
    tab: 'chapters',
    query: '',
    csFilter: 'all',
    done: new Set(savedDone),
    revealed: new Set(),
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

  function renderChapters() {
    const q = state.query;
    const filtered = DATA.chapters
      .map((ch) => {
        const bullets = ch.bullets.filter((b) => {
          if (!q.trim()) return true;
          return matchesQuery(ch.title + ' ' + b.text + ' ' + (ch.textbookNote || ''), q);
        });
        return { ...ch, visibleBullets: bullets };
      })
      .filter((ch) => ch.visibleBullets.length > 0);

    renderStatusBanner(filtered.length);
    renderToc(
      filtered.map((ch) => ({
        id: ch.id,
        label: `${ch.num}. ${ch.title.replace(/^Chương \d+:\s*/, '')}`,
        done: state.done.has(ch.id)
      }))
    );

    if (filtered.length === 0) {
      els.root.innerHTML = `<div class="empty-state">Không tìm thấy nội dung phù hợp trong 7 chương.</div>`;
      return;
    }

    const masthead = !q.trim()
      ? `<header class="masthead">
          <h1>Khoa học dữ liệu trong Kinh tế &amp; Lập trình Python</h1>
          <div class="masthead-meta">
            <span>${DATA.chapters.length} chương trọng tâm</span>
            <span>·</span>
            <span>${DATA.cheatsheet.formulas.length} công thức chuẩn hóa</span>
            <span>·</span>
            <span>${DATA.traps.length} thẻ bẫy &amp; đoán code</span>
          </div>
        </header>`
      : '';
    const intro = `<p class="section-intro">Tóm tắt cốt lõi theo 7 chuyên đề ôn thi cuối kỳ. Nhấn <strong>Đã ôn</strong> để lưu tiến độ hoặc <strong>Copy AI</strong> để hỏi thêm cùng <code>AGENT.md</code>.</p>`;
    const html = filtered
      .map((ch) => {
        const isDone = state.done.has(ch.id);
        const bulletsHtml = ch.visibleBullets
          .map((b) => {
            const badge = b.cram ? `<span class="cram-badge">Trọng tâm</span>` : '';
            return `<li class="bullet-item">${badge}${highlightHtml(b.text, q)}</li>`;
          })
          .join('');
        const noteHtml = ch.textbookNote
          ? `<div class="textbook-note"><strong>Bổ sung Giáo trình:</strong> ${highlightHtml(ch.textbookNote, q)}</div>`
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
            <ul class="bullet-list">${bulletsHtml}</ul>
            ${noteHtml}
          </article>
        `;
      })
      .join('');

    els.root.innerHTML = masthead + intro + html;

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
        const body = ch.bullets.map((b) => '- ' + stripTags(b.text)).join('\n');
        copyForAI(ch.title, ch.source, body);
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
        .map((grp) => {
          const codeSet = new Set(grp.codeCols || []);
          return `
            <div class="cs-group">
              <h3 class="cs-subtitle">${highlightHtml(escapeHtml(grp.title), q)}</h3>
              ${grp.note ? `<p class="cs-note">${highlightHtml(escapeHtml(grp.note), q)}</p>` : ''}
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>${grp.columns.map((col) => `<th>${escapeHtml(col)}</th>`).join('')}</tr>
                  </thead>
                  <tbody>
                    ${grp.visibleRows
                      .map(
                        (row) => `
                      <tr>
                        ${row
                          .map((cell, idx) => `<td>${renderCheatsheetCell(cell, codeSet.has(idx), q)}</td>`)
                          .join('')}
                      </tr>`
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>
            </div>`;
        })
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

  function renderTraps() {
    const q = state.query;
    const items = DATA.traps.filter((t) => {
      if (!q.trim()) return true;
      return matchesQuery([t.title, t.prompt, t.code || '', t.answer, t.source].join(' '), q);
    });

    renderStatusBanner(items.length);
    renderToc(
      items.map((t) => ({
        id: t.id,
        label: stripTags(t.title)
      }))
    );

    if (items.length === 0) {
      els.root.innerHTML = `<div class="empty-state">Không tìm thấy thẻ bẫy hoặc câu đoán code nào phù hợp.</div>`;
      return;
    }

    const intro = `<p class="section-intro">Chạm trực tiếp vào từng thẻ để tự kiểm tra (Active Recall) trước khi xem đáp án. Mọi đoạn code trích nguyên văn từ tài liệu trong <code>reference/</code>.</p>`;
    const html = items
      .map((t) => {
        const revealed = state.revealed.has(t.id);
        const codeHtml = t.code ? `<pre><code>${highlightHtml(escapeHtml(t.code), q)}</code></pre>` : '';
        return `
          <article class="trap-card" id="${t.id}" role="button" tabindex="0" aria-expanded="${revealed}" data-revealed="${revealed}" data-trap-id="${t.id}">
            <div class="trap-top">
              <h2 class="trap-title">${t.cram ? '<span class="cram-badge">Trọng tâm</span>' : ''}${highlightHtml(t.title, q)}</h2>
              <span class="trap-kind">${escapeHtml(t.kind)}</span>
            </div>
            <p class="trap-prompt">${highlightHtml(t.prompt, q)}</p>
            ${codeHtml}
            <div class="trap-answer">${highlightHtml(t.answer, q)}</div>
            <div class="trap-actions">
              <span class="trap-hint">Chạm vào thẻ để xem đáp án</span>
              <span class="source-tag">${escapeHtml(t.source)}</span>
              <button type="button" class="copy-ai-btn" data-copy-trap="${t.id}" title="Copy thẻ để hỏi AI">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                <span>Copy AI</span>
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    els.root.innerHTML = intro + html;

    els.root.querySelectorAll('.trap-card').forEach((card) => {
      const toggle = () => {
        const id = card.getAttribute('data-trap-id');
        const next = !state.revealed.has(id);
        if (next) state.revealed.add(id);
        else state.revealed.delete(id);
        card.setAttribute('data-revealed', String(next));
        card.setAttribute('aria-expanded', String(next));
      };
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-copy-trap]')) return;
        toggle();
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });

    els.root.querySelectorAll('[data-copy-trap]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.getAttribute('data-copy-trap');
        const t = DATA.traps.find((x) => x.id === id);
        if (!t) return;
        const body = `${t.prompt}${t.code ? '\nCode:\n' + t.code : ''}\nĐáp án: ${stripTags(t.answer)}`;
        copyForAI(t.title, t.source, body);
      });
    });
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
        return `<a href="#${item.id}" class="toc-link${doneCls}${activeCls}" data-toc-id="${item.id}">${dot}<span>${escapeHtml(item.label)}</span></a>`;
      })
      .join('');

    els.tocNav.querySelectorAll('.toc-link').forEach((link) => {
      link.addEventListener('click', () => {
        state.activeTocId = link.getAttribute('data-toc-id');
        els.tocNav.querySelectorAll('.toc-link').forEach((l) => l.classList.remove('is-active'));
        link.classList.add('is-active');
        closeDrawer();
      });
    });
  }

  function render() {
    updateProgress();
    if (state.tab === 'chapters') renderChapters();
    else if (state.tab === 'cheatsheet') renderCheatsheet();
    else renderTraps();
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
      if (e.key === '/' && document.activeElement !== els.searchInput && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        els.searchInput.focus();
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
