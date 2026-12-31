/**
 * SunnyCare Archive Engine (Modular for 10+ Sessions)
 * Thêm phiên mới: chỉ cần thêm 1 object vào SESSIONS_CONFIG và tạo file partials/<id>.html
 */

const SESSIONS_CONFIG = [
  {
    id: 'letter1',
    shortLabel: '1. Thư Sau Phiên 1',
    badge: 'Phiên 1 · 5 Trang',
    title: 'Thư Sau Phiên 1',
    summary: 'Giành lại quyền kiểm soát, phân tích mâu thuẫn Maslow (thân thể vs. thể hiện bản thân) và bộ lọc khoảng dừng.',
    accent: 'teal',
  },
  {
    id: 'letter-client',
    shortLabel: '2. Tâm Thư 10 Trang',
    badge: 'Tâm Thư · 10 Trang',
    title: 'Tâm Thư Của Phương',
    summary: 'Toàn văn lá thư cầu cứu tâm hồn, những giọt nước mắt và sự trung thực dũng cảm trước phiên chuyển hóa.',
    accent: 'orange',
  },
  {
    id: 'letter2',
    shortLabel: '3. Thư Sau Phiên 2',
    badge: 'Phiên 2 · The Shadow',
    title: 'Thư Sau Phiên 2',
    summary: 'Chạm vào Cái bóng (The Shadow), giải mã biểu tượng con gián và 3 bài tập tự chữa lành.',
    accent: 'teal',
  },
  {
    id: 'letter3',
    shortLabel: '4. Thư Sau Phiên 3',
    badge: 'Phiên 3 · Thức Tỉnh',
    title: 'Thư Sau Phiên 3',
    summary: 'Tháo áo giáp, nhận diện Chuyển di Người cha, định hướng Master Sales và 10 thói quen vi mô.',
    accent: 'teal',
  },
  {
    id: 'letter4',
    shortLabel: '5. Thư Sau Phiên 4',
    badge: 'Phiên 4 · Chuyển Hóa',
    title: 'Thư Sau Phiên 4',
    summary: 'Ghi nhận thành tựu đối tác tiềm năng, lắng nghe bình an, chấp nhận cô đơn & quyền được sai.',
    accent: 'teal',
  },
  {
    id: 'letter5',
    shortLabel: '6. Thư Cuối Năm 31/12 (Mới)',
    badge: '31/12/2026 · Mới Nhất',
    title: 'Thư Cuối Năm 2026',
    summary: 'Hồi đáp thư cuối năm, khen ngợi bản thảo Gã trọc đầu & LinkedIn, 3 bài tập chào năm 2027.',
    accent: 'teal',
    isLatest: true,
  },
];

const PLANS_CONFIG = [
  { id: 'session4', label: 'Kế Hoạch Phiên 4 (Đã xong)' },
  { id: 'session5', label: 'Kế Hoạch Phiên 5 (Mới)', isLatest: true },
];

const loadedPanes = new Set(['home']);
let treeOpen = true;
let sidebarExpanded = true;

function getLatestSession() {
  return SESSIONS_CONFIG.find(s => s.isLatest) || SESSIONS_CONFIG[SESSIONS_CONFIG.length - 1];
}

