/* ============================================================
   SUPERIOR CONNECT — UTILS.JS
   Helper functions, localStorage management, database system
   Complete & Fixed Version
   ============================================================ */

'use strict';

// ── Storage Keys ──────────────────────────────────────────
var STORAGE_KEYS = {
  USERS: 'sc_users',
  CURRENT_USER: 'sc_current_user',
  REMEMBER: 'sc_remember'
};

// ── Default Admin Account ─────────────────────────────────
var DEFAULT_ADMIN = {
  uid: 'ADMIN-001',
  name: 'Administrator',
  password: 'admin123',
  role: 'Admin',
  category: 'Admin',
  department: 'Administration',
  workplace: 'Superior University',
  contact: 'admin@superior.edu.pk',
  status: 'verified',
  isAdmin: true,
  joinDate: '2025-01-01'
};

// ── Sample Seed Users ─────────────────────────────────────
var SEED_USERS = [
  {
    uid: 'SUP-2019-CS-001',
    name: 'Dr. Ayesha Siddiqui',
    password: 'pass1234',
    role: 'Alumni',
    category: 'Hospital',
    department: 'Computer Science',
    workplace: 'Shaukat Khanum Hospital',
    contact: 'ayesha@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-01'
  },
  {
    uid: 'SUP-2020-CS-002',
    name: 'Ali Raza Khan',
    password: 'pass1234',
    role: 'Alumni',
    category: 'IT Companies',
    department: 'Software Engineering',
    workplace: 'Systems Ltd',
    contact: 'ali@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-02'
  },
  {
    uid: 'SUP-2021-LW-001',
    name: 'Fatima Malik',
    password: 'pass1234',
    role: 'Alumni',
    category: 'Law & Courts',
    department: 'Law',
    workplace: 'Lahore High Court',
    contact: 'fatima@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-03'
  },
  {
    uid: 'SUP-2018-CS-003',
    name: 'Hassan Tariq',
    password: 'pass1234',
    role: 'Teacher',
    category: 'Education',
    department: 'Business Administration',
    workplace: 'Superior University',
    contact: 'hassan@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-04'
  },
  {
    uid: 'SUP-2022-CS-004',
    name: 'Zara Ahmed',
    password: 'pass1234',
    role: 'Student',
    category: 'IT Companies',
    department: 'Data Science',
    workplace: 'Arbisoft',
    contact: 'zara@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-05'
  },
  {
    uid: 'SUP-2017-MD-001',
    name: 'Dr. Omar Sheikh',
    password: 'pass1234',
    role: 'Alumni',
    category: 'Hospital',
    department: 'Medicine',
    workplace: 'Services Hospital',
    contact: 'omar@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-06'
  },
  {
    uid: 'SUP-2020-LW-002',
    name: 'Sara Baig',
    password: 'pass1234',
    role: 'Alumni',
    category: 'Police',
    department: 'Criminology',
    workplace: 'Lahore Police',
    contact: 'sara@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-07'
  },
  {
    uid: 'SUP-2021-CS-005',
    name: 'Bilal Chaudhry',
    password: 'pass1234',
    role: 'Student',
    category: 'IT Companies',
    department: 'Cyber Security',
    workplace: 'NetSol Technologies',
    contact: 'bilal@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-08'
  },
  {
    uid: 'SUP-2019-ED-001',
    name: 'Prof. Nadia Hussain',
    password: 'pass1234',
    role: 'Teacher',
    category: 'Education',
    department: 'Education',
    workplace: 'Superior University',
    contact: 'nadia@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-09'
  },
  {
    uid: 'SUP-2023-CS-006',
    name: 'Kamran Iqbal',
    password: 'pass1234',
    role: 'Student',
    category: 'Hospital',
    department: 'Biotechnology',
    workplace: 'Hameed Latif Hospital',
    contact: 'kamran@superior.edu.pk',
    status: 'pending',
    isAdmin: false,
    joinDate: '2025-06-10'
  },
  {
    uid: 'SUP-2022-LW-003',
    name: 'Hina Javed',
    password: 'pass1234',
    role: 'Student',
    category: 'Law & Courts',
    department: 'Law',
    workplace: 'District Court',
    contact: 'hina@superior.edu.pk',
    status: 'pending',
    isAdmin: false,
    joinDate: '2025-06-11'
  },
  {
    uid: 'SUP-2021-PL-001',
    name: 'Capt. Adeel Nawaz',
    password: 'pass1234',
    role: 'Alumni',
    category: 'Police',
    department: 'Criminology',
    workplace: 'FIA',
    contact: 'adeel@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-12'
  },
  {
    uid: 'SUP-2020-ED-002',
    name: 'Dr. Tahira Begum',
    password: 'pass1234',
    role: 'Teacher',
    category: 'Education',
    department: 'Physics',
    workplace: 'Superior University',
    contact: 'tahira@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-13'
  },
  {
    uid: 'SUP-2018-IT-001',
    name: 'Usman Ghani',
    password: 'pass1234',
    role: 'Alumni',
    category: 'IT Companies',
    department: 'Computer Science',
    workplace: 'Devsinc',
    contact: 'usman@superior.edu.pk',
    status: 'verified',
    isAdmin: false,
    joinDate: '2025-06-14'
  },
  {
    uid: 'SUP-2023-MD-002',
    name: 'Rabia Ansari',
    password: 'pass1234',
    role: 'Student',
    category: 'Hospital',
    department: 'Nursing',
    workplace: 'Jinnah Hospital',
    contact: 'rabia@superior.edu.pk',
    status: 'pending',
    isAdmin: false,
    joinDate: '2025-06-15'
  }
];

