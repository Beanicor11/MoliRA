(function () {
  const user = window.ChmsuApi.requireSession();
  if (!user) return;

  document.getElementById('librarian-name').textContent = user.full_name || 'Ana Dela Cruz';
  const initials = (user.full_name || 'AD').split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();
  document.getElementById('librarian-initials').textContent = initials;

  const periodEl = document.getElementById('filter-period');
  const formatEl = document.getElementById('filter-format');

  async function fetchLiveAnalyticsData() {
    const client = window.ChmsuApi.getSupabaseClient();
    const [resQ, rsvQ, borQ, digQ] = await Promise.all([
      client.from('resources').select('*'),
      client.from('reservations').select('id, status, created_at, resource_id'),
      client.from('borrowings').select('id, status, borrowed_at, resource_id'),
      client.from('digital_access_logs').select('id, accessed_at, resource_id'),
    ]);

    if (resQ.error) throw resQ.error;

    const resources = (resQ.data || []).map(r => {
      const printUses = (borQ.data || []).filter(b => b.resource_id === r.id).length;
      const digitalUses = (digQ.data || []).filter(d => d.resource_id === r.id).length;
      return { ...r, print_uses: printUses, digital_uses: digitalUses };
    });

    const buckets = {};
    const addToBucket = (iso, kind) => {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return;
      const dayKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const sortTs = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
      if (!buckets[dayKey]) buckets[dayKey] = { label, sortTs, print: 0, digital: 0 };
      buckets[dayKey][kind] += 1;
    };
    (borQ.data || []).forEach(b => addToBucket(b.borrowed_at, 'print'));
    (digQ.data || []).forEach(d => addToBucket(d.accessed_at, 'digital'));
    const timeseries = Object.values(buckets)
      .sort((a, b) => a.sortTs - b.sortTs)
      .slice(-4);
    if (timeseries.length === 0) {
      timeseries.push({ label: 'Today', print: 0, digital: 0 });
    }

    return {
      resources,
      reservations: rsvQ.data || [],
      borrowings: borQ.data || [],
      timeseries,
    };
  }

  async function loadAnalytics() {
    let state;
    if (window.ChmsuApi.isLiveSession()) {
      try {
        state = await fetchLiveAnalyticsData();
      } catch (err) {
        window.ChmsuApi.showToast('Supabase fetch error: ' + err.message);
        state = window.ChmsuApi.getDemoState();
      }
    } else {
      state = window.ChmsuApi.getDemoState();
    }

    const formatFilter = formatEl.value;
    const periodScale = window.ChmsuApi.isLiveSession()
      ? 1
      : (periodEl.value === '7d' ? 0.45 : periodEl.value === '30d' ? 1.25 : 1);

    const resources = state.resources.filter(r => formatFilter === 'all' || r.format === formatFilter);
    const totalPrint = Math.round(resources.reduce((s, r) => s + r.print_uses, 0) * periodScale);
    const totalDigital = Math.round(resources.reduce((s, r) => s + r.digital_uses, 0) * periodScale);
    const totalUses = totalPrint + totalDigital;

    const rsvCounts = {
      pending: state.reservations.filter(r => r.status === 'pending').length,
      approved: state.reservations.filter(r => r.status === 'approved').length,
      ready: state.reservations.filter(r => r.status === 'ready').length,
      completed: state.reservations.filter(r => r.status === 'completed').length,
      cancelled: state.reservations.filter(r => r.status === 'cancelled').length,
    };
    const rsvTotal = Object.values(rsvCounts).reduce((a, b) => a + b, 0);

    animateCount(document.getElementById('kpi-total-uses'), totalUses);
    animateCount(document.getElementById('kpi-print-loans'), totalPrint);
    animateCount(document.getElementById('kpi-reservations'), rsvTotal);
    animateCount(document.getElementById('kpi-digital'), totalDigital);

    document.querySelectorAll('.kpi-card, .page-content .card').forEach((el, i) => {
      el.classList.remove('anim-enter');
      void el.offsetWidth;
      el.style.animationDelay = `${Math.min(i * 45, 220)}ms`;
      el.classList.add('anim-enter');
    });

    renderChart('print-usage-chart', state.timeseries, periodScale, 'print', '#1B4332', 'gradPrint', 'loan', 'loans');
    renderChart('ebook-usage-chart', state.timeseries, periodScale, 'digital', '#B08434', 'gradDigital', 'access', 'accesses');
    renderCategoryDonut(resources, periodScale);
    renderSnapshot(rsvCounts, rsvTotal, state.borrowings);
    renderTopResources(resources, periodScale);
    renderInsights(totalPrint, totalUses, resources, state.borrowings, periodScale);
  }

    function animateCount(el, target, duration = 1500) {
      if (!el) return;
      const end = Math.max(0, Math.round(Number(target) || 0));
      if (end === 0) {
        el.textContent = '0';
        return;
      }
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(end * eased);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    function renderChart(containerId, series, scale, key, color, gradId, singularUnit, pluralUnit) {
      const container = document.getElementById(containerId);
      const points = series.map(pt => ({
        label: pt.label,
        val: Math.round((pt[key] || 0) * scale),
      }));

      const maxRaw = Math.max(5, ...points.map(pt => pt.val));
      const maxVal = Math.ceil(maxRaw / 5) * 5;
      const width = 460;
      const height = 215;
      const chartLeft = 38;
      const chartRight = width - 20;
      const chartTop = 22;
      const chartBottom = 165;
      const chartH = chartBottom - chartTop;
      const chartW = chartRight - chartLeft;

      const getX = (idx) => {
        if (points.length === 1) return chartLeft + chartW / 2;
        return chartLeft + (idx / (points.length - 1)) * chartW;
      };
      const getY = (val) => chartBottom - Math.min(chartH, (val / maxVal) * chartH);

      let svg = `<svg viewBox="0 0 ${width} ${height}" style="width:100%;height:100%;overflow:visible;">`;
      svg += `
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${color}" stop-opacity="0.24"/>
          <stop offset="100%" stop-color="${color}" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
    `;

      [0, 0.25, 0.5, 0.75, 1].forEach(ratio => {
        const tick = Math.round(maxVal * ratio);
        const y = chartBottom - ratio * chartH;
        svg += `<line x1="${chartLeft}" y1="${y}" x2="${chartRight}" y2="${y}" stroke="#ECE9DF" stroke-dasharray="3,3" />`;
        svg += `<text x="${chartLeft - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#7C847E">${tick}</text>`;
      });

      const coords = points.map((pt, idx) => ({
        x: getX(idx),
        y: getY(pt.val),
        val: pt.val,
      }));

      if (coords.length > 1) {
        const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
        const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${chartBottom} L ${coords[0].x} ${chartBottom} Z`;
        svg += `<path class="chart-area-anim" d="${areaPath}" fill="url(#${gradId})" />`;
        svg += `<path class="chart-line-anim" d="${linePath}" fill="none" stroke="${color}" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round" />`;
      } else if (coords.length === 1) {
        const c = coords[0];
        svg += `<line x1="${chartLeft}" y1="${c.y}" x2="${chartRight}" y2="${c.y}" stroke="${color}" stroke-width="2" stroke-dasharray="5,4" stroke-opacity="0.45" />`;
      }

      coords.forEach((c, idx) => {
        const delay = 250 + idx * 180;
        svg += `<circle class="chart-dot-anim" style="animation-delay:${delay}ms;" cx="${c.x}" cy="${c.y}" r="5" fill="#FFFFFF" stroke="${color}" stroke-width="2.75"></circle>`;
        svg += `<text class="chart-dot-anim" style="animation-delay:${delay + 80}ms;" x="${c.x}" y="${c.y - 10}" text-anchor="middle" font-size="11" font-weight="700" fill="${color}">${c.val}</text>`;
      });

      points.forEach((pt, idx) => {
        const x = getX(idx);
        svg += `<text x="${x}" y="${chartBottom + 18}" text-anchor="middle" font-size="11" fill="#5D6660">${pt.label}</text>`;
        svg += `<text x="${x}" y="${chartBottom + 34}" text-anchor="middle" font-size="11" font-weight="600" fill="#1D2420">${pt.val} ${pt.val === 1 ? singularUnit : pluralUnit}</text>`;
      });

      svg += `</svg>`;
      container.innerHTML = svg;

      const lineEl = container.querySelector('.chart-line-anim');
      if (lineEl && typeof lineEl.getTotalLength === 'function') {
        const len = lineEl.getTotalLength();
        lineEl.style.strokeDasharray = `${len}`;
        lineEl.style.strokeDashoffset = `${len}`;
        lineEl.getBoundingClientRect();
        lineEl.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.22, 1, 0.36, 1)';
        lineEl.style.strokeDashoffset = '0';
      }
    }

    function renderCategoryDonut(resources, scale) {
      const chartEl = document.getElementById('category-donut-chart');
      const legendEl = document.getElementById('category-donut-legend');
      const categories = window.ChmsuApi.BOOK_CATEGORIES;

      const totals = {};
      categories.forEach(c => { totals[c.name] = 0; });
      resources.forEach(r => {
        const cat = window.ChmsuApi.normalizeCategory(r.subject);
        const uses = Math.round((r.print_uses + r.digital_uses) * scale);
        totals[cat] = (totals[cat] || 0) + uses;
      });

      const items = categories.map(c => ({ ...c, value: totals[c.name] || 0 }));
      const grandTotal = items.reduce((s, i) => s + i.value, 0);

      const size = 180;
      const cx = 90;
      const cy = 90;
      const r = 64;
      const circumference = 2 * Math.PI * r;

      let svg = `<svg viewBox="0 0 ${size} ${size}" style="width:100%;height:100%;">`;
      svg += `
          <defs>
            <mask id="donut-sweep-mask">
              <circle id="donut-mask-arc" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#FFFFFF" stroke-width="26"
                      stroke-dasharray="0 ${circumference}" transform="rotate(-90 ${cx} ${cy})"
                      style="transition: stroke-dasharray 1.7s cubic-bezier(0.22, 1, 0.36, 1);" />
            </mask>
          </defs>
        `;
      svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#ECE9DF" stroke-width="24" />`;

      if (grandTotal > 0) {
        let offset = 0;
        svg += `<g mask="url(#donut-sweep-mask)">`;
        items.filter(i => i.value > 0).forEach(item => {
          const dash = (item.value / grandTotal) * circumference;
          svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${item.color}" stroke-width="24" stroke-dasharray="${dash} ${circumference - dash}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})"><title>${item.name}: ${item.value}</title></circle>`;
          offset += dash;
        });
        svg += `</g>`;
      }

      svg += `<text id="donut-total-text" x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="20" font-weight="700" fill="#1D2420">0</text>`;
      svg += `<text x="${cx}" y="${cy + 15}" text-anchor="middle" font-size="11" fill="#7C847E">total uses</text>`;
      svg += `</svg>`;
      chartEl.innerHTML = svg;
      animateCount(document.getElementById('donut-total-text'), grandTotal);

          const maskArc = document.getElementById('donut-mask-arc');
          if (maskArc) {
            maskArc.getBoundingClientRect();
            requestAnimationFrame(() => {
              maskArc.setAttribute('stroke-dasharray', `${circumference} ${circumference}`);
            });
      }

        legendEl.innerHTML = items.map(item => {
        const pct = grandTotal > 0 ? Math.round((item.value / grandTotal) * 100) : 0;
        return `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            <span style="width:10px;height:10px;border-radius:3px;background:${item.color};flex-shrink:0;"></span>
            <span style="color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="${item.name}">${item.name}</span>
          </div>
          <span style="font-weight:600;color:var(--text-secondary);flex-shrink:0;">${item.value} (${pct}%)</span>
        </div>
      `;
      }).join('');
    }

    function renderSnapshot(counts, total, borrowings) {
      animateCount(document.getElementById('snap-rsv-total'), total);
      const colors = {
        pending: '#B08434',
        approved: '#345F7D',
        ready: '#1B4332',
        completed: '#7BA18C',
        cancelled: '#D3CFC2',
      };
      const bar = document.getElementById('rsv-bar');
      bar.innerHTML = Object.entries(counts)
        .filter(([, v]) => v > 0)
        .map(([k, v]) => `<div class="rsv-bar-seg" style="width:${(v / Math.max(1, total)) * 100}%;background:${colors[k]};"></div>`)
        .join('');

      document.getElementById('rsv-breakdown').innerHTML = `
      <div>Pending: <strong>${counts.pending}</strong></div>
      <div>Completed: <strong>${counts.completed}</strong></div>
      <div>Approved: <strong>${counts.approved}</strong></div>
      <div>Cancelled: <strong>${counts.cancelled}</strong></div>
      <div>Ready: <strong>${counts.ready}</strong></div>
    `;

      const returned = borrowings.filter(b => b.status === 'returned').length;
      const current = borrowings.filter(b => b.status === 'borrowed').length;
      const overdue = borrowings.filter(b => b.status === 'overdue').length;
      animateCount(document.getElementById('snap-loan-total'), borrowings.length);
      animateCount(document.getElementById('snap-returned'), returned);
      animateCount(document.getElementById('snap-current'), current);
      animateCount(document.getElementById('snap-overdue'), overdue);
    }

    function renderTopResources(resources, scale) {
      const sorted = [...resources].sort((a, b) => (b.print_uses + b.digital_uses) - (a.print_uses + a.digital_uses));
      document.getElementById('top-resources-body').innerHTML = sorted.map(r => {
        const p = Math.round(r.print_uses * scale);
        const d = Math.round(r.digital_uses * scale);
        return `
        <tr>
          <td>
            <div style="font-weight:600;">${r.title}</div>
            <div style="font-size:11px;color:var(--text-muted);">${r.subject}</div>
          </td>
          <td style="text-align:right;">${p}</td>
          <td style="text-align:right;">${d}</td>
          <td style="text-align:right;font-weight:700;color:var(--green-800);">${p + d}</td>
        </tr>
      `;
      }).join('');
    }

    function renderInsights(totalPrint, totalUses, resources, borrowings, scale) {
      const pct = totalUses > 0 ? ((totalPrint / totalUses) * 100).toFixed(1) : '0.0';
      document.getElementById('insight-pct').textContent = `${pct}%`;

      const top = [...resources].sort((a, b) => (b.print_uses + b.digital_uses) - (a.print_uses + a.digital_uses))[0];
      if (top) {
        const topUses = Math.round((top.print_uses + top.digital_uses) * scale);
        document.getElementById('insight-top-uses').textContent = `${topUses} uses`;
        document.getElementById('insight-top-desc').textContent = `make ${top.title} the most-used title.`;
      }

      const overdueCount = borrowings.filter(b => b.status === 'overdue').length;
      document.getElementById('insight-overdue').textContent = `${overdueCount} overdue`;
    }

    periodEl.addEventListener('change', loadAnalytics);
    formatEl.addEventListener('change', loadAnalytics);
    loadAnalytics();
  }) ();