function renderDynamicNavigation() {
  // 1. Sidebar Tree Branches
  const branchesEl = document.getElementById('tree-branches');
  const countEl = document.getElementById('letter-count-badge');
  if (countEl) countEl.textContent = `${SESSIONS_CONFIG.length} thư`;

  if (branchesEl) {
    branchesEl.innerHTML = SESSIONS_CONFIG.map(s => {
      const dotOrIcon = s.isLatest
        ? `<span class="w-2 h-2 rounded-full bg-[#ff9500] animate-pulse flex-shrink-0"></span>`
        : `<svg class="w-4 h-4 flex-shrink-0 ${s.accent === 'orange' ? 'text-[#ff9500]' : 'text-[#1992b0]'}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`;
      return `
        <div class="relative">
          <span class="absolute -left-[18px] top-1/2 w-3 h-0.5 ${s.isLatest ? 'bg-[#1992b0]' : 'bg-slate-300'}"></span>
          <button onclick="switchTab('${s.id}')" class="sidebar-btn w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#1992b0] hover:bg-slate-50 transition-colors" data-target="${s.id}">
            ${dotOrIcon}
            <span class="sidebar-text truncate">${s.shortLabel}</span>
          </button>
        </div>
      `;
    }).join('');
  }

  // 2. Navbar Dropdown for All Letters (scales cleanly to 10-20+ sessions)
  const navSelect = document.getElementById('nav-letter-select');
  if (navSelect) {
    navSelect.innerHTML = `<option value="">Chọn thư (${SESSIONS_CONFIG.length})</option>` +
      SESSIONS_CONFIG.map(s => `<option value="${s.id}">${s.shortLabel}</option>`).join('');
  }

  // 3. Home Cards Grid
  const gridEl = document.getElementById('home-cards-grid');
  if (gridEl) {
    gridEl.innerHTML = SESSIONS_CONFIG.map(s => {
      const badgeClass = s.accent === 'orange'
        ? 'bg-amber-50 text-[#ff9500]'
        : (s.isLatest ? 'bg-[#1992b0] text-white' : 'bg-sunny-light text-[#1992b0]');
      const btnClass = s.accent === 'orange'
        ? 'text-[#ff9500] hover:text-amber-600'
        : 'text-[#1992b0] hover:text-sunny-dark';
      return `
        <div class="bg-white rounded-2xl border ${s.isLatest ? 'border-[#1992b0]/50 ring-1 ring-[#1992b0]/20' : 'border-slate-200'} p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
          <div>
            <span class="inline-block px-2.5 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider ${badgeClass} mb-3">
              ${s.badge}
            </span>
            <h3 class="font-serif font-bold text-lg text-slate-800 mb-2">${s.title}</h3>
            <p class="text-slate-600 text-sm leading-relaxed mb-4">${s.summary}</p>
          </div>
          <button onclick="switchTab('${s.id}')" class="inline-flex items-center text-sm font-bold ${btnClass}">
            Đọc toàn văn thư &rarr;
          </button>
        </div>
      `;
    }).join('');
  }
}