// ── Storage Helper Object ─────────────────────────────────
var Storage = {
  get: function(key) {
    try {
      var val = localStorage.getItem(key);
      if (val === null || val === undefined) return null;
      return JSON.parse(val);
    } catch (e) {
      console.error('Storage.get error:', e);
      return null;
    }
  },

  set: function(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Storage.set error:', e);
      return false;
    }
  },

  remove: function(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error('Storage.remove error:', e);
    }
  },

  clear: function() {
    try {
      localStorage.clear();
    } catch (e) {
      console.error('Storage.clear error:', e);
    }
  }
};

// ── Database Object ───────────────────────────────────────
var DB = {
  // Initialize database - ensures admin and seed data exist
  init: function() {
    var existing = Storage.get(STORAGE_KEYS.USERS);

    // If no data or invalid data, create fresh
    if (!existing || !Array.isArray(existing) || existing.length === 0) {
      var freshData = [DEFAULT_ADMIN].concat(SEED_USERS);
      Storage.set(STORAGE_KEYS.USERS, freshData);
      console.log('[DB] Initialized fresh database with ' + freshData.length + ' users');
      return;
    }

    // Ensure admin always exists
    var adminExists = false;
    for (var i = 0; i < existing.length; i++) {
      if (existing[i].uid === 'ADMIN-001') {
        // Also ensure admin password is correct
        existing[i].password = 'admin123';
        existing[i].isAdmin = true;
        existing[i].status = 'verified';
        adminExists = true;
        break;
      }
    }

    if (!adminExists) {
      existing.unshift(DEFAULT_ADMIN);
      console.log('[DB] Admin was missing - re-added');
    }

    Storage.set(STORAGE_KEYS.USERS, existing);
    console.log('[DB] Database ready. Total users: ' + existing.length);
  },

  // Get all users
  getUsers: function() {
    var users = Storage.get(STORAGE_KEYS.USERS);
    if (!users || !Array.isArray(users)) {
      this.init();
      return Storage.get(STORAGE_KEYS.USERS) || [];
    }
    return users;
  },

  // Save all users
  saveUsers: function(users) {
    if (!Array.isArray(users)) return false;
    return Storage.set(STORAGE_KEYS.USERS, users);
  },

  // Find user by UID (case-insensitive)
  findUser: function(uid) {
    if (!uid) return null;
    var users = this.getUsers();
    var searchUID = uid.toUpperCase().trim();

    for (var i = 0; i < users.length; i++) {
      if (users[i].uid && users[i].uid.toUpperCase().trim() === searchUID) {
        return users[i];
      }
    }
    return null;
  },

  // Alias for findUser
  findUserByUID: function(uid) {
    return this.findUser(uid);
  },

  // Add a new user
  addUser: function(userData) {
    if (!userData || !userData.uid) return false;

    var users = this.getUsers();

    // Check if UID already exists
    var exists = this.findUser(userData.uid);
    if (exists) {
      console.warn('[DB] User already exists:', userData.uid);
      return false;
    }

    users.push(userData);
    var saved = this.saveUsers(users);
    if (saved) {
      console.log('[DB] User added:', userData.uid, userData.name);
    }
    return saved;
  },

  // Update an existing user
  updateUser: function(uid, updates) {
    if (!uid || !updates) return false;

    var users = this.getUsers();
    var searchUID = uid.toUpperCase().trim();
    var found = false;

    for (var i = 0; i < users.length; i++) {
      if (users[i].uid && users[i].uid.toUpperCase().trim() === searchUID) {
        // Merge updates
        var keys = Object.keys(updates);
        for (var k = 0; k < keys.length; k++) {
          users[i][keys[k]] = updates[keys[k]];
        }
        found = true;
        console.log('[DB] User updated:', uid, updates);
        break;
      }
    }

    if (!found) {
      console.warn('[DB] User not found for update:', uid);
      return false;
    }

    return this.saveUsers(users);
  },

  // Delete a user
  deleteUser: function(uid) {
    if (!uid) return false;

    var users = this.getUsers();
    var searchUID = uid.toUpperCase().trim();
    var newUsers = [];

    for (var i = 0; i < users.length; i++) {
      if (users[i].uid && users[i].uid.toUpperCase().trim() !== searchUID) {
        newUsers.push(users[i]);
      }
    }

    if (newUsers.length === users.length) {
      console.warn('[DB] User not found for deletion:', uid);
      return false;
    }

    console.log('[DB] User deleted:', uid);
    return this.saveUsers(newUsers);
  },

  // Get all verified users (excluding admin)
  getVerifiedUsers: function() {
    var users = this.getUsers();
    var result = [];
    for (var i = 0; i < users.length; i++) {
      if (users[i].status === 'verified' && !users[i].isAdmin) {
        result.push(users[i]);
      }
    }
    return result;
  },

  // Get all pending users
  getPendingUsers: function() {
    var users = this.getUsers();
    var result = [];
    for (var i = 0; i < users.length; i++) {
      if (users[i].status === 'pending') {
        result.push(users[i]);
      }
    }
    return result;
  },

  // Get all rejected users
  getRejectedUsers: function() {
    var users = this.getUsers();
    var result = [];
    for (var i = 0; i < users.length; i++) {
      if (users[i].status === 'rejected') {
        result.push(users[i]);
      }
    }
    return result;
  },

  // Get users by category (verified only)
  getUsersByCategory: function(cat) {
    if (!cat) return [];
    var users = this.getVerifiedUsers();
    var result = [];
    for (var i = 0; i < users.length; i++) {
      if (users[i].category === cat) {
        result.push(users[i]);
      }
    }
    return result;
  },

  // Get statistics
  getStats: function() {
    var users = this.getUsers();
    var stats = {
      total: 0,
      hospital: 0,
      it: 0,
      law: 0,
      police: 0,
      edu: 0,
      pending: 0,
      rejected: 0,
      allRegistered: 0
    };

    for (var i = 0; i < users.length; i++) {
      var u = users[i];
      if (u.isAdmin) continue;

      stats.allRegistered++;

      if (u.status === 'verified') {
        stats.total++;
        if (u.category === 'Hospital') stats.hospital++;
        if (u.category === 'IT Companies') stats.it++;
        if (u.category === 'Law & Courts') stats.law++;
        if (u.category === 'Police') stats.police++;
        if (u.category === 'Education') stats.edu++;
      } else if (u.status === 'pending') {
        stats.pending++;
      } else if (u.status === 'rejected') {
        stats.rejected++;
      }
    }

    return stats;
  }
};

