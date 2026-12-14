// Auto-configure sidebar language, page links, and dynamic Markdown H2 TOC
(function () {
  function initAcademicLayout() {
    const path = window.location.pathname;
    const file = path.split('/').pop() || 'index.html';
    const isZh = file.includes('-zh') || document.documentElement.lang.startsWith('zh');

    // 1. Localize profile text & page tabs
    const nameEl = document.getElementById('sb-name');
    const affilEl = document.getElementById('sb-affil');
    const homeLink = document.getElementById('sb-home-link');
    const zhihuEl = document.getElementById('sb-zhihu');
    const pagesEl = document.getElementById('sb-pages');
    const langEl = document.getElementById('sb-lang');

    if (nameEl) nameEl.textContent = isZh ? '陈宇城' : 'Yucheng Chen';
    if (affilEl) {
      affilEl.innerHTML = isZh
        ? '上海交通大学<br>控制科学与工程 · 硕士在读'
        : 'Shanghai Jiao Tong Univ.<br>M.S. in Control Science &amp; Eng.';
    }
    if (homeLink) homeLink.setAttribute('href', isZh ? './resume-zh.html' : './resume.html');
    if (zhihuEl) zhihuEl.textContent = isZh ? '知乎' : 'Zhihu';

    const isProject = file.startsWith('project');
    if (pagesEl) {
      const resumeHref = isZh ? './resume-zh.html' : './resume.html';
      const projHref = isZh ? './project-zh.html' : './project.html';
      pagesEl.innerHTML =
        `<a href="${resumeHref}" class="${!isProject ? 'active' : ''}">${isZh ? '简历 / 主页' : 'CV / Home'}</a>` +
        `<a href="${projHref}" class="${isProject ? 'active' : ''}">${isZh ? '项目演示' : 'Projects'}</a>`;
    }

    // Counterpart URL for EN <-> 中文 switch
    if (langEl) {
      let targetFile = 'resume-zh.html';
      if (isZh) {
        targetFile = file.replace('-zh.html', '.html');
        if (targetFile === file) targetFile = 'resume.html';
        langEl.innerHTML = `<strong>中文</strong> &nbsp;/&nbsp; <a href="./${targetFile}">English</a>`;
      } else {
        targetFile = file.endsWith('.html') ? file.replace('.html', '-zh.html') : 'resume-zh.html';
        langEl.innerHTML = `<a href="./${targetFile}">中文</a> &nbsp;/&nbsp; <strong>English</strong>`;
      }
    }

    // 2. Auto-build anchor navigation from Markdown # / ## headings
    const tocEl = document.getElementById('sb-toc');
    const headings = Array.from(
      document.querySelectorAll('#quarto-content h1, #quarto-content h2')
    ).filter((h) => !h.closest('#title-block-header'));
    if (!tocEl || !headings.length) return;

    const links = headings.map((h2, idx) => {
      const sec = h2.closest('section');
      const id = (sec && sec.id) || h2.id || `sec-${idx}`;
      if (!h2.id && !sec) h2.id = id;
      const a = document.createElement('a');
      a.href = `#${id}`;
      a.textContent = h2.textContent.trim();
      if (idx === 0) a.classList.add('active');
      tocEl.appendChild(a);
      return { a, target: sec || h2 };
    });

    // 3. Scroll-spy active highlight
    function onScroll() {
      const y = window.scrollY + 130;
      let activeIdx = 0;
      links.forEach((item, idx) => {
        if (item.target.offsetTop <= y) activeIdx = idx;
      });
      links.forEach((item, idx) => {
        item.a.classList.toggle('active', idx === activeIdx);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 4. Ensure muted inline autoplay across Chrome/Edge/Safari
    document.querySelectorAll('video[autoplay]').forEach((v) => {
      v.muted = true;
      v.playsInline = true;
      v.play().catch(() => {});
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAcademicLayout);
  } else {
    initAcademicLayout();
  }
})();