async function ensurePartialLoaded(tabId) {
  if (loadedPanes.has(tabId) || document.getElementById(tabId)) {
    loadedPanes.add(tabId);
    return true;
  }
  const container = document.getElementById('dynamic-panes');
  if (!container) return false;

  try {
    const res = await fetch(`partials/${tabId}.html`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    const temp = document.createElement('div');
    temp.innerHTML = html.trim();
    while (temp.firstChild) {
      container.appendChild(temp.firstChild);
    }
    loadedPanes.add(tabId);

    // Hydrate interactive states if present
    if (tabId === 'letter3') loadP3Checklist();
    if (tabId === 'practice') {
      loadArchiveChecklist();
      loadP4Journal();
    }
    return true;
  } catch (err) {
    console.error('Không thể tải nội dung:', tabId, err);
    return false;
  }
}

async function switchTab(tabId) {
  if (!tabId) return;
  await ensurePartialLoaded(tabId);

  document.querySelectorAll('.tab-pane').forEach(el => {
    el.classList.remove('active');
    el.style.display = 'none';
  });

  const targetPane = document.getElementById(tabId);
  if (targetPane) {
    targetPane.classList.add('active');
    targetPane.style.display = 'block';
  }

  // Update Navbar pills
  document.querySelectorAll('.nav-pill').forEach(btn => {
    btn.classList.remove('text-[#1992b0]', 'bg-sunny-light', 'font-bold', 'text-[#ff9500]', 'bg-amber-50', 'text-purple-600', 'bg-purple-50');
    btn.classList.add('text-slate-600');
  });
  const activeNavPill = document.querySelector(`.nav-pill[data-target="${tabId}"]`);
  if (activeNavPill) {
    activeNavPill.classList.remove('text-slate-600');
    if (tabId === 'session5' || tabId === 'session4') {
      activeNavPill.classList.add('text-purple-600', 'bg-purple-50', 'font-bold');
    } else {
      activeNavPill.classList.add('text-[#1992b0]', 'bg-sunny-light', 'font-bold');
    }
  }

  // Sync select dropdown if letter selected
  const navSelect = document.getElementById('nav-letter-select');
  if (navSelect) {
    navSelect.value = SESSIONS_CONFIG.some(s => s.id === tabId) ? tabId : '';
  }

  // Update Sidebar buttons
  document.querySelectorAll('.sidebar-btn').forEach(btn => {
    btn.classList.remove('text-[#1992b0]', 'bg-sunny-light', 'text-[#ff9500]', 'bg-amber-50', 'text-purple-600', 'bg-purple-50', 'text-emerald-600', 'bg-emerald-50', 'font-bold');
    btn.classList.add('text-slate-600');
  });
  const activeSidebarBtn = document.querySelector(`.sidebar-btn[data-target="${tabId}"]`);
  if (activeSidebarBtn) {
    activeSidebarBtn.classList.remove('text-slate-600');
    if (tabId === 'letter-client') {
      activeSidebarBtn.classList.add('text-[#ff9500]', 'bg-amber-50', 'font-bold');
    } else if (tabId === 'session5' || tabId === 'session4') {
      activeSidebarBtn.classList.add('text-purple-600', 'bg-purple-50', 'font-bold');
    } else if (tabId === 'practice') {
      activeSidebarBtn.classList.add('text-emerald-600', 'bg-emerald-50', 'font-bold');
    } else {
      activeSidebarBtn.classList.add('text-[#1992b0]', 'bg-sunny-light', 'font-bold');
    }
    if (SESSIONS_CONFIG.some(s => s.id === tabId)) {
      openLetterTree();
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleLetterTree() {
  const branches = document.getElementById('tree-branches');
  const chevron = document.getElementById('tree-chevron');
  treeOpen = !treeOpen;
  if (branches) branches.classList.toggle('hidden', !treeOpen);
  if (chevron) chevron.classList.toggle('rotate-90', treeOpen);
}

function openLetterTree() {
  const branches = document.getElementById('tree-branches');
  const chevron = document.getElementById('tree-chevron');
  treeOpen = true;
  if (branches) branches.classList.remove('hidden');
  if (chevron) chevron.classList.add('rotate-90');
}

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const contentArea = document.getElementById('content-area');
  const sidebarIcon = document.getElementById('sidebar-icon');
  const sidebarTexts = document.querySelectorAll('.sidebar-text');
  const branches = document.getElementById('tree-branches');

  sidebarExpanded = !sidebarExpanded;
  if (!sidebarExpanded) {
    sidebar.classList.replace('w-64', 'w-16');
    contentArea.classList.replace('ml-64', 'ml-16');
    sidebarIcon.classList.add('rotate-180');
    sidebarTexts.forEach(el => el.classList.add('hidden'));
    if (branches) branches.classList.add('hidden');
  } else {
    sidebar.classList.replace('w-16', 'w-64');
    contentArea.classList.replace('ml-16', 'ml-64');
    sidebarIcon.classList.remove('rotate-180');
    sidebarTexts.forEach(el => el.classList.remove('hidden'));
    if (branches && treeOpen) branches.classList.remove('hidden');
  }
}

// --- CHECKLISTS & JOURNALS (LOCALSTORAGE) ---
const p3ChecklistIds = Array.from({ length: 10 }, (_, i) => `chk_p3_${i + 1}`);

function updateP3Checklist() {
  const state = {};
  let checkedCount = 0;
  p3ChecklistIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      state[id] = el.checked;
      if (el.checked) checkedCount++;
    }
  });
  localStorage.setItem('hp_session3_checklist', JSON.stringify(state));
  const percent = Math.round((checkedCount / p3ChecklistIds.length) * 100);
  const bar = document.getElementById('p3-progress-bar');
  const text = document.getElementById('p3-progress-text');
  const status = document.getElementById('p3-save-status');
  if (bar) bar.style.width = percent + '%';
  if (text) text.textContent = `${percent}% (${checkedCount}/${p3ChecklistIds.length} việc)`;
  if (status) status.textContent = `✓ Đã tự động lưu lúc ${new Date().toLocaleTimeString('vi-VN')} (${checkedCount}/${p3ChecklistIds.length} việc)`;
}

