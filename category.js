/* ============================================================
   SUPERIOR CONNECT — CATEGORY.JS
   Category page: member listing, search, filter, modal
   ============================================================ */

'use strict';

let allMembers    = [];
let filteredMembers = [];

document.addEventListener('DOMContentLoaded', () => {
  if (!requireAuth()) return;

  setupSidebar();
  populateSidebarUser();
  highlightActiveLink();
  initCategoryPage();
});

function highlightActiveLink() {
  const params = new URLSearchParams(window.location.search);
  const cat    = params.get('cat') || '';
  const links  = document.querySelectorAll('.sidebar-link[data-cat]');
  links.forEach(l => {
    if (decodeURIComponent(l.dataset.cat) === decodeURIComponent(cat)) {
      l.classList.add('active');
    }
  });
}

function initCategoryPage() {
  const params = new URLSearchParams(window.location.search);
  const cat    = decodeURIComponent(params.get('cat') || 'all');

  updatePageHeader(cat);
  loadMembers(cat);
  setupSearch();
  setupModal();
}

function updatePageHeader(cat) {
  const catCfg     = getCatConfig(cat);
  const titleEl    = document.getElementById('catTitle');
  const subtitleEl = document.getElementById('catSubtitle');
  const iconEl     = document.getElementById('cphIcon');
  const topTitle   = document.getElementById('topbarTitle');

  const catLabels = {
    'Hospital':     'Healthcare Professionals Network',
    'IT Companies': 'Technology Professionals Network',
    'Law & Courts': 'Legal Professionals Network',
    'Police':       'Law Enforcement Network',
    'Education':    'Academic Professionals Network',
    'all':          'All Verified Members',
  };

  if (titleEl)    titleEl.textContent    = cat === 'all' ? 'All Members' : cat;
  if (subtitleEl) subtitleEl.textContent = catLabels[cat] || 'Professional Network';
  if (topTitle)   topTitle.textContent   = cat === 'all' ? 'All Members' : cat;

  if (iconEl) {
    iconEl.innerHTML = `<i class="fas ${cat === 'all' ? 'fa-users' : catCfg.icon}"></i>`;
    iconEl.style.background = cat === 'all'
      ? 'rgba(59,130,246,0.15)' : `rgba(var(--icon-color), 0.15)`;
    iconEl.style.color = cat === 'all' ? 'var(--blue)' : catCfg.color;
    iconEl.style.background = `rgba(0,0,0,0.2)`;
    iconEl.style.border = `1px solid ${catCfg.color}40`;
  }
}

function loadMembers(cat) {
  allMembers = cat === 'all'
    ? DB.getVerifiedUsers()
    : DB.getUsersByCategory(cat);

  filteredMembers = [...allMembers];

  const countEl = document.getElementById('memberCount');
  if (countEl) animateCounter(countEl, allMembers.length);

  renderMembers(filteredMembers);
}

function renderMembers(members) {
  const grid     = document.getElementById('membersGrid');
  const empty    = document.getElementById('emptyState');
  if (!grid) return;

  if (members.length === 0) {
    grid.innerHTML = '';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  if (empty) empty.classList.add('hidden');

  grid.innerHTML = members.map((m, i) => buildMemberCardFull(m, i)).join('');

  // Attach click events
  grid.querySelectorAll('.member-card').forEach((card, i) => {
    card.addEventListener('click', () => openMemberModal(members[i]));
  });
}

function buildMemberCardFull(member, index) {
  const initials = member.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
  const avatarBg = getAvatarColor(member.name);
  const catCfg   = getCatConfig(member.category);
  const delay    = (index % 6) * 0.05;

  return `
    <div class="member-card glass-card animate-in" style="animation-delay:${delay}s;cursor:pointer">
      <div class="member-avatar">
        <div class="member-avatar-initials" style="background:${avatarBg}">${initials}</div>
        <div class="verified-ring"></div>
      </div>
      <span class="member-name">${sanitize(member.name)}</span>
      <span class="member-uid">${sanitize(member.uid)}</span>
      <span class="member-role">${sanitize(member.role)}</span>
      <span class="member-workplace">
        <i class="fas fa-building" style="font-size:0.7rem;color:${catCfg.color}"></i>
        ${sanitize(member.workplace)}
      </span>
      <span class="member-workplace">
        <i class="fas ${catCfg.icon}" style="font-size:0.7rem;color:${catCfg.color}"></i>
        ${sanitize(member.category)}
      </span>
      <span class="verified-badge" style="margin-top:4px">
        <i class="fas fa-check-circle"></i> Verified
      </span>
      <button class="btn btn-ghost btn-sm member-contact-btn">
        <i class="fas fa-paper-plane"></i> Connect
      </button>
    </div>
  `;
}

function setupSearch() {
  const searchInput = document.getElementById('memberSearch');
  const clearBtn    = document.getElementById('clearSearch');
  const roleFilter  = document.getElementById('roleFilter');

  if (!searchInput) return;

  const doFilter = () => {
    const query = searchInput.value.toLowerCase().trim();
    const role  = roleFilter ? roleFilter.value : '';

    filteredMembers = allMembers.filter(m => {
      const matchQuery = !query || [m.name, m.uid, m.workplace, m.department, m.role, m.category]
        .some(f => f && f.toLowerCase().includes(query));
      const matchRole = !role || m.role === role;
      return matchQuery && matchRole;
    });

    if (clearBtn) clearBtn.style.display = query ? 'block' : 'none';
    renderMembers(filteredMembers);

    // Update member count display
    const countEl = document.getElementById('memberCount');
    if (countEl) countEl.textContent = filteredMembers.length;
  };

  searchInput.addEventListener('input', doFilter);
  if (roleFilter)  roleFilter.addEventListener('change', doFilter);
  if (clearBtn) clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    doFilter();
  });
}

function setupModal() {
  const overlay  = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay)  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function openMemberModal(member) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  if (!overlay || !content) return;

  const initials = member.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
  const avatarBg = getAvatarColor(member.name);
  const catCfg   = getCatConfig(member.category);

  content.innerHTML = `
    <div class="modal-avatar" style="background:${avatarBg}">${initials}</div>
    <h2 class="modal-name">${sanitize(member.name)}</h2>
    <span class="modal-uid">${sanitize(member.uid)}</span>
    <span class="verified-badge" style="margin:4px 0 8px">
      <i class="fas fa-check-circle"></i> Verified Member
    </span>
    <div class="modal-info-grid">
      <div class="modal-info-item">
        <label>Role</label>
        <span>${sanitize(member.role)}</span>
      </div>
      <div class="modal-info-item">
        <label>Category</label>
        <span><i class="fas ${catCfg.icon}" style="color:${catCfg.color};margin-right:4px"></i>${sanitize(member.category)}</span>
      </div>
      <div class="modal-info-item">
        <label>Department</label>
        <span>${sanitize(member.department)}</span>
      </div>
      <div class="modal-info-item">
        <label>Workplace</label>
        <span>${sanitize(member.workplace)}</span>
      </div>
      <div class="modal-info-item">
        <label>Contact</label>
        <span>${sanitize(member.contact)}</span>
      </div>
      <div class="modal-info-item">
        <label>Joined</label>
        <span>${formatDate(member.joinDate)}</span>
      </div>
    </div>
    <button class="btn btn-primary btn-glow" onclick="handleConnect('${sanitize(member.name)}')">
      <i class="fas fa-user-plus"></i> Connect with ${sanitize(member.name.split(' ')[0])}
    </button>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function handleConnect(name) {
  Toast.success(`Connection request sent to ${name}! 🤝`);
  closeModal();
}