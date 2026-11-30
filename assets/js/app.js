/* hentalk // Core Blog Reader, Markdown Engine & Resource Hub */
(function () {
  const state = {
    view: 'blog',
    posts: [],
    resources: [],
    blogCat: 'all',
    resCat: 'all',
    query: '',
    currentSlug: null
  };

  const CAT_META = {
    'AI工具': { stripe: 'stripe-ai', tag: 'tag-ai' },
    '控制工程': { stripe: 'stripe-control', tag: 'tag-control' },
    '技术博客': { stripe: 'stripe-tech', tag: 'tag-tech' },
    '授课心得': { stripe: 'stripe-teach', tag: 'tag-teach' },
    '授课资源': { stripe: 'stripe-teach', tag: 'tag-teach' },
    '开发效率': { stripe: 'stripe-tech', tag: 'tag-dev' }
  };

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(el._timer);
    el._timer = window.setTimeout(function () {
      el.classList.remove('show');
    }, 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolveAsset(path) {
    if (!path) return '';
    if (window.__HENTALK_ASSETS__ && window.__HENTALK_ASSETS__[path]) {
      return window.__HENTALK_ASSETS__[path];
    }
    return path;
  }

  function stripFrontmatter(md) {
    return md.replace(/^---[\s\S]*?---\s*/, '');
  }

  function formatInline(text) {
    let out = escapeHtml(text);
    out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, function (_, alt, src) {
      const resolved = resolveAsset(src.trim());
      return '<img src="' + resolved + '" alt="' + alt + '" loading="lazy" />';
    });
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    out = out.replace(/\$([^$\n]+)\$/g, '<code>$1</code>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    return out;
  }

  function renderMarkdown(rawMd) {
    const md = stripFrontmatter(rawMd).replace(/\r\n/g, '\n');
    const lines = md.split('\n');
    const html = [];
    const toc = [];
    let i = 0;
    let codeIndex = 0;

    while (i < lines.length) {
      const line = lines[i];

      const fenceMatch = line.match(/^```(\w*)/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || 'text';
        const buf = [];
        i++;
        while (i < lines.length && !lines[i].startsWith('```')) {
          buf.push(lines[i]);
          i++;
        }
        i++;
        codeIndex++;
        const rawCode = buf.join('\n');
        html.push(
          '<div class="code-wrap">' +
            '<div class="code-head"><span>' + escapeHtml(lang.toUpperCase()) + '</span>' +
            '<button class="copy-code-btn" data-code-idx="' + codeIndex + '">复制代码</button></div>' +
            '<pre><code id="code-block-' + codeIndex + '" class="language-' + escapeHtml(lang) + '">' + escapeHtml(rawCode) + '</code></pre>' +
          '</div>'
        );
        continue;
      }

      if (line.trim().startsWith('$$') && line.trim().endsWith('$$') && line.trim().length > 4) {
        const expr = line.trim().slice(2, -2).trim();
        html.push('<div class="math-block">' + escapeHtml(expr) + '</div>');
        i++;
        continue;
      }

      const hMatch = line.match(/^(#{2,3})\s+(.*)$/);
      if (hMatch) {
        const level = hMatch[1].length;
        const text = hMatch[2].trim();
        const id = 'sec-' + toc.length;
        toc.push({ id: id, level: level, text: text });
        html.push('<h' + level + ' id="' + id + '">' + formatInline(text) + '</h' + level + '>');
        i++;
        continue;
      }

      if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
        const headers = line.split('|').map(function (c) { return c.trim(); }).filter(Boolean);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
          rows.push(lines[i].split('|').map(function (c) { return c.trim(); }).filter(Boolean));
          i++;
        }
        let tbl = '<table><thead><tr>' + headers.map(function (h) { return '<th>' + formatInline(h) + '</th>'; }).join('') + '</tr></thead><tbody>';
        rows.forEach(function (r) {
          tbl += '<tr>' + r.map(function (c) { return '<td>' + formatInline(c) + '</td>'; }).join('') + '</tr>';
        });
        tbl += '</tbody></table>';
        html.push(tbl);
        continue;
      }

      if (line.trim().startsWith('>')) {
        const qBuf = [];
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          qBuf.push(lines[i].replace(/^\s*>\s?/, ''));
          i++;
        }
        html.push('<blockquote><p>' + formatInline(qBuf.join(' ')) + '</p></blockquote>');
        continue;
      }

      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push('<li>' + formatInline(lines[i].replace(/^\s*[-*]\s+/, '')) + '</li>');
          i++;
        }
        html.push('<ul>' + items.join('') + '</ul>');
        continue;
      }

      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push('<li>' + formatInline(lines[i].replace(/^\s*\d+\.\s+/, '')) + '</li>');
          i++;
        }
        html.push('<ol>' + items.join('') + '</ol>');
        continue;
      }

      if (!line.trim()) {
        i++;
        continue;
      }

      const pBuf = [];
      while (i < lines.length && lines[i].trim() !== '' && !/^(#{2,3}\s|```|>|\s*[-*]\s|\s*\d+\.\s|\$\$)/.test(lines[i])) {
        pBuf.push(lines[i]);
        i++;
      }
      html.push('<p>' + formatInline(pBuf.join(' ')) + '</p>');
    }

    return { html: html.join('\n'), toc: toc };
  }

  function setView(viewName) {
    state.view = viewName;
    document.querySelectorAll('.view-section').forEach(function (sec) {
      sec.classList.toggle('active', sec.id === 'view-' + viewName);
    });
    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      const target = btn.getAttribute('data-view');
      btn.classList.toggle('active', target === viewName || (viewName === 'post' && target === 'blog'));
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderPosts() {
    const grid = document.getElementById('posts-grid');
    if (!grid) return;
    const q = state.query.trim().toLowerCase();
    const filtered = state.posts.filter(function (p) {
      const catOk = state.blogCat === 'all' || p.category === state.blogCat;
      const qOk = !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.tags || []).some(function (t) { return t.toLowerCase().includes(q); });
      return catOk && qOk;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="empty-box">没有找到匹配的文章，试试切换分类或清空搜索词。</div>';
      return;
    }

    grid.innerHTML = filtered.map(function (p) {
      const meta = CAT_META[p.category] || { stripe: 'stripe-tech', tag: 'tag-tech' };
      const coverHtml = p.cover
        ? '<img class="post-cover" src="' + resolveAsset(p.cover) + '" alt="' + escapeHtml(p.title) + '" loading="lazy" />'
        : '';
      const pinHtml = p.pinned ? '<span class="pin-tag">PIN</span>' : '';
      const tagsHtml = (p.tags || []).map(function (t) {
        return '<span class="mini-tag">#' + escapeHtml(t) + '</span>';
      }).join('');

      return (
        '<button class="post-card" data-slug="' + escapeHtml(p.slug) + '">' +
          '<div class="post-card-stripe ' + meta.stripe + '"></div>' +
          coverHtml +
          '<div class="post-body">' +
            '<div class="post-meta-row">' +
              '<div><span class="cat-tag ' + meta.tag + '">' + escapeHtml(p.category) + '</span>' + pinHtml + '</div>' +
              '<span class="post-date">' + escapeHtml(p.date) + ' · ' + escapeHtml(p.readTime || '3 min') + '</span>' +
            '</div>' +
            '<h3 class="post-title">' + escapeHtml(p.title) + '</h3>' +
            '<p class="post-summary">' + escapeHtml(p.summary) + '</p>' +
            '<div class="post-tags">' + tagsHtml + '</div>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  function renderResources() {
    const grid = document.getElementById('resources-grid');
    if (!grid) return;
    const q = state.query.trim().toLowerCase();
    const filtered = state.resources.filter(function (r) {
      const catOk = state.resCat === 'all' || r.category === state.resCat;
      const qOk = !q ||
        r.name.toLowerCase().includes(q) ||
        r.desc.toLowerCase().includes(q) ||
        (r.tags || []).some(function (t) { return t.toLowerCase().includes(q); });
      return catOk && qOk;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="empty-box">没有找到匹配的资源，试试切换分类。</div>';
      return;
    }

    grid.innerHTML = filtered.map(function (r) {
      const meta = CAT_META[r.category] || { tag: 'tag-tech' };
      const tagsHtml = (r.tags || []).map(function (t) {
        return '<span class="mini-tag">' + escapeHtml(t) + '</span>';
      }).join('');
      return (
        '<a class="res-card" href="' + escapeHtml(r.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<div class="res-head">' +
            '<span class="res-name">' + escapeHtml(r.name) + '</span>' +
            '<span class="cat-tag ' + meta.tag + '">' + escapeHtml(r.category) + '</span>' +
          '</div>' +
          '<p class="res-desc">' + escapeHtml(r.desc) + '</p>' +
          '<div class="post-tags">' + tagsHtml + '</div>' +
          '<div class="res-link">OPEN RESOURCE ↗</div>' +
        '</a>'
      );
    }).join('');
  }

  async function openPost(slug, pushHash) {
    const post = state.posts.find(function (p) { return p.slug === slug; });
    if (!post) return;
    state.currentSlug = slug;
    if (pushHash) {
      try { window.location.hash = '#/post/' + slug; } catch (e) {}
    }

    const meta = CAT_META[post.category] || { tag: 'tag-tech' };
    const metaEl = document.getElementById('article-meta');
    const contentEl = document.getElementById('article-content');
    const tocEl = document.getElementById('toc-list');

    metaEl.innerHTML =
      '<div class="post-meta-row">' +
        '<span class="cat-tag ' + meta.tag + '">' + escapeHtml(post.category) + '</span>' +
        '<span class="post-date">' + escapeHtml(post.date) + ' · ' + escapeHtml(post.readTime || '3 min') + '</span>' +
      '</div>' +
      '<h1>' + escapeHtml(post.title) + '</h1>' +
      '<div class="post-tags">' + (post.tags || []).map(function (t) {
        return '<span class="mini-tag">#' + escapeHtml(t) + '</span>';
      }).join('') + '</div>';

    let mdText = '';
    if (window.__HENTALK_POSTS_MD__ && window.__HENTALK_POSTS_MD__[post.file]) {
      mdText = window.__HENTALK_POSTS_MD__[post.file];
    } else if (typeof window.fetch === 'function') {
      try {
        const resp = await fetch(post.file);
        mdText = resp.ok ? await resp.text() : '> 文章文件读取失败，请确认 `' + post.file + '` 已上传。';
      } catch (err) {
        mdText = '> 无法读取 `' + post.file + '`。';
      }
    }

    const rendered = renderMarkdown(mdText);
    contentEl.innerHTML = rendered.html;
    tocEl.innerHTML = rendered.toc.length
      ? rendered.toc.map(function (item) {
          return '<li><button class="' + (item.level === 3 ? 'toc-h3' : '') + '" data-scroll-id="' + item.id + '">' + escapeHtml(item.text) + '</button></li>';
        }).join('')
      : '<li class="post-date">本文无子章节</li>';

    setView('post');
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('已复制到剪贴板');
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast('已复制到剪贴板'); } catch (e) {}
    document.body.removeChild(ta);
  }

  function openLightbox(src, alt) {
    const lb = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!lb || !img) return;
    img.src = src;
    img.alt = alt || '';
    cap.textContent = alt || '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    const lb = document.getElementById('lightbox');
    if (!lb) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
  }

  function bindEvents() {
    document.getElementById('brand-home').addEventListener('click', function (e) {
      e.preventDefault();
      state.currentSlug = null;
      try { window.location.hash = '#/'; } catch (err) {}
      setView('blog');
    });

    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const view = btn.getAttribute('data-view');
        if (view === 'resources') {
          try { window.location.hash = '#/resources'; } catch (err) {}
          setView('resources');
        } else {
          try { window.location.hash = '#/'; } catch (err) {}
          setView('blog');
        }
      });
    });

    document.getElementById('fx-toggle').addEventListener('click', function () {
      if (window.HentalkFX) window.HentalkFX.toggle();
    });

    document.getElementById('global-search').addEventListener('input', function (e) {
      state.query = e.target.value;
      renderPosts();
      renderResources();
    });

    document.getElementById('blog-filters').addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      state.blogCat = btn.getAttribute('data-cat');
      document.querySelectorAll('#blog-filters .filter-pill').forEach(function (p) {
        p.classList.toggle('active', p === btn);
      });
      renderPosts();
    });

    document.getElementById('resource-filters').addEventListener('click', function (e) {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      state.resCat = btn.getAttribute('data-rcat');
      document.querySelectorAll('#resource-filters .filter-pill').forEach(function (p) {
        p.classList.toggle('active', p === btn);
      });
      renderResources();
    });

    document.getElementById('posts-grid').addEventListener('click', function (e) {
      const card = e.target.closest('.post-card');
      if (!card) return;
      openPost(card.getAttribute('data-slug'), true);
    });

    document.getElementById('back-to-blog').addEventListener('click', function () {
      state.currentSlug = null;
      try { window.location.hash = '#/'; } catch (err) {}
      setView('blog');
    });

    document.getElementById('copy-post-link').addEventListener('click', function () {
      copyText(window.location.href);
    });

    document.getElementById('toc-list').addEventListener('click', function (e) {
      const btn = e.target.closest('button[data-scroll-id]');
      if (!btn) return;
      const target = document.getElementById(btn.getAttribute('data-scroll-id'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('article-content').addEventListener('click', function (e) {
      const copyBtn = e.target.closest('.copy-code-btn');
      if (copyBtn) {
        const idx = copyBtn.getAttribute('data-code-idx');
        const codeEl = document.getElementById('code-block-' + idx);
        if (codeEl) copyText(codeEl.textContent);
        return;
      }
      if (e.target.tagName === 'IMG') {
        openLightbox(e.target.src, e.target.alt);
      }
    });

    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox').addEventListener('click', function (e) {
      if (e.target.id === 'lightbox') closeLightbox();
    });

    window.addEventListener('hashchange', handleHash);
  }

  function handleHash() {
    const hash = window.location.hash || '#/';
    if (hash.startsWith('#/post/')) {
      openPost(hash.replace('#/post/', ''), false);
    } else if (hash === '#/resources') {
      setView('resources');
    } else {
      setView('blog');
    }
  }

  async function init() {
    bindEvents();
    if (window.__HENTALK_DATA__) {
      state.posts = window.__HENTALK_DATA__.posts || [];
      state.resources = window.__HENTALK_DATA__.resources || [];
    } else {
      try {
        const [pRes, rRes] = await Promise.all([
          fetch('content/posts.json'),
          fetch('content/resources.json')
        ]);
        if (pRes.ok) state.posts = await pRes.json();
        if (rRes.ok) state.resources = await rRes.json();
      } catch (e) {
        showToast('数据加载失败，请通过 HTTP 或 GitHub Pages 访问');
      }
    }

    document.getElementById('stat-posts').textContent = String(state.posts.length);
    document.getElementById('stat-resources').textContent = String(state.resources.length);
    renderPosts();
    renderResources();
    handleHash();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
