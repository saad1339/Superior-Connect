/* ============================================================
   SUPERIOR CONNECT — ADMIN.JS
   Admin panel: user management, approvals, rejections
   ============================================================ */

'use strict';

let confirmCallback = null;

document.addEventListener('DOMContentLoaded', () => {
  if (!requireAuth()) return;
  if (!requireAdmin()) return;

  setupSidebar();
  populateSidebarUser();
  initAdminPanel();
  setupConfirmModal();
});

function initAdminPanel() {
  renderAdminStats();
  renderPendingTable();
  renderAllUsersTable();
  setupAdminSearch();
}

// ── Stats ─────────────────────────────────────────────────
function renderAdminStats() {
  const stats = DB.getStats();

  animateAdminStat('adminStatTotal',    stats.allRegistered);
  animateAdminStat('adminStatVerified', stats.total);
  animateAdminStat('adminStatPending',  stats.pending);
  animateAdminStat('adminStatRejected', stats.rejected);

  const badge = document.getElementById('pendingBadge');
  if (badge) badge.textContent = stats.pending;
}

function animateAdminStat(id, val) {
  const el = document.getElementById(id);
  if (el) animateCounter(el, val);
}

// ── Pending Table ─────────────────────────────────────────
function renderPendingTable(query = '') {
  const tbody   = document.getElementById('pendingTableBody');
  const empty   = document.getElementById('pendingEmpty');
  const countEl = document.getElementById('pendingCount');

  if (!tbody) return;

  let users = DB.getPendingUsers();
  if (query) {
    const q = query.toLowerCase();
    users = users.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.uid.toLowerCase().includes(q) ||
      u.department.toLowerCase().includes(q)
    );
  }

  if (countEl) countEl.textContent = DB.getPendingUsers().length;

  if (users.length === 0) {
    tbody.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  if (empty) empty.classList.add('hidden');

  tbody.innerHTML = users.map(u => `
    <tr>
      <td><span class="table-name">${sanitize(u.name)}</span></td>
      <td><span class="table-uid">${sanitize(u.uid)}</span></td>
      <td>${sanitize(u.department)}</td>
      <td>${buildCatBadge(u.category)}</td>
      <td>${sanitize(u.role)}</td>
      <td style="font-size:0.78rem">${sanitize(u.contact)}</td>
      <td>
        <div class="table-actions">
          <button class="btn btn-success btn-sm" onclick="handleApprove('${u.uid}')">
            <i class="fas fa-check"></i> Approve
          </button>
          <button class="btn btn-danger btn-sm" onclick="handleReject('${u.uid}')">
            <i class="fas fa-times"></i> Reject
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ── All Users Table ───────────────────────────────────────
function renderAllUsersTable(query = '', statusFilter = '', catFilter = '') {
  const tbody   = document.getElementById('allUsersTableBody');
  const empty   = document.getElementById('allUsersEmpty');
  const countEl = document.getElementById('allMembersCount');

  if (!tbody) return;

  let users = DB.getUsers().filter(u => !u.isAdmin);

  if (query) {
    const q = query.toLowerCase();
    users = users.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.uid.toLowerCase().includes(q) ||
      (u.workplace && u.workplace.toLowerCase().includes(q))
    );
  }

  if (statusFilter) users = users.filter(u => u.status === statusFilter);
  if (catFilter)    users = users.filter(u => u.category === catFilter);

  if (countEl) countEl.textContent = DB.getUsers().filter(u => !u.isAdmin).length;

  if (users.length === 0) {
    tbody.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  if (empty) empty.classList.add('hidden');

  tbody.innerHTML = users.map(u => `
    <tr>
      <td><span class="table-name">${sanitize(u.name)}</span></td>
      <td><span class="table-uid">${sanitize(u.uid)}</span></td>
      <td>${buildCatBadge(u.category)}</td>
      <td>${sanitize(u.role)}</td>
      <td style="font-size:0.8rem">${sanitize(u.workplace)}</td>
      <td>${buildStatusBadge(u.status)}</td>
      <td>
        <div class="table-actions">
          ${u.status !== 'verified'
            ? `<button class="btn btn-success btn-sm" onclick="handleApprove('${u.uid}')" title="Approve"><i class="fas fa-check"></i></button>`
            : ''}
          ${u.status !== 'rejected'
            ? `<button class="btn btn-danger btn-sm" onclick="handleReject('${u.uid}')" title="Reject"><i class="fas fa-ban"></i></button>`
            : ''}
          <button class="btn btn-ghost btn-sm" onclick="handleDeleteConfirm('${u.uid}','${sanitize(u.name)}')" title="Delete">
            <i class="fas fa-trash"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ── Badge Builders ────────────────────────────────────────
function buildStatusBadge(status) {
  const map = {
    verified: `<span class="table-status status-verified"><i class="fas fa-check-circle"></i> Verified</span>`,
    pending:  `<span class="table-status status-pending"><i class="fas fa-clock"></i> Pending</span>`,
    rejected: `<span class="table-status status-rejected"><i class="fas fa-times-circle"></i> Rejected</span>`,
  };
  return map[status] || status;
}

function buildCatBadge(cat) {
  const cfg = getCatConfig(cat);
  return `<span style="display:inline-flex;align-items:center;gap:4px;font-size:0.78rem;color:${cfg.color}">
    <i class="fas ${cfg.icon}"></i> ${sanitize(cat)}
  </span>`;
}

// ── Action Handlers ───────────────────────────────────────
function handleApprove(uid) {
  showConfirm(
    'Approve Member',
    'Are you sure you want to approve this member? They will gain full access to the platform.',
    'fa-user-check',
    'var(--green)',
    () => {
      const success = DB.updateUser(uid, { status: 'verified' });
      if (success) {
        Toast.success('Member approved successfully! ✅');
        refreshAdminPanel();
      } else {
        Toast.error('Failed to approve member. Please try again.');
      }
    }
  );
}

function handleReject(uid) {
  showConfirm(
    'Reject Member',
    'Are you sure you want to reject this member? They will lose access to the platform.',
    'fa-user-xmark',
    'var(--red)',
    () => {
      const success = DB.updateUser(uid, { status: 'rejected' });
      if (success) {
        Toast.warning('Member has been rejected.');
        refreshAdminPanel();
      } else {
        Toast.error('Failed to reject member. Please try again.');
      }
    }
  );
}

function handleDeleteConfirm(uid, name) {
  showConfirm(
    'Delete Member',
    `Are you sure you want to permanently delete "${name}"? This action cannot be undone.`,
    'fa-trash-can',
    'var(--red)',
    () => {
      const success = DB.deleteUser(uid);
      if (success) {
        Toast.success(`Member "${name}" has been permanently deleted.`);
        refreshAdminPanel();
      } else {
        Toast.error('Failed to delete member. Please try again.');
      }
    }
  );
}

// ── Confirm Modal ─────────────────────────────────────────
function setupConfirmModal() {
  const overlay   = document.getElementById('confirmOverlay');
  const cancelBtn = document.getElementById('confirmCancel');
  const okBtn     = document.getElementById('confirmOk');

  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      closeConfirm();
    });
  }

  if (okBtn) {
    okBtn.addEventListener('click', () => {
      if (typeof confirmCallback === 'function') {
        confirmCallback();
      }
      closeConfirm();
    });
  }

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeConfirm();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeConfirm();
  });
}

