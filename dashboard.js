/* ============================================================
   SUPERIOR CONNECT — DASHBOARD.JS
   Dashboard page logic
   ============================================================ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  if (!requireAuth()) return;

  setupSidebar();
  populateSidebarUser();
  initDashboard();
});

function initDashboard() {
  const user  = Session.getUser();
  const stats = DB.getStats();

  // Welcome message
  const welcomeEl = document.getElementById('welcomeMsg');
  if (welcomeEl) {
    const hour = new Date().getHours();
    const greet = hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';
    welcomeEl.textContent = `${greet}, ${user.name.split(' ')[0]}! 👋`;
  }

  // Status badge
  const statusBadge = document.getElementById('statusBadge');
  const statusText  = document.getElementById('statusText');
  if (statusBadge && statusText) {
    const freshUser = DB.findUser(user.uid) || user;
    if (freshUser.status === 'pending') {
      statusBadge.classList.add('pending-status');
      statusText.textContent = 'Pending Verification';
    } else {
      statusText.textContent = 'Verified Member';
    }
  }

  // Animate stat counters
  animateStatCard('statTotal',   stats.total);
  animateStatCard('statHospital',stats.hospital);
  animateStatCard('statIT',      stats.it);
  animateStatCard('statPending', stats.pending);

  // Category counts
  animateStatCard('catHospitalCount', stats.hospital);
  animateStatCard('catITCount',       stats.it);
  animateStatCard('catLawCount',      stats.law);
  animateStatCard('catPoliceCount',   stats.police);
  animateStatCard('catEduCount',      stats.edu);

  // Profile card
  renderProfileCard(user);

  // Recent members
  renderRecentMembers();
}

function animateStatCard(id, value) {
  const el = document.getElementById(id);
  if (el) animateCounter(el, value);
}

function renderProfileCard(user) {
  const card = document.getElementById('myProfileCard');
  if (!card) return;

  const freshUser = DB.findUser(user.uid) || user;
  const catCfg    = getCatConfig(freshUser.category);
  const initials  = freshUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
  const avatarBg  = getAvatarColor(freshUser.name);

  card.innerHTML = `
    <div class="profile-avatar" style="background:${avatarBg}">${initials}</div>
    <div class="profile-details">
      <h2 class="profile-name">${sanitize(freshUser.name)}</h2>
      <p class="profile-uid">${sanitize(freshUser.uid)}</p>
      <div class="profile-meta">
        <span class="meta-item"><i class="fas fa-user-tag"></i> ${sanitize(freshUser.role || 'Member')}</span>
        <span class="meta-item"><i class="${catCfg.icon}" style="color:${catCfg.color}"></i> ${sanitize(freshUser.category)}</span>
        <span class="meta-item"><i class="fas fa-building-columns"></i> ${sanitize(freshUser.department)}</span>
        <span class="meta-item"><i class="fas fa-briefcase"></i> ${sanitize(freshUser.workplace)}</span>
      </div>
    </div>
    <div class="profile-status">
      ${freshUser.status === 'verified'
        ? `<span class="verified-badge"><i class="fas fa-check-circle"></i> Verified</span>`
        : `<span class="verified-badge pending-badge"><i class="fas fa-clock"></i> Pending</span>`
      }
      <small style="color:var(--text-muted);font-size:0.7rem;margin-top:6px">Joined ${formatDate(freshUser.joinDate)}</small>
    </div>
  `;
}

function renderRecentMembers() {
  const container = document.getElementById('recentMembers');
  if (!container) return;

  const members = DB.getVerifiedUsers()
    .sort((a,b) => new Date(b.joinDate) - new Date(a.joinDate))
    .slice(0, 6);

  if (members.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:0.875rem">No verified members yet.</p>';
    return;
  }

  container.innerHTML = members.map(m => buildMemberCard(m, true)).join('');
}

function buildMemberCard(member, mini = false) {
  const initials = member.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
  const avatarBg = getAvatarColor(member.name);
  const catCfg   = getCatConfig(member.category);

  return `
    <div class="member-card glass-card">
      <div class="member-avatar">
        <div class="member-avatar-initials" style="background:${avatarBg}">${initials}</div>
        <div class="verified-ring"></div>
      </div>
      <span class="member-name">${sanitize(member.name)}</span>
      <span class="member-uid">${sanitize(member.uid)}</span>
      <span class="member-role">${sanitize(member.role)}</span>
      <span class="member-workplace">
        <i class="fas fa-briefcase" style="font-size:0.7rem;color:${catCfg.color}"></i>
        ${sanitize(member.workplace)}
      </span>
      <span class="verified-badge"><i class="fas fa-check-circle"></i> Verified</span>
    </div>
  `;
}