// ── Session Management ────────────────────────────────────
var Session = {
  getUser: function() {
    return Storage.get(STORAGE_KEYS.CURRENT_USER);
  },

  setUser: function(user) {
    if (!user) return;
    // Create safe copy without password
    var safe = {};
    var keys = Object.keys(user);
    for (var i = 0; i < keys.length; i++) {
      if (keys[i] !== 'password') {
        safe[keys[i]] = user[keys[i]];
      }
    }
    Storage.set(STORAGE_KEYS.CURRENT_USER, safe);
  },

  clear: function() {
    Storage.remove(STORAGE_KEYS.CURRENT_USER);
  },

  isLoggedIn: function() {
    var user = this.getUser();
    return user !== null && user !== undefined;
  },

  isAdmin: function() {
    var user = this.getUser();
    return user && user.isAdmin === true;
  }
};

// ── Route Guards ──────────────────────────────────────────
function requireAuth() {
  if (!Session.isLoggedIn()) {
    console.log('[Guard] Not authenticated, redirecting to login');
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

function requireAdmin() {
  if (!Session.isAdmin()) {
    console.log('[Guard] Not admin, redirecting to dashboard');
    window.location.href = 'dashboard.html';
    return false;
  }
  return true;
}

function redirectIfLoggedIn() {
  if (Session.isLoggedIn()) {
    if (Session.isAdmin()) {
      window.location.href = 'admin.html';
    } else {
      window.location.href = 'dashboard.html';
    }
  }
}

// ── Toast Notification System ─────────────────────────────
var Toast = {
  icons: {
    success: 'fa-circle-check',
    error: 'fa-circle-xmark',
    info: 'fa-circle-info',
    warning: 'fa-triangle-exclamation'
  },

  show: function(message, type, duration) {
    type = type || 'info';
    duration = duration || 3500;

    var container = document.getElementById('toastContainer');
    if (!container) {
      // Create container if it doesn't exist
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    var toast = document.createElement('div');
    toast.className = 'toast toast-' + type;

    var iconClass = this.icons[type] || this.icons.info;
    var safeMsg = this.sanitizeHTML(message);

    toast.innerHTML = '' +
                      '' + safeMsg + '';

    container.appendChild(toast);

    // Auto remove
    setTimeout(function() {
      toast.classList.add('hide');
      setTimeout(function() {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 350);
    }, duration);

    // Click to dismiss
    toast.addEventListener('click', function() {
      toast.classList.add('hide');
      setTimeout(function() {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 350);
    });
  },

  success: function(msg, dur) { this.show(msg, 'success', dur); },
  error: function(msg, dur) { this.show(msg, 'error', dur); },
  info: function(msg, dur) { this.show(msg, 'info', dur); },
  warning: function(msg, dur) { this.show(msg, 'warning', dur); },

  sanitizeHTML: function(str) {
    if (!str) return '';
    var div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
};

// ── Input Sanitizer ───────────────────────────────────────
function sanitize(str) {
  if (typeof str !== 'string') return '';
  var map = {
    '<': '<',
    '>': '>',
    '&': '&',
    '"': '"',
    "'": '&apos;'
  };
  return str.replace(/[<>&"']/g, function(c) {
    return map[c] || c;
  });
}

// ── Validation Helpers ────────────────────────────────────
var Validate = {
  required: function(val) {
    return val !== null && val !== undefined && val.toString().trim().length > 0;
  },

  minLen: function(val, n) {
    return val && val.toString().trim().length >= n;
  },

  email: function(val) {
    if (!val) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
  },

  phone: function(val) {
    if (!val) return false;
    var cleaned = val.replace(/[\s\-()]/g, '');
    return /^(\+92|0)?3[0-9]{9}$/.test(cleaned);
  },

  uid: function(val) {
    if (!val) return false;
    return /^SUP-\d{4}-[A-Z]{2,5}-\d{3}$/i.test(val.trim());
  },

  password: function(val) {
    return val && val.length >= 6;
  },

  contactOrEmail: function(val) {
    return this.email(val) || this.phone(val);
  },

  setError: function(fieldId, msg) {
    var errorEl = document.getElementById(fieldId + '-error');
    var inputEl = document.getElementById(fieldId);

    if (errorEl) {
      errorEl.textContent = msg || '';
    }
    if (inputEl && msg) {
      inputEl.style.borderColor = 'var(--red)';
      inputEl.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.1)';
    } else if (inputEl) {
      inputEl.style.borderColor = '';
      inputEl.style.boxShadow = '';
    }
  },

  clearError: function(fieldId) {
    this.setError(fieldId, '');
  },

  clearAll: function(ids) {
    if (!ids || !Array.isArray(ids)) return;
    for (var i = 0; i < ids.length; i++) {
      this.clearError(ids[i]);
    }
  }
};

// ── Avatar Color Generator ────────────────────────────────
function getAvatarColor(name) {
  var colors = [
    'linear-gradient(135deg, #3b82f6, #8b5cf6)',
    'linear-gradient(135deg, #8b5cf6, #ec4899)',
    'linear-gradient(135deg, #06b6d4, #3b82f6)',
    'linear-gradient(135deg, #10b981, #06b6d4)',
    'linear-gradient(135deg, #f59e0b, #ef4444)',
    'linear-gradient(135deg, #ef4444, #ec4899)',
    'linear-gradient(135deg, #6366f1, #8b5cf6)',
    'linear-gradient(135deg, #14b8a6, #10b981)',
    'linear-gradient(135deg, #f97316, #f59e0b)',
    'linear-gradient(135deg, #a855f7, #6366f1)'
  ];

  if (!name) return colors[0];

  var hash = 0;
  for (var i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

// ── Get Initials from Name ────────────────────────────────
function getInitials(name) {
  if (!name) return '?';
  var parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

// ── Category Configuration ────────────────────────────────
var CAT_CONFIG = {
  'Hospital': {
    icon: 'fa-hospital',
    color: 'var(--red)',
    bgClass: 'cat-hospital',
    label: 'Healthcare'
  },
  'IT Companies': {
    icon: 'fa-microchip',
    color: 'var(--blue)',
    bgClass: 'cat-it',
    label: 'Technology'
  },
  'Law & Courts': {
    icon: 'fa-gavel',
    color: 'var(--orange)',
    bgClass: 'cat-law',
    label: 'Legal'
  },
  'Police': {
    icon: 'fa-shield-halved',
    color: 'var(--purple)',
    bgClass: 'cat-police',
    label: 'Law Enforcement'
  },
  'Education': {
    icon: 'fa-graduation-cap',
    color: 'var(--green)',
    bgClass: 'cat-edu',
    label: 'Academia'
  },
  'Admin': {
    icon: 'fa-user-shield',
    color: 'var(--orange)',
    bgClass: '',
    label: 'Administration'
  }
};

function getCatConfig(cat) {
  if (!cat) return { icon: 'fa-user', color: 'var(--blue)', bgClass: '', label: 'Other' };
  return CAT_CONFIG[cat] || { icon: 'fa-user', color: 'var(--blue)', bgClass: '', label: cat };
}

// ── Format Date ───────────────────────────────────────────
function formatDate(dateStr) {
  if (!dateStr) return 'N/A';
  try {
    var d = new Date(dateStr);
    if (isNaN(d.getTime())) return 'N/A';
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  } catch (e) {
    return 'N/A';
  }
}

// ── Time Ago ──────────────────────────────────────────────
function timeAgo(dateStr) {
  if (!dateStr) return '';
  try {
    var now = new Date();
    var date = new Date(dateStr);
    var seconds = Math.floor((now - date) / 1000);

    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return Math.floor(seconds / 60) + 'm ago';
    if (seconds < 86400) return Math.floor(seconds / 3600) + 'h ago';
    if (seconds < 604800) return Math.floor(seconds / 86400) + 'd ago';
    return formatDate(dateStr);
  } catch (e) {
    return '';
  }
}

// ── Counter Animation ─────────────────────────────────────
function animateCounter(el, target, duration) {
  if (!el) return;
  duration = duration || 1200;
  target = parseInt(target, 10) || 0;

  if (target === 0) {
    el.textContent = '0';
    return;
  }

  var startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    var progress = Math.min((timestamp - startTime) / duration, 1);

    // Ease out cubic
    var eased = 1 - Math.pow(1 - progress, 3);
    var current = Math.floor(eased * target);

    el.textContent = current;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target;
    }
  }

  requestAnimationFrame(step);
}

// ── Setup Sidebar (Mobile Toggle) ─────────────────────────
function setupSidebar() {
  var toggle = document.getElementById('sidebarToggle');
  var sidebar = document.getElementById('sidebar');
  var overlay = document.getElementById('sidebarOverlay');
  var logoutBtn = document.getElementById('logoutBtn');

  // Toggle sidebar on mobile
  if (toggle && sidebar) {
    toggle.addEventListener('click', function() {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('active');
    });
  }

  // Close sidebar when clicking overlay
  if (overlay) {
    overlay.addEventListener('click', function() {
      if (sidebar) sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  }

  // Close sidebar on ESC
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && sidebar && sidebar.classList.contains('open')) {
      sidebar.classList.remove('open');
      if (overlay) overlay.classList.remove('active');
    }
  });

  // Logout button
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      Session.clear();
      Toast.info('Logged out successfully. See you soon! 👋');
      setTimeout(function() {
        window.location.href = 'index.html';
      }, 800);
    });
  }
}

// ── Populate Sidebar User Info ─────────────────────────────
function populateSidebarUser() {
  var user = Session.getUser();
  if (!user) return;

  var suName = document.getElementById('suName');
  var suRole = document.getElementById('suRole');
  var suAvatar = document.getElementById('suAvatar');
  var topbarUser = document.getElementById('topbarUser');
  var adminLink = document.getElementById('adminLink');

  var initials = getInitials(user.name);
  var avatarBg = getAvatarColor(user.name);

  if (suName) suName.textContent = user.name;
  if (suRole) suRole.textContent = user.role || 'Member';

  if (suAvatar) {
    suAvatar.textContent = initials;
    suAvatar.style.background = avatarBg;
  }

  if (topbarUser) {
    topbarUser.textContent = initials;
    topbarUser.style.background = avatarBg;
  }

  // Show admin link if user is admin
  if (adminLink && user.isAdmin) {
    adminLink.style.display = 'flex';
  }
}

// ── Toggle Password Visibility ────────────────────────────
function togglePassword(inputId, btn) {
  var input = document.getElementById(inputId);
  if (!input || !btn) return;

  var icon = btn.querySelector('i');
  if (!icon) return;

  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.remove('fa-eye');
    icon.classList.add('fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.remove('fa-eye-slash');
    icon.classList.add('fa-eye');
  }
}

// ── Debounce Function ─────────────────────────────────────
function debounce(func, wait) {
  var timeout;
  return function() {
    var context = this;
    var args = arguments;
    clearTimeout(timeout);
    timeout = setTimeout(function() {
      func.apply(context, args);
    }, wait);
  };
}

// ── Throttle Function ─────────────────────────────────────
function throttle(func, limit) {
  var inThrottle;
  return function() {
    var context = this;
    var args = arguments;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(function() {
        inThrottle = false;
      }, limit);
    }
  };
}

// ── Generate Unique ID ────────────────────────────────────
function generateId() {
  return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 9);
}