function showConfirm(title, message, icon, iconColor, callback) {
  const overlay  = document.getElementById('confirmOverlay');
  const titleEl  = document.getElementById('confirmTitle');
  const msgEl    = document.getElementById('confirmMsg');
  const iconEl   = document.getElementById('confirmIcon');

  if (!overlay) return;

  if (titleEl) titleEl.textContent = title;
  if (msgEl)   msgEl.textContent   = message;
  if (iconEl)  iconEl.innerHTML    = `<i class="fas ${icon}" style="color:${iconColor}"></i>`;

  confirmCallback = callback;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeConfirm() {
  const overlay = document.getElementById('confirmOverlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
  confirmCallback = null;
}

// ── Refresh Panel ─────────────────────────────────────────
function refreshAdminPanel() {
  renderAdminStats();
  renderPendingTable(getCurrentPendingQuery());
  renderAllUsersTable(
    getCurrentAllQuery(),
    getCurrentStatusFilter(),
    getCurrentCatFilter()
  );
}

// ── Search / Filter Setup ─────────────────────────────────
function setupAdminSearch() {
  const pendingSearch  = document.getElementById('pendingSearch');
  const allUsersSearch = document.getElementById('allUsersSearch');
  const statusFilter   = document.getElementById('allUsersFilter');
  const catFilter      = document.getElementById('allCatFilter');

  if (pendingSearch) {
    pendingSearch.addEventListener('input', () => {
      renderPendingTable(pendingSearch.value.trim());
    });
  }

  if (allUsersSearch) {
    allUsersSearch.addEventListener('input', () => {
      renderAllUsersTable(
        allUsersSearch.value.trim(),
        statusFilter ? statusFilter.value : '',
        catFilter ? catFilter.value : ''
      );
    });
  }

  if (statusFilter) {
    statusFilter.addEventListener('change', () => {
      renderAllUsersTable(
        allUsersSearch ? allUsersSearch.value.trim() : '',
        statusFilter.value,
        catFilter ? catFilter.value : ''
      );
    });
  }

  if (catFilter) {
    catFilter.addEventListener('change', () => {
      renderAllUsersTable(
        allUsersSearch ? allUsersSearch.value.trim() : '',
        statusFilter ? statusFilter.value : '',
        catFilter.value
      );
    });
  }
}

// ── Query Getters (for refresh) ───────────────────────────
function getCurrentPendingQuery() {
  const el = document.getElementById('pendingSearch');
  return el ? el.value.trim() : '';
}

function getCurrentAllQuery() {
  const el = document.getElementById('allUsersSearch');
  return el ? el.value.trim() : '';
}

function getCurrentStatusFilter() {
  const el = document.getElementById('allUsersFilter');
  return el ? el.value : '';
}

function getCurrentCatFilter() {
  const el = document.getElementById('allCatFilter');
  return el ? el.value : '';
}