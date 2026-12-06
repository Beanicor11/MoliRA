/**
 * CHMSU Library - Supabase Client & Demo Data Layer
 * Mirrors the Security Agency Management System pattern:
 * - Uses Supabase REST/JS when configured in window.CHMSU_CONFIG
 * - Provides a persistent localStorage Demo Mode when Supabase keys are not yet set
 */
(function () {
  const DEFAULT_CONFIG = {
    supabaseUrl: localStorage.getItem('chmsu_supabase_url') || 'https://ayjvgmbwhanikoqfkrym.supabase.co',
    supabaseAnonKey: localStorage.getItem('chmsu_supabase_key') || 'sb_publishable_t0m2Uv5Zq7M6R7SGJve47w_8MmLt0p6',
  };

  window.CHMSU_CONFIG = window.CHMSU_CONFIG || DEFAULT_CONFIG;

  const DEMO_KEY = 'chmsu_library_demo_v1';

  const SEED_DEMO = {
    librarian: {
      id: 'lib-001',
      full_name: 'Ana Dela Cruz',
      email: 'ana.delacruz@chmsu.edu.ph',
      role: 'librarian',
      campus: 'Talisay',
    },
    resources: [
      {
        id: 'res-1',
        title: 'Research Methods in Education',
        authors: 'Louis Cohen, Lawrence Manion & Keith Morrison',
        edition_year: '8th ed. · Print book',
        format: 'print',
        subject: 'Education',
        campus: 'Talisay',
        shelf_location: 'Talisay · Education section',
        call_number: 'LB1028 C64 2018',
        total_copies: 5,
        available_copies: 2,
        print_uses: 54,
        digital_uses: 12,
      },
      {
        id: 'res-2',
        title: 'Fundamentals of Nursing',
        authors: 'Barbara Kozier, Glenora Erb & Audrey Berman',
        edition_year: '10th ed. · Print book',
        format: 'print',
        subject: 'Nursing',
        campus: 'Talisay',
        shelf_location: 'Talisay · Health Sciences section',
        call_number: 'RT41 K69 2020',
        total_copies: 3,
        available_copies: 0,
        print_uses: 54,
        digital_uses: 0,
      },
      {
        id: 'res-3',
        title: 'Statistics for Research',
        authors: 'R. Sharma',
        edition_year: 'Study guide · E-book',
        format: 'ebook',
        subject: 'Research',
        campus: 'Talisay',
        shelf_location: 'Digital Repository',
        call_number: 'QA276 S48 2022',
        total_copies: 10,
        available_copies: 10,
        print_uses: 24,
        digital_uses: 24,
      },
      {
        id: 'res-4',
        title: 'Ethics & the Human Condition',
        authors: 'Learning Collection Editorial Board',
        edition_year: '2nd ed. · Print book',
        format: 'print',
        subject: 'General education',
        campus: 'Talisay',
        shelf_location: 'Talisay · Humanities section',
        call_number: 'BJ1012 E84 2021',
        total_copies: 2,
        available_copies: 1,
        print_uses: 30,
        digital_uses: 6,
      },
    ],
    reservations: [
      {
        id: 'rsv-1',
        reference_code: 'RSV-261019-042',
        student_name: 'Maria Santos',
        student_id_num: '2024-01842',
        resource_id: 'res-1',
        resource_title: 'Research Methods in Education',
        resource_meta: '8th ed. · Print book',
        status: 'ready',
        pickup_label: '20 Oct · 4:00 PM',
        updated_label: 'Ready 19 Oct · 9:30 AM',
        created_at: '2026-10-19T09:30:00Z',
      },
      {
        id: 'rsv-2',
        reference_code: 'RSV-261019-039',
        student_name: 'Maria Santos',
        student_id_num: '2024-01842',
        resource_id: 'res-4',
        resource_title: 'Ethics & the Human Condition',
        resource_meta: '2nd ed. · Print book',
        status: 'pending',
        pickup_label: 'Not assigned',
        updated_label: 'Requested 19 Oct · 8:50 AM',
        created_at: '2026-10-19T08:50:00Z',
      },
      {
        id: 'rsv-3',
        reference_code: 'RSV-261019-043',
        student_name: 'Juan Villanueva',
        student_id_num: '2023-00851',
        resource_id: 'res-1',
        resource_title: 'Research Methods in Education',
        resource_meta: '8th ed. · Print book',
        status: 'pending',
        pickup_label: 'Not assigned',
        updated_label: 'Requested 19 Oct · 9:45 AM',
        created_at: '2026-10-19T09:45:00Z',
      },
      {
        id: 'rsv-4',
        reference_code: 'RSV-261019-041',
        student_name: 'Ana Reyes',
        student_id_num: '2024-01126',
        resource_id: 'res-3',
        resource_title: 'Statistics for Research',
        resource_meta: 'Study guide · Print book',
        status: 'approved',
        pickup_label: 'Awaiting preparation',
        updated_label: 'Approved 19 Oct · 9:10 AM',
        created_at: '2026-10-19T09:10:00Z',
      },
      {
        id: 'rsv-5',
        reference_code: 'RSV-261018-038',
        student_name: 'Miguel Bautista',
        student_id_num: '2022-00904',
        resource_id: 'res-1',
        resource_title: 'Research Methods in Education',
        resource_meta: '8th ed. · Print book',
        status: 'completed',
        pickup_label: 'Collected 19 Oct',
        updated_label: 'Checkout recorded · 8:40 AM',
        created_at: '2026-10-18T08:40:00Z',
      },
      {
        id: 'rsv-6',
        reference_code: 'RSV-261018-037',
        student_name: 'Carlo Ramos',
        student_id_num: '2023-01447',
        resource_id: 'res-2',
        resource_title: 'Fundamentals of Nursing',
        resource_meta: '10th ed. · Print book',
        status: 'cancelled',
        pickup_label: '—',
        updated_label: 'Cancelled by student · 18 Oct',
        created_at: '2026-10-18T08:00:00Z',
      },
    ],
    borrowings: [
      {
        id: 'bor-1',
        transaction_code: 'TXN-261014-122',
        student_name: 'Maria Santos',
        student_id_num: '2024-01842',
        resource_title: 'Statistics for Research',
        status: 'borrowed',
        borrowed_at: '14 Oct 2026',
        due_at: '21 Oct 2026',
      },
      {
        id: 'bor-2',
        transaction_code: 'TXN-261010-107',
        student_name: 'Maria Santos',
        student_id_num: '2024-01842',
        resource_title: 'Fundamentals of Nursing',
        status: 'overdue',
        borrowed_at: '10 Oct 2026',
        due_at: '17 Oct 2026',
      },
      {
        id: 'bor-3',
        transaction_code: 'TXN-261001-084',
        student_name: 'Maria Santos',
        student_id_num: '2024-01842',
        resource_title: 'Research Methods in Education',
        status: 'returned',
        borrowed_at: '1 Oct 2026',
        due_at: '8 Oct 2026',
        returned_at: '9 Oct 2026',
      },
    ],
    reports: [
      {
        report_code: 'RPT-261019-007',
        report_type: 'Resource usage',
        generated_by: 'Ana Dela Cruz',
        period_label: '1–19 Oct 2026',
        created_label: '19 Oct · 10:00 AM',
        format: 'CSV / PDF',
      },
      {
        report_code: 'RPT-261019-006',
        report_type: 'Reservation status',
        generated_by: 'Ana Dela Cruz',
        period_label: '1–19 Oct 2026',
        created_label: '19 Oct · 9:45 AM',
        format: 'PDF',
      },
      {
        report_code: 'RPT-261018-005',
        report_type: 'Borrowing summary',
        generated_by: 'Ana Dela Cruz',
        period_label: '1–18 Oct 2026',
        created_label: '18 Oct · 4:30 PM',
        format: 'CSV',
      },
    ],
    timeseries: [
      { label: '1–5 Oct', print: 54, digital: 18 },
      { label: '6–10 Oct', print: 66, digital: 22 },
      { label: '11–15 Oct', print: 74, digital: 28 },
      { label: '16–19 Oct', print: 54, digital: 28 },
    ],
  };

  function getDemoState() {
    const raw = localStorage.getItem(DEMO_KEY);
    if (!raw) {
      localStorage.setItem(DEMO_KEY, JSON.stringify(SEED_DEMO));
      return structuredClone(SEED_DEMO);
    }
    return JSON.parse(raw);
  }

  function saveDemoState(state) {
    localStorage.setItem(DEMO_KEY, JSON.stringify(state));
  }

  function hasSupabase() {
    return Boolean(window.CHMSU_CONFIG.supabaseUrl && window.CHMSU_CONFIG.supabaseAnonKey && window.supabase);
  }

  function getSupabaseClient() {
    if (!hasSupabase()) return null;
    if (!window._sbClient) {
      window._sbClient = window.supabase.createClient(
        window.CHMSU_CONFIG.supabaseUrl,
        window.CHMSU_CONFIG.supabaseAnonKey
      );
    }
    return window._sbClient;
  }

  function showToast(msg) {
    let el = document.getElementById('chmsu-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'chmsu-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.style.display = 'block';
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
      el.style.display = 'none';
    }, 3200);
  }

  function isLiveSession() {
    const raw = localStorage.getItem('chmsu_librarian_session');
    if (!raw || !hasSupabase()) return false;
    try {
      const s = JSON.parse(raw);
      return Boolean(s && s.is_supabase);
    } catch {
      return false;
    }
  }

  const BOOK_CATEGORIES = [
    { name: 'Thesis', color: '#1B4332' },
    { name: 'Education & Teacher Training', color: '#2D6A4F' },
    { name: 'Engineering & Architecture', color: '#345F7D' },
    { name: 'Industrial Technology & Computer Studies', color: '#B08434' },
    { name: 'Arts, Humanities & Social Sciences', color: '#9A5B3C' },
    { name: 'Mathematics & Pure Sciences', color: '#52796F' },
    { name: 'Hospitality & Management', color: '#7D6B44' },
  ];

  function normalizeCategory(subject) {
    const raw = (subject || '').trim();
    const lower = raw.toLowerCase();
    const exact = BOOK_CATEGORIES.find(c => c.name.toLowerCase() === lower);
    if (exact) return exact.name;
    if (lower.includes('thesis') || lower.includes('research')) return 'Thesis';
    if (lower.includes('education') || lower.includes('teaching')) return 'Education & Teacher Training';
    if (lower.includes('engineer') || lower.includes('architect')) return 'Engineering & Architecture';
    if (lower.includes('information') || lower.includes('computer') || lower.includes('industrial') || lower.includes('tech')) {
      return 'Industrial Technology & Computer Studies';
    }
    if (lower.includes('art') || lower.includes('humanit') || lower.includes('social') || lower.includes('english') || lower.includes('psych') || lower.includes('public admin') || lower.includes('general')) {
      return 'Arts, Humanities & Social Sciences';
    }
    if (lower.includes('math') || lower.includes('bio') || lower.includes('chem') || lower.includes('physic') || lower.includes('science') || lower.includes('nursing')) {
      return 'Mathematics & Pure Sciences';
    }
    if (lower.includes('hospitality') || lower.includes('manage') || lower.includes('account') || lower.includes('business') || lower.includes('tourism')) {
      return 'Hospitality & Management';
    }
    return 'Arts, Humanities & Social Sciences';
  }

  const THEME_KEY = 'chmsu_librarian_theme';

  function getDisplayName(user) {
    const raw = (user && user.full_name ? user.full_name : '').trim();
    const email = (user && user.email ? user.email : '').trim().toLowerCase();
    if (!raw || raw.toLowerCase().includes('bmnicor') || email.includes('bmnicor')) {
      return 'Administrator';
    }
    return raw;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const moon = document.getElementById('global-theme-moon');
    const sun = document.getElementById('global-theme-sun');
    if (moon && sun) {
      moon.style.display = theme === 'dark' ? 'none' : 'block';
      sun.style.display = theme === 'dark' ? 'block' : 'none';
    }
  }

  async function loadWorkspaceNotifications(listEl, badgeEl) {
    const items = [];
    if (isLiveSession()) {
      const client = getSupabaseClient();
      const [stuQ, rsvQ, borQ] = await Promise.all([
        client.from('profiles').select('id, full_name, student_id, created_at').eq('role', 'student').order('created_at', { ascending: false }).limit(3),
        client.from('reservations').select('id, reference_code, status, created_at, profiles(full_name), resources(title)').eq('status', 'pending').order('created_at', { ascending: false }).limit(5),
        client.from('borrowings').select('id, transaction_code, status, due_at, profiles(full_name), resources(title)').in('status', ['overdue', 'borrowed']).order('due_at', { ascending: true }).limit(5),
      ]);

      (rsvQ.data || []).forEach(r => {
        items.push({
          kind: 'borrow',
          color: '#B08434',
          title: 'New borrow request',
          desc: `${r.profiles?.full_name || 'Student'} requested "${r.resources?.title || 'Book'}" (${r.reference_code})`,
          href: 'reservations.html',
        });
      });

      (borQ.data || []).filter(b => b.status === 'overdue').forEach(b => {
        items.push({
          kind: 'overdue',
          color: '#C62828',
          title: 'Overdue book return',
          desc: `${b.profiles?.full_name || 'Student'} · "${b.resources?.title || 'Book'}" (${b.transaction_code})`,
          href: 'reservations.html',
        });
      });

      (stuQ.data || []).forEach(s => {
        items.push({
          kind: 'user',
          color: '#1B4332',
          title: 'Registered student',
          desc: `${s.full_name || 'Student'} (${s.student_id || 'New account'})`,
          href: 'dashboard.html',
        });
      });
    } else {
      const state = getDemoState();
      state.reservations.filter(r => r.status === 'pending').forEach(r => {
        items.push({
          kind: 'borrow',
          color: '#B08434',
          title: 'New borrow request',
          desc: `${r.student_name} requested "${r.resource_title}" (${r.reference_code})`,
          href: 'reservations.html',
        });
      });
      state.borrowings.filter(b => b.status === 'overdue').forEach(b => {
        items.push({
          kind: 'overdue',
          color: '#C62828',
          title: 'Overdue book return',
          desc: `${b.student_name} · "${b.resource_title}"`,
          href: 'reservations.html',
        });
      });
      items.push({
        kind: 'user',
        color: '#1B4332',
        title: 'Registered student',
        desc: 'Maria Santos (2024-01842)',
        href: 'dashboard.html',
      });
    }

    if (badgeEl) {
      badgeEl.textContent = items.length;
      badgeEl.style.display = items.length > 0 ? 'inline-flex' : 'none';
    }

    if (listEl) {
      if (items.length === 0) {
        listEl.innerHTML = '<div style="padding:18px;text-align:center;font-size:12px;color:var(--text-muted);">No new alerts right now.</div>';
      } else {
        listEl.innerHTML = items.map(it => `
          <a href="${it.href}" class="notif-item">
            <span class="notif-dot" style="background:${it.color};"></span>
            <div style="min-width:0;">
              <div style="font-size:12px;font-weight:600;color:var(--text-primary);">${it.title}</div>
              <div style="font-size:11px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${it.desc}</div>
            </div>
          </a>
        `).join('');
      }
    }
  }

  function initWorkspaceChrome(user) {
    applyTheme(localStorage.getItem(THEME_KEY) || 'light');

    const displayName = getDisplayName(user);
    const initials = displayName.split(/\s+/).map(p => p[0]).join('').slice(0, 2).toUpperCase() || 'AD';
    const libNameEl = document.getElementById('librarian-name');
    const libInitEl = document.getElementById('librarian-initials');
    const greetEl = document.getElementById('greeting-name');
    if (libNameEl) libNameEl.textContent = displayName;
    if (libInitEl) libInitEl.textContent = initials;
    if (greetEl) greetEl.textContent = displayName;

    const topbarRight = document.querySelector('.topbar-right');
    if (topbarRight && !document.getElementById('global-theme-btn')) {
      const wrap = document.createElement('div');
      wrap.className = 'topbar-actions';
      wrap.innerHTML = `
        <div class="notif-wrap">
          <button id="global-notif-btn" class="btn btn-outline btn-icon" type="button" title="Notifications" aria-label="Notifications">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span id="global-notif-badge" class="notif-badge" style="display:none;">0</span>
          </button>
          <div id="global-notif-popover" class="notif-popover" style="display:none;">
            <div class="notif-popover-header">
              <span>Notifications</span>
              <button type="button" id="global-run-due-btn" class="btn btn-outline btn-sm" style="font-size:11px;padding:4px 8px;">Run due alerts</button>
            </div>
            <div id="global-notif-list" class="notif-list"></div>
          </div>
        </div>
        <button id="global-theme-btn" class="btn btn-outline btn-icon" type="button" title="Toggle light/dark mode" aria-label="Toggle light/dark mode">
          <svg id="global-theme-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
          <svg id="global-theme-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none;">
            <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
        </button>
        <button id="global-logout-btn" class="btn btn-outline btn-sm" type="button">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          Log out
        </button>
      `;
      topbarRight.appendChild(wrap);
      applyTheme(localStorage.getItem(THEME_KEY) || 'light');

      document.getElementById('global-theme-btn').addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });

      document.getElementById('global-logout-btn').addEventListener('click', () => {
        window.ChmsuApi.logout();
      });

      const notifBtn = document.getElementById('global-notif-btn');
      const popover = document.getElementById('global-notif-popover');
      const listEl = document.getElementById('global-notif-list');
      const badgeEl = document.getElementById('global-notif-badge');

      loadWorkspaceNotifications(listEl, badgeEl).catch(() => {});

      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = popover.style.display === 'block';
        popover.style.display = isOpen ? 'none' : 'block';
        if (!isOpen) loadWorkspaceNotifications(listEl, badgeEl).catch(() => {});
      });

      document.addEventListener('click', (e) => {
        if (popover.style.display === 'block' && !wrap.contains(e.target)) {
          popover.style.display = 'none';
        }
      });

      document.getElementById('global-run-due-btn').addEventListener('click', async () => {
        if (isLiveSession()) {
          const client = getSupabaseClient();
          const { data, error } = await client.rpc('generate_due_and_overdue_notifications');
          if (error) {
            showToast(error.message);
            return;
          }
          showToast(`Dispatched ${data || 0} due-soon/overdue notification(s).`);
        } else {
          showToast('Due-date & overdue check completed.');
        }
        loadWorkspaceNotifications(listEl, badgeEl).catch(() => {});
      });
    }
  }

  window.ChmsuApi = {
    BOOK_CATEGORIES,
    normalizeCategory,
    getDisplayName,
    hasSupabase,
    getSupabaseClient,
    isLiveSession,
    getDemoState,
    saveDemoState,
    showToast,
    requireSession() {
      const session = localStorage.getItem('chmsu_librarian_session');
      if (!session) {
        window.location.href = 'librarian.html';
        return null;
      }
      const parsed = JSON.parse(session);
      parsed.full_name = getDisplayName(parsed);
      initWorkspaceChrome(parsed);
      return parsed;
    },
    logout() {
      localStorage.removeItem('chmsu_librarian_session');
      const client = getSupabaseClient();
      if (client) client.auth.signOut();
      window.location.href = 'librarian.html';
    },
  };
})();