// ── Deep Clone Object ─────────────────────────────────────
function deepClone(obj) {
  try {
    return JSON.parse(JSON.stringify(obj));
  } catch (e) {
    return obj;
  }
}

// ── Check if Element is in Viewport ───────────────────────
function isInViewport(el) {
  if (!el) return false;
  var rect = el.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// ── Capitalize First Letter ───────────────────────────────
function capitalize(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

// ── Truncate String ───────────────────────────────────────
function truncate(str, maxLen) {
  if (!str) return '';
  maxLen = maxLen || 50;
  if (str.length <= maxLen) return str;
  return str.substring(0, maxLen) + '...';
}

// ── Get URL Parameters ────────────────────────────────────
function getUrlParam(param) {
  try {
    var params = new URLSearchParams(window.location.search);
    return params.get(param);
  } catch (e) {
    // Fallback for older browsers
    var match = window.location.search.match(new RegExp('[?&]' + param + '=([^&]*)'));
    return match ? decodeURIComponent(match[1]) : null;
  }
}

// ── Set URL Parameter ─────────────────────────────────────
function setUrlParam(param, value) {
  try {
    var url = new URL(window.location.href);
    url.searchParams.set(param, value);
    window.history.replaceState({}, '', url.toString());
  } catch (e) {
    console.error('setUrlParam error:', e);
  }
}

// ── Format Number ─────────────────────────────────────────
function formatNumber(num) {
  if (num === null || num === undefined) return '0';
  num = parseInt(num, 10);
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

// ── Copy to Clipboard ─────────────────────────────────────
function copyToClipboard(text) {
  try {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      Toast.success('Copied to clipboard!');
    } else {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      Toast.success('Copied to clipboard!');
    }
  } catch (e) {
    Toast.error('Failed to copy');
  }
}

// ── Initialize Database Immediately ───────────────────────
DB.init();

// ── Log Ready State ───────────────────────────────────────
console.log('[Utils] Superior Connect utilities loaded');
console.log('[Utils] Admin UID: ADMIN-001 | Password: admin123');
console.log('[Utils] Database users:', DB.getUsers().length);