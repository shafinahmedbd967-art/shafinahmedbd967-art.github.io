/* Portfolio renderer. Content lives in js/data.js; you shouldn't need to edit this file. */
(function () {
  'use strict';
  const D = window.PORTFOLIO || {};
  const P = D.profile || {};
  const AREAS = D.areas || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const fmt = (d) => { if (!d) return ''; const [y, m] = String(d).split('-'); return m ? `${MONTHS[+m - 1]} ${y}` : y; };
  const year = (d) => (d ? String(d).slice(0, 4) : '');
  const key = (d) => (d ? (String(d) + '-00-00').slice(0, 10) : '0000');
  const list = (x) => (Array.isArray(x) ? x : []);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICON = {
    github: '<svg viewBox="0 0 24 24"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm1 2.3V17h16V7.3l-8 5.6-8-5.6ZM5.4 7 12 11.6 18.6 7H5.4Z"/></svg>',
    file: '<svg viewBox="0 0 24 24"><path d="M6 2h8l6 6v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm7 1.5V9h5.5L13 3.5ZM11 12v4.6l-1.8-1.8-1.4 1.4L12 20.4l4.2-4.2-1.4-1.4-1.8 1.8V12h-2Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    code: '<svg viewBox="0 0 24 24"><path d="m8 7-5 5 5 5M16 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const state = { filter: 'all', showAllProjects: false, openYears: new Set() };
  const YEAR_LIMIT = 6;
  const areaOf = (item) => (list(item.areas)[0] && AREAS[item.areas[0]]) ? AREAS[item.areas[0]].color : '';
  const match = (item) => state.filter === 'all' || list(item.areas).includes(state.filter);
  const projects = list(D.projects);
  const certs = list(D.certificates);
  const certImg = (c, small) => c.image ? `img/certs/${c.image}${small ? '-sm' : ''}.webp` : '';

  /* ---------- Hero ---------- */
  function hero() {
    $('#heroRole').textContent = [P.role, P.location].filter(Boolean).join(' · ');
    const head = esc(P.headline || '').replace(/\*(.+?)\*/g, '<em>$1</em>');
    $('#heroTitle').innerHTML = `<span class="name">${esc(P.name)}</span>${head}`;
    $('#heroIntro').textContent = P.intro || '';
    const links = [];
    if (P.email) links.push(`<a class="btn primary" href="mailto:${esc(P.email)}">${ICON.mail}Email me</a>`);
    list(P.links).forEach((l, i) => links.push(`<a class="btn${!P.email && i === 0 ? ' primary' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener">${ICON[l.icon] || ''}${esc(l.label)}</a>`));
    if (P.cv) links.push(`<a class="btn" href="${esc(P.cv)}" download>${ICON.file}Download CV</a>`);
    $('#heroLinks').innerHTML = links.join('');

    const nCourse = certs.filter((c) => c.kind === 'course' || c.kind === 'award').length;
    const nEvent = certs.filter((c) => c.kind === 'event').length;
    const years = [...projects, ...certs, ...list(D.milestones)].map((x) => +year(x.date)).filter(Boolean);
    const since = years.length ? Math.min(...years) : 0;
    const stats = [[projects.length, 'projects'], [nCourse, 'certificates'], [nEvent, 'events & contests'], [since, 'learning since']].filter((s) => s[0]);
    $('#stats').innerHTML = stats.map(([n, l]) => `<div><dt>${l}</dt><dd data-count="${n}">${n}</dd></div>`).join('');

    if (P.photo) {
      const learning = D.now && D.now.learning;
      $('#heroPhoto').innerHTML = `<div class="arch"><img src="${esc(P.photo)}" alt="Portrait of ${esc(P.name)}" width="720" height="900" fetchpriority="high" /></div><span class="ring" aria-hidden="true"></span>` +
        (learning ? `<div class="note-card"><b><span class="pulse"></span>Currently learning</b>${esc(learning)}</div>` : '');
    } else $('#heroPhoto').remove();
  }

  /* ---------- Filter chips ---------- */
  function chips() {
    const keys = Object.keys(AREAS).filter((k) => projects.some((p) => list(p.areas).includes(k)) || list(D.skills).some((s) => list(s.areas).includes(k)));
    if (!keys.length) { $('#filterWrap').remove(); return; }
    const btn = (k, label, color, n) => `<button class="chip" type="button" data-k="${k}" data-area="${color}" aria-pressed="${state.filter === k}">${esc(label)}${n != null ? ` <span class="n">${n}</span>` : ''}</button>`;
    $('#chips').innerHTML = btn('all', 'Everything', '', null) + keys.map((k) => btn(k, AREAS[k].label, AREAS[k].color, projects.filter((p) => list(p.areas).includes(k)).length)).join('');
    $('#chips').addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      state.filter = b.dataset.k; state.showAllProjects = false;
      $$('.chip').forEach((c) => c.setAttribute('aria-pressed', c === b));
      renderFiltered(true);
    });
  }

  /* ---------- Section scaffolding ---------- */
  let secNo = 0;
  const numbers = {};
  function head(id, title, sub, side) {
    if (!numbers[id]) numbers[id] = String(++secNo).padStart(2, '0');
    return `<div class="sec-head reveal"><div><h2><span class="num">${numbers[id]}</span>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${side ? `<div class="side">${side}</div>` : ''}</div>`;
  }
  const emptyNote = '<p class="empty-note">Nothing here for this filter yet. That is what the future is for.</p>';

  /* ---------- Now ---------- */
  function renderNow() {
    const n = D.now; const el = $('#now');
    if (!n || !list(n.items).length) { el.innerHTML = ''; return; }
    const items = list(n.items).filter(match);
    el.innerHTML = head('now', 'Right <em>now</em>', 'What I am spending my time on these days.') +
      `<div class="now-card reveal"><div class="now-badge">Updated<strong>${esc(fmt(n.updated))}</strong></div>` +
      (items.length ? `<ul class="now-list">${items.map((i) => `<li data-area="${areaOf(i)}" style="--c:var(--c-${areaOf(i) || 'mango'})">${esc(i.text)}</li>`).join('')}</ul>` : emptyNote) + '</div>';
  }

  /* ---------- Projects ---------- */
  function links(p, small) {
    const a = [];
    if (p.live) a.push(`<a class="btn${small ? '' : ' primary'}" href="${esc(p.live)}" target="_blank" rel="noopener">${ICON.arrow}Live demo</a>`);
    if (p.repo) a.push(`<a class="btn" href="${esc(p.repo)}" target="_blank" rel="noopener">${ICON.code}Code</a>`);
    return a.length ? `<div class="links">${a.join('')}</div>` : '';
  }
  const tags = (arr) => list(arr).map((t) => `<span class="tag">${esc(t)}</span>`).join('');
  function initials(t) { const w = t.replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).filter(Boolean); return w.length > 1 ? w.slice(0, 2).map((x) => x[0]).join('') : (w[0] || '').slice(0, 2); }

  function renderProjects() {
    const el = $('#projects');
    if (!projects.length) { el.innerHTML = ''; return; }
    const shown = projects.filter(match);
    const feat = shown.filter((p) => p.featured);
    const rest = shown.filter((p) => !p.featured).sort((a, b) => key(b.date).localeCompare(key(a.date)));
    const LIMIT = 6;
    const restShown = state.showAllProjects ? rest : rest.slice(0, LIMIT);
    let html = head('projects', 'Things I have <em>built</em>', 'Course projects, side projects and experiments. Each one taught me something I could not have learned from slides.', `${shown.length} of ${projects.length}`);
    if (!shown.length) html += emptyNote;
    if (feat.length) {
      html += '<div class="feat">' + feat.map((p) => `
        <article class="feat-card reveal" style="--c:var(--c-${areaOf(p) || 'mango'})">
          <div class="feat-media">${p.image ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" />` : ''}</div>
          <div class="feat-body">
            <div class="meta-row">${p.context ? `<span class="context">${esc(p.context)} · ${esc(fmt(p.date))}</span>` : `<span class="context">${esc(fmt(p.date))}</span>`}</div>
            <h3>${esc(p.title)}</h3>
            ${p.tagline ? `<p class="tagline">${esc(p.tagline)}</p>` : ''}
            <p class="desc">${esc(p.description)}</p>
            ${list(p.metrics).length ? `<div class="metrics">${p.metrics.map(([v, l]) => `<div><b>${esc(v)}</b>${esc(l)}</div>`).join('')}</div>` : ''}
            <div class="meta-row">${tags(p.stack)}</div>
            ${links(p)}
          </div>
        </article>`).join('') + '</div>';
    }
    if (restShown.length) {
      html += '<div class="grid">' + restShown.map((p, i) => {
        const c = areaOf(p) || 'mango';
        const tall = p.image && /cw184/.test(p.image);
        const cover = p.image
          ? `<div class="p-cover"><img class="${tall ? 'contain' : ''}" src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}" loading="lazy" /><span class="yr">${esc(year(p.date))}</span></div>`
          : `<div class="p-cover gen" aria-hidden="true"><span class="ini">${esc(initials(p.title))}</span><span class="yr">${esc(year(p.date))}</span></div>`;
        return `<article class="p-card reveal" style="--c:var(--c-${c});--d:${(i % 3) * 0.07}s">${cover}
          <div class="p-body"><h3>${esc(p.title)}</h3>${p.tagline ? `<p class="tagline">${esc(p.tagline)}</p>` : ''}
          <p class="desc">${esc(p.description)}</p>${p.context ? `<span class="context">${esc(p.context)}</span>` : ''}
          <div class="meta-row">${tags(p.stack)}</div>${links(p, true)}</div></article>`;
      }).join('') + '</div>';
    }
    if (rest.length > LIMIT) html += `<button class="btn more-btn" type="button" id="moreProjects">${state.showAllProjects ? 'Show fewer' : `Show all ${rest.length} projects`}</button>`;
    el.innerHTML = html;
    const more = $('#moreProjects');
    if (more) more.addEventListener('click', () => {
      state.showAllProjects = !state.showAllProjects; renderProjects(); observe();
      if (!state.showAllProjects) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Skills ---------- */
  function renderSkills() {
    const el = $('#skills'); const skills = list(D.skills);
    if (!skills.length) { el.innerHTML = ''; return; }
    const groups = {};
    skills.forEach((s) => { const k = list(s.areas)[0] || 'other'; (groups[k] = groups[k] || []).push(s); });
    const keys = Object.keys(groups).filter((k) => state.filter === 'all' || k === state.filter || groups[k].some(match));
    const dots = (n, c) => `<span class="dots" style="--c:var(--c-${c})" aria-label="${['', 'learning', 'comfortable', 'confident'][n] || ''}">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</span>`;
    const legend = `<div class="legend"><span>${dots(1, 'x')} learning</span><span>${dots(2, 'x')} comfortable</span><span>${dots(3, 'x')} confident</span></div>`;
    el.innerHTML = head('skills', 'What I can <em>do</em>', 'An honest map, not a wall of 100% bars. The dots will move as I do.', legend) +
      (keys.length ? '<div class="skill-groups">' + keys.map((k, gi) => {
        const a = AREAS[k] || { label: 'Other', color: 'mango' };
        const items = groups[k].filter((s) => state.filter === 'all' || k === state.filter || match(s)).sort((x, y) => (y.level || 0) - (x.level || 0));
        return `<div class="s-group reveal" style="--c:var(--c-${a.color});--d:${gi * 0.08}s"><h3>${esc(a.label)}<small>${items.length}</small></h3><ul class="s-list">${items.map((s) => `<li><span>${esc(s.name)}${s.note ? `<span class="note">${esc(s.note)}</span>` : ''}</span>${dots(s.level || 1, a.color)}</li>`).join('')}</ul></div>`;
      }).join('') + '</div>' : emptyNote);
  }

  /* ---------- Journey ---------- */
  function renderJourney() {
    const el = $('#journey');
    const entries = [];
    projects.forEach((p) => p.date && entries.push({ date: p.date, kind: 'Project', title: p.title, text: p.tagline, url: p.live || p.repo, areas: p.areas }));
    certs.filter((c) => !c.school || c.kind === 'award').forEach((c) => c.date && entries.push({ date: c.date, kind: c.kind === 'event' ? (c.type || 'Event') : c.kind === 'award' ? 'Achievement' : 'Certificate', title: c.title, text: c.issuer, areas: c.areas, big: c.kind === 'award', cert: c }));
    // school-years participation is summarised as one moment per year
    const sch = {};
    certs.filter((c) => c.school && c.kind !== 'award' && c.date).forEach((c) => (sch[year(c.date)] = sch[year(c.date)] || []).push(c));
    Object.entries(sch).forEach(([y, cs]) => entries.push({ date: y + '-12-31', shownDate: y, kind: 'School years', title: `${cs.length} olympiads, quizzes, festivals and courses`, text: [...new Set(cs.map((c) => c.type || 'Course'))].join(' · '), areas: [...new Set(cs.flatMap((c) => list(c.areas)))], href: '#events' }));
    list(D.milestones).forEach((m) => m.date && entries.push({ date: m.date, kind: 'Milestone', title: m.title, text: m.text, areas: m.areas, big: true }));
    if (!entries.length) { el.innerHTML = ''; return; }
    const shown = entries.filter(match).sort((a, b) => key(b.date).localeCompare(key(a.date)));
    const byYear = {};
    shown.forEach((e) => (byYear[year(e.date)] = byYear[year(e.date)] || []).push(e));
    const years = Object.keys(byYear).sort((a, b) => b - a);
    el.innerHTML = head('journey', 'The <em>journey</em> so far', 'Everything above, in the order it happened. Newest first.', `${shown.length} moments`) +
      (years.length ? `<div class="timeline"><span class="tl-progress" aria-hidden="true"></span>` + years.map((y) => `
        <div class="tl-year"><h3>${y}</h3><div><ol class="tl-items">${byYear[y].map((e, i) => {
          const c = areaOf(e);
          const t = e.url ? `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.title)}</a>` : e.href ? `<a href="${esc(e.href)}" data-open-school>${esc(e.title)}</a>` : e.cert && e.cert.image ? `<a href="#" data-cert="${esc(e.cert.image)}">${esc(e.title)}</a>` : esc(e.title);
          const hide = !state.openYears.has(y) && i >= YEAR_LIMIT;
          return `<li class="tl-item${e.big ? ' big' : ''}"${hide ? ' hidden' : ''} style="${c ? `--c:var(--c-${c})` : ''}"><div class="tl-kind">${esc(e.kind)}<time>${esc(e.shownDate || fmt(e.date))}</time></div><h4>${t}</h4>${e.text ? `<p>${esc(e.text)}</p>` : ''}</li>`;
        }).join('')}</ol>${byYear[y].length > YEAR_LIMIT && !state.openYears.has(y) ? `<button class="tl-more" type="button" data-year="${y}">+ ${byYear[y].length - YEAR_LIMIT} more from ${y}</button>` : ''}</div></div>`).join('') + '</div>' : emptyNote);
    $$('.tl-more', el).forEach((b) => b.addEventListener('click', () => {
      state.openYears.add(b.dataset.year);
      $$('li[hidden]', b.previousElementSibling).forEach((li) => { li.hidden = false; li.classList.add('fade-swap'); });
      b.remove(); observe(); onScroll();
    }));
  }

  /* ---------- Certificates & events ---------- */
  const certCard = (c, i) => `<button class="c-card reveal" type="button" data-cert="${esc(c.image)}" style="--c:var(--c-${areaOf(c) || 'mango'});--d:${(i % 4) * 0.05}s">
      <div class="c-thumb">${c.image ? `<img src="${certImg(c, true)}" alt="" loading="lazy" />` : ''}</div>
      <div class="c-body"><strong>${esc(c.title)}</strong><span>${esc(c.issuer)}${c.date ? ` · ${esc(fmt(c.date))}` : ''}</span>${c.note ? `<span class="note">${esc(c.note)}</span>` : ''}</div></button>`;
  const byDate = (a, b) => key(b.date).localeCompare(key(a.date));

  function renderCerts() {
    const el = $('#certificates');
    const all = certs.filter((c) => !c.school && c.kind !== 'event');
    if (!all.length) { el.innerHTML = ''; return; }
    const shown = all.filter(match).sort(byDate);
    el.innerHTML = head('certificates', '<em>Certificates</em> &amp; courses', 'Courses and programs I have completed. Click any one to see it.', `${shown.length} shown`) +
      (shown.length ? `<div class="cert-grid">${shown.map(certCard).join('')}</div>` : emptyNote);
  }

  function renderEvents() {
    const el = $('#events');
    const all = certs.filter((c) => !c.school && c.kind === 'event');
    const school = certs.filter((c) => c.school);
    if (!all.length && !school.length) { el.innerHTML = ''; return; }
    const shown = all.filter(match).sort(byDate);
    const schoolShown = school.filter(match).sort(byDate);
    el.innerHTML = head('events', 'Events, contests &amp; <em>workshops</em>', 'Where I showed up, competed or learned from people in the field.') +
      (shown.length ? `<ol class="ev-list">${shown.map((e) => `<li class="ev reveal" style="--c:var(--c-${areaOf(e) || 'mango'})"><time>${esc(fmt(e.date))}</time><div><div class="t"><span class="type">${esc(e.type || 'Event')}</span>${esc(e.title)}</div><div class="o">${esc(e.issuer)}</div></div>${e.image ? `<button type="button" data-cert="${esc(e.image)}">View certificate</button>` : '<span></span>'}</li>`).join('')}</ol>` : (schoolShown.length ? '' : emptyNote)) +
      (schoolShown.length ? `<details class="school reveal"><summary><span>School years<small>${schoolShown.length} certificates from olympiads, quizzes, festivals and art. Where the curiosity started.</small></span><span class="plus" aria-hidden="true">+</span></summary><div class="cert-grid">${schoolShown.map(certCard).join('')}</div></details>` : '');
  }

  /* ---------- Course notes ---------- */
  function renderCourses() {
    const el = $('#courses'); const cs = list(D.courses);
    if (!cs.length) { el.innerHTML = ''; return; }
    el.innerHTML = head('courses', 'Notes I keep in <em>public</em>', 'Course material, lab work and assignments, organized so the next student has an easier time.') +
      `<div class="course-list">${cs.map((c, i) => `<a class="course reveal" style="--d:${(i % 3) * 0.05}s" href="${esc(c.url)}" target="_blank" rel="noopener"><code>${esc(c.code)}</code><span>${esc(c.name)}</span></a>`).join('')}</div>`;
  }

  /* ---------- Contact & footer ---------- */
  function renderContact() {
    const b = [];
    if (P.email) b.push(`<a class="btn primary" href="mailto:${esc(P.email)}">${ICON.mail}${esc(P.email)}</a>`);
    list(P.links).forEach((l, i) => b.push(`<a class="btn${!P.email && i === 1 ? ' primary' : ''}" href="${esc(l.url)}" target="_blank" rel="noopener">${ICON[l.icon] || ''}${esc(l.label)}</a>`));
    $('#contact').innerHTML = `<div class="contact-box reveal"><h2>Have an idea, a question or an opportunity? <em>Let's talk.</em></h2><p>I am always happy to talk about projects, internships, research or anything I have built here.</p><div class="hero-links">${b.join('')}</div></div>`;
    const upd = D.now && D.now.updated ? ` · Updated ${fmt(D.now.updated)}` : '';
    $('#footer').innerHTML = `<span>© ${new Date().getFullYear()} ${esc(P.name)}${upd}</span><a href="#top">Back to top ↑</a>`;
  }

  /* ---------- Nav ---------- */
  function nav() {
    const secs = $$('main .section').filter((s) => s.innerHTML.trim());
    $('#nav').innerHTML = secs.filter((s) => s.id !== 'contact').map((s) => `<a href="#${s.id}">${esc(s.dataset.section)}</a>`).join('') + (secs.some((s) => s.id === 'contact') ? '<a href="#contact">Contact</a>' : '');
    const io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) $$('#nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }), { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach((s) => io.observe(s));
    const menu = $('#menuBtn'), n = $('#nav');
    menu.addEventListener('click', () => { const o = n.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
    n.addEventListener('click', (e) => { if (e.target.closest('a')) { n.classList.remove('open'); menu.setAttribute('aria-expanded', false); } });
  }

  /* ---------- Motion ---------- */
  let revealIO;
  function observe() {
    if (reduced || !('IntersectionObserver' in window)) { $$('.reveal, .tl-item, .s-group').forEach((e) => e.classList.add('in')); return; }
    revealIO = revealIO || new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); revealIO.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal:not(.in), .tl-item:not(.in)').forEach((e) => revealIO.observe(e));
  }
  function countUp() {
    if (reduced) return;
    $$('#stats dd').forEach((dd) => {
      const end = +dd.dataset.count; if (!end || end > 1900) return;
      const t0 = performance.now(), dur = 1100;
      const step = (t) => { const k = Math.min(1, (t - t0) / dur); dd.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
      dd.textContent = '0'; setTimeout(() => requestAnimationFrame(step), 500);
    });
  }
  function onScroll() {
    $('#topbar').classList.toggle('scrolled', scrollY > 8);
    const tl = $('.timeline'), bar = $('.tl-progress');
    if (tl && bar) {
      const r = tl.getBoundingClientRect(); const vh = innerHeight * 0.6;
      bar.style.height = Math.max(0, Math.min(r.height - 12, vh - r.top)) + 'px';
    }
  }

  /* ---------- Lightbox ---------- */
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-school]')) { const d = $('details.school'); if (d) { d.open = true; e.preventDefault(); d.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }); } }
  });
  function lightbox() {
    const dlg = $('#lightbox'), img = $('#lbImg'), cap = $('#lbCap');
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-cert]'); if (!t) return;
      e.preventDefault();
      const c = certs.find((x) => x.image === t.dataset.cert); if (!c) return;
      img.src = certImg(c); img.alt = c.title;
      cap.textContent = [c.title, c.issuer, fmt(c.date)].filter(Boolean).join(' · ');
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    });
    $('#lbClose').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  }

  /* ---------- Theme ---------- */
  function theme() {
    const btn = $('#themeBtn');
    btn.addEventListener('click', (e) => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      const apply = () => { document.documentElement.dataset.theme = next; try { localStorage.setItem('theme', next); } catch (_) {} };
      if (!document.startViewTransition || reduced) { apply(); return; }
      const x = e.clientX || innerWidth - 40, y = e.clientY || 33;
      const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      document.startViewTransition(apply).ready.then(() => {
        document.documentElement.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(.22,.8,.24,1)', pseudoElement: '::view-transition-new(root)' });
      });
    });
  }

  /* ---------- Render ---------- */
  function renderFiltered(animate) {
    renderNow(); renderProjects(); renderSkills(); renderJourney(); renderCerts(); renderEvents();
    if (animate) {
      ['#now', '#projects', '#skills', '#journey', '#certificates', '#events'].forEach((s) => {
        const el = $(s); el.classList.remove('fade-swap'); void el.offsetWidth; el.classList.add('fade-swap');
        $$('.reveal', el).forEach((r) => { const b = r.getBoundingClientRect(); if (b.top < innerHeight) r.classList.add('in'); });
      });
    }
    observe(); onScroll();
  }

  hero(); chips(); renderFiltered(false); renderCourses(); renderContact(); nav(); lightbox(); theme();
  observe(); countUp(); onScroll();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll, { passive: true });
})();
