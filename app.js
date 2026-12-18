(() => {
  const state = {
    data: null,
    activeSeriesId: null
  };

  const els = {
    seriesGrid: document.getElementById('series-grid'),
    quickEpisodesGrid: document.getElementById('quick-episodes-grid'),
    upcomingGrid: document.getElementById('upcoming-grid'),
    drawer: document.getElementById('series-drawer'),
    drawerCloseBtn: document.getElementById('drawer-close-btn'),
    drawerCategory: document.getElementById('drawer-series-category'),
    drawerBadge: document.getElementById('drawer-series-badge'),
    drawerCover: document.getElementById('drawer-cover-img'),
    drawerTitle: document.getElementById('drawer-series-title'),
    drawerSubtitle: document.getElementById('drawer-series-subtitle'),
    drawerTagline: document.getElementById('drawer-series-tagline'),
    drawerEpisodesList: document.getElementById('drawer-episodes-list'),
    heroOpenSeriesBtn: document.getElementById('hero-open-series-btn'),
    heroPortraitTrigger: document.getElementById('hero-portrait-trigger'),
    heroPortraitMeta: document.getElementById('hero-portrait-meta')
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderSeriesCards(seriesList) {
    els.seriesGrid.innerHTML = seriesList
      .map((s) => {
        return `
          <button type="button" class="series-card" data-series-id="${escapeHtml(s.id)}">
            <div class="series-cover-wrap">
              <img
                src="${escapeHtml(s.coverImage)}"
                alt="${escapeHtml(s.coverAlt || s.title)}"
                class="series-cover-img"
              />
              <span class="series-cover-badge">${escapeHtml(s.badge)}</span>
            </div>
            <div class="series-body">
              <span class="series-category">${escapeHtml(s.category)}</span>
              <h3 class="series-title">${escapeHtml(s.title)}</h3>
              <p class="series-subtitle">${escapeHtml(s.subtitle)}</p>
              <p class="series-tagline">${escapeHtml(s.tagline)}</p>
              <div class="series-footer-meta">
                <span class="series-count-pill">${escapeHtml(s.statusLabel)}</span>
                <span class="series-cta-text">Open Episodes →</span>
              </div>
            </div>
          </button>
        `;
      })
      .join('');

    els.seriesGrid.querySelectorAll('[data-series-id]').forEach((btn) => {
      btn.addEventListener('click', () => openSeriesDrawer(btn.dataset.seriesId));
    });
  }

  function renderQuickEpisodes(seriesList) {
    const primarySeries = seriesList[0];
    if (!primarySeries) return;

    // Show live episodes + next upcoming episode in the 3-column strip
    const featured = primarySeries.episodes.slice(0, 3);

    els.quickEpisodesGrid.innerHTML = featured
      .map((ep) => {
        const isLive = ep.status === 'live';
        const tag = isLive ? 'a' : 'div';
        const attrs = isLive
          ? `href="${escapeHtml(ep.reelUrl)}" target="_blank" rel="noopener noreferrer"`
          : '';

        return `
          <${tag} class="episode-card ${isLive ? 'is-live' : 'is-upcoming'}" ${attrs}>
            <div class="episode-thumb-wrap">
              <img
                src="${escapeHtml(ep.thumbnail)}"
                alt="${escapeHtml(ep.title)}"
                class="episode-thumb-img"
                loading="lazy"
              />
              <div class="episode-thumb-scrim"></div>
              <div class="play-circle" aria-hidden="true">
                ${
                  isLive
                    ? `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"></polygon></svg>`
                    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg>`
                }
              </div>
              <span class="ep-duration-badge">${escapeHtml(ep.duration)}</span>
            </div>
            <div class="episode-info">
              <h3 class="episode-title">${escapeHtml(ep.title)}</h3>
              <span class="episode-meta">${escapeHtml(primarySeries.title)} • ${escapeHtml(ep.code)}</span>
              <p class="episode-summary">${escapeHtml(ep.summary)}</p>
            </div>
          </${tag}>
        `;
      })
      .join('');
  }

  function renderUpcoming(upcomingList) {
    els.upcomingGrid.innerHTML = upcomingList
      .map(
        (item) => `
        <article class="upcoming-card">
          <div class="upcoming-top">
            <span class="upcoming-index">${escapeHtml(item.index)}</span>
            <span class="stay-tuned-pill">${escapeHtml(item.status)}</span>
          </div>
          <span class="upcoming-category">${escapeHtml(item.category)}</span>
          <h3 class="upcoming-title">${escapeHtml(item.title)}</h3>
          <p class="upcoming-hook">${escapeHtml(item.hook)}</p>
        </article>
      `
      )
      .join('');
  }

  function openSeriesDrawer(seriesId, syncHash = true) {
    if (!state.data) return;
    const series = state.data.series.find((s) => s.id === seriesId);
    if (!series) return;

    state.activeSeriesId = seriesId;
    els.drawerCategory.textContent = series.category;
    els.drawerBadge.textContent = series.badge;
    els.drawerCover.src = series.coverImage;
    els.drawerCover.alt = series.coverAlt || series.title;
    els.drawerTitle.textContent = series.title;
    els.drawerSubtitle.textContent = series.subtitle;
    els.drawerTagline.textContent = series.tagline;

    els.drawerEpisodesList.innerHTML = series.episodes
      .map((ep) => {
        const isLive = ep.status === 'live';
        const actionHtml = isLive
          ? `<a href="${escapeHtml(ep.reelUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm drawer-ep-action">Watch Reel ↗</a>`
          : `<span class="stay-tuned-pill drawer-ep-action">${escapeHtml(ep.duration)}</span>`;

        return `
          <div class="drawer-ep-row ${isLive ? 'is-live' : 'is-upcoming'}">
            <img src="${escapeHtml(ep.thumbnail)}" alt="${escapeHtml(ep.title)}" class="drawer-ep-thumb" />
            <div class="drawer-ep-body">
              <span class="drawer-ep-code">${escapeHtml(ep.code)} • ${escapeHtml(ep.subtitle)}</span>
              <h4>${escapeHtml(ep.title)}</h4>
              <p>${escapeHtml(ep.summary)}</p>
            </div>
            <div>${actionHtml}</div>
          </div>
        `;
      })
      .join('');

    els.drawer.hidden = false;
    els.drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (syncHash) {
      history.replaceState(null, '', `#series/${seriesId}`);
    }
  }

  function closeSeriesDrawer(syncHash = true) {
    els.drawer.hidden = true;
    els.drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    state.activeSeriesId = null;

    if (syncHash && window.location.hash.startsWith('#series/')) {
      history.replaceState(null, '', '#series');
    }
  }

  function handleHashOpen() {
    const hash = window.location.hash;
    if (hash.startsWith('#series/')) {
      const id = hash.replace('#series/', '').trim();
      openSeriesDrawer(id, false);
    }
  }

  async function init() {
    try {
      const res = await fetch('data/series.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load series.json');
      const data = await res.json();
      state.data = data;

      renderSeriesCards(data.series);
      renderQuickEpisodes(data.series);
      renderUpcoming(data.upcomingSeries);

      const primarySeries = data.series[0];
      const firstId = primarySeries?.id;
      if (firstId) {
        const liveCount = primarySeries.episodes.filter((e) => e.status === 'live').length;
        if (els.heroPortraitMeta) {
          els.heroPortraitMeta.textContent = `${primarySeries.badge} — ${primarySeries.title} (${liveCount} EPISODES)`;
        }
        els.heroOpenSeriesBtn.addEventListener('click', () => openSeriesDrawer(firstId));
        els.heroPortraitTrigger.addEventListener('click', () => openSeriesDrawer(firstId));
      }

      handleHashOpen();
    } catch (err) {
      console.error(err);
    }
  }

  els.drawerCloseBtn.addEventListener('click', () => closeSeriesDrawer());
  els.drawer.addEventListener('click', (e) => {
    if (e.target === els.drawer) closeSeriesDrawer();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.drawer.hidden) {
      closeSeriesDrawer();
    }
  });
  window.addEventListener('hashchange', handleHashOpen);

  init();
})();