function loadP3Checklist() {
  const saved = localStorage.getItem('hp_session3_checklist');
  if (saved) {
    try {
      const state = JSON.parse(saved);
      p3ChecklistIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && state[id] !== undefined) el.checked = !!state[id];
      });
    } catch (e) {}
  }
  updateP3Checklist();
}

function resetSession3Checklist() {
  if (confirm('Em có muốn đặt lại checklist để bắt đầu một ngày mới thật nhẹ nhõm không?')) {
    p3ChecklistIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.checked = false;
    });
    localStorage.removeItem('hp_session3_checklist');
    updateP3Checklist();
  }
}

function saveChecklist() {
  const state = {};
  ['chk1', 'chk2', 'chk3', 'chk4', 'chk5', 'chk6'].forEach(id => {
    const el = document.getElementById(id);
    if (el) state[id] = el.checked;
  });
  localStorage.setItem('hp_archive_checklist', JSON.stringify(state));
  const status = document.getElementById('save-status');
  if (status) status.textContent = '✓ Đã lưu lúc ' + new Date().toLocaleTimeString('vi-VN');
}

function loadArchiveChecklist() {
  const saved = localStorage.getItem('hp_archive_checklist');
  if (saved) {
    try {
      const state = JSON.parse(saved);
      ['chk1', 'chk2', 'chk3', 'chk4', 'chk5', 'chk6'].forEach(id => {
        const el = document.getElementById(id);
        if (el && state[id]) el.checked = true;
      });
    } catch (e) {}
  }
}

function saveP4Journal() {
  const data = {
    solitude: document.getElementById('p4_solitude')?.value || '',
    allowMistake: document.getElementById('p4_allow_mistake')?.value || '',
    lifeGoals: document.getElementById('p4_life_goals')?.value || '',
  };
  localStorage.setItem('hp_session4_journal', JSON.stringify(data));
  const status = document.getElementById('p4-save-status');
  if (status) status.textContent = '✓ Đã lưu lúc ' + new Date().toLocaleTimeString('vi-VN');
}

function loadP4Journal() {
  const saved = localStorage.getItem('hp_session4_journal');
  if (!saved) return;
  try {
    const data = JSON.parse(saved);
    if (document.getElementById('p4_solitude')) document.getElementById('p4_solitude').value = data.solitude || '';
    if (document.getElementById('p4_allow_mistake')) document.getElementById('p4_allow_mistake').value = data.allowMistake || '';
    if (document.getElementById('p4_life_goals')) document.getElementById('p4_life_goals').value = data.lifeGoals || '';
  } catch (e) {}
}

// --- PASSWORD GATE (huyenphuong2027) ---
function unlockArchive(e) {
  if (e) e.preventDefault();
  const input = document.getElementById('auth-password');
  const errorBox = document.getElementById('auth-error');
  const gate = document.getElementById('auth-gate');
  if (!input || !gate) return;

  if (input.value.trim() === 'huyenphuong2027') {
    sessionStorage.setItem('hp_auth_2027', 'true');
    gate.classList.add('hidden');
    if (errorBox) errorBox.classList.add('hidden');
  } else {
    if (errorBox) errorBox.classList.remove('hidden');
    input.value = '';
    input.focus();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('hp_auth_2027') === 'true') {
    const gate = document.getElementById('auth-gate');
    if (gate) gate.classList.add('hidden');
  }
  renderDynamicNavigation();
  const latest = getLatestSession();
  const hashId = window.location.hash ? window.location.hash.substring(1) : '';
  const initialTab = hashId || (latest ? latest.id : 'home');
  switchTab(initialTab);

  if (window.innerWidth < 768) {
    toggleSidebar();
  }
});
