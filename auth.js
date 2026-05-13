/* ============================================================
   SUPERIOR CONNECT — AUTH.JS
   Authentication logic (login & signup) — FIXED
   ============================================================ */

'use strict';

// ── Tab Switcher ──────────────────────────────────────────
function switchTab(tab) {
  var loginForm  = document.getElementById('loginForm');
  var signupForm = document.getElementById('signupForm');
  var loginTab   = document.getElementById('loginTab');
  var signupTab  = document.getElementById('signupTab');
  var slider     = document.getElementById('tabSlider');

  if (!loginForm || !signupForm) return;

  if (tab === 'login') {
    loginForm.classList.remove('hidden');
    signupForm.classList.add('hidden');
    loginTab.classList.add('active');
    signupTab.classList.remove('active');
    if (slider) slider.classList.remove('right');
  } else {
    loginForm.classList.add('hidden');
    signupForm.classList.remove('hidden');
    signupTab.classList.add('active');
    loginTab.classList.remove('active');
    if (slider) slider.classList.add('right');
  }
}

// ── Login Handler (FIXED) ─────────────────────────────────
function handleLogin(e) {
  e.preventDefault();

  var uid      = document.getElementById('loginUID');
  var password = document.getElementById('loginPassword');
  var btn      = document.getElementById('loginBtn');

  if (!uid || !password) return;

  var uidVal = uid.value.trim();
  var pwVal  = password.value;
  var valid  = true;

  Validate.clearAll(['loginUID', 'loginPassword']);

  if (!uidVal) {
    Validate.setError('loginUID', 'University ID is required');
    valid = false;
  }
  if (!pwVal) {
    Validate.setError('loginPassword', 'Password is required');
    valid = false;
  }
  if (!valid) return;

  // Show loading
  btn.innerHTML = ' Logging in...';
  btn.disabled = true;

  setTimeout(function() {
    // Re-initialize DB to ensure data exists
    DB.init();

    // Try to find user (case-insensitive UID match)
    var users = DB.getUsers();
    var user = null;

    for (var i = 0; i < users.length; i++) {
      if (users[i].uid.toUpperCase() === uidVal.toUpperCase()) {
        user = users[i];
        break;
      }
    }

    // Debug log
    console.log('Login attempt:', uidVal);
    console.log('Users in DB:', users.length);
    console.log('User found:', user ? user.name : 'NOT FOUND');

    if (!user) {
      Validate.setError('loginUID', 'No account found with this University ID');
      resetBtn(btn, 'Login to Dashboard', 'fa-arrow-right');
      return;
    }

    if (user.password !== pwVal) {
      Validate.setError('loginPassword', 'Incorrect password');
      resetBtn(btn, 'Login to Dashboard', 'fa-arrow-right');
      return;
    }

    if (user.status === 'rejected') {
      Toast.error('Your account has been rejected. Contact admin.');
      resetBtn(btn, 'Login to Dashboard', 'fa-arrow-right');
      return;
    }

    // Remember me
    var remember = document.getElementById('rememberMe');
    if (remember && remember.checked) {
      Storage.set(STORAGE_KEYS.REMEMBER, uidVal);
    }

    // Set session
    Session.setUser(user);
    Toast.success('Welcome back, ' + user.name.split(' ')[0] + '! 🎉');

    setTimeout(function() {
      if (user.isAdmin) {
        window.location.href = 'admin.html';
      } else {
        window.location.href = 'dashboard.html';
      }
    }, 1000);
  }, 700);
}

// ── Signup Handler ────────────────────────────────────────
function handleSignup(e) {
  e.preventDefault();

  var nameEl     = document.getElementById('signupName');
  var uidEl      = document.getElementById('signupUID');
  var contactEl  = document.getElementById('signupContact');
  var deptEl     = document.getElementById('signupDept');
  var workEl     = document.getElementById('signupWorkplace');
  var roleEl     = document.getElementById('signupRole');
  var catEl      = document.getElementById('signupCategory');
  var passEl     = document.getElementById('signupPassword');
  var btn        = document.getElementById('signupBtn');

  Validate.clearAll(['signupName','signupUID','signupContact','signupDept',
                     'signupWorkplace','signupRole','signupCategory','signupPassword']);

  var valid = true;

  var name     = nameEl ? nameEl.value.trim() : '';
  var uid      = uidEl ? uidEl.value.trim().toUpperCase() : '';
  var contact  = contactEl ? contactEl.value.trim() : '';
  var dept     = deptEl ? deptEl.value.trim() : '';
  var workplace= workEl ? workEl.value.trim() : '';
  var role     = roleEl ? roleEl.value : '';
  var category = catEl ? catEl.value : '';
  var password = passEl ? passEl.value : '';

  if (!name || name.length < 3) {
    Validate.setError('signupName', 'Full name is required (min 3 chars)');
    valid = false;
  }
  if (!uid) {
    Validate.setError('signupUID', 'University ID is required');
    valid = false;
  } else if (!Validate.uid(uid)) {
    Validate.setError('signupUID', 'Format: SUP-YYYY-DEP-XXX (e.g. SUP-2021-CS-001)');
    valid = false;
  } else if (DB.findUser(uid)) {
    Validate.setError('signupUID', 'This University ID is already registered');
    valid = false;
  }
  if (!contact) {
    Validate.setError('signupContact', 'Email or phone is required');
    valid = false;
  } else if (!Validate.contactOrEmail(contact)) {
    Validate.setError('signupContact', 'Enter a valid email or phone number');
    valid = false;
  }
  if (!dept) {
    Validate.setError('signupDept', 'Department is required');
    valid = false;
  }
  if (!workplace) {
    Validate.setError('signupWorkplace', 'Workplace/Institution is required');
    valid = false;
  }
  if (!role) {
    Validate.setError('signupRole', 'Please select a role');
    valid = false;
  }
  if (!category) {
    Validate.setError('signupCategory', 'Please select a category');
    valid = false;
  }
  if (!password || password.length < 6) {
    Validate.setError('signupPassword', 'Password must be at least 6 characters');
    valid = false;
  }

  if (!valid) return;

  btn.innerHTML = ' Creating Account...';
  btn.disabled = true;

  setTimeout(function() {
    var newUser = {
      uid:        uid,
      name:       sanitize(name),
      password:   password,
      role:       role,
      category:   category,
      department: sanitize(dept),
      workplace:  sanitize(workplace),
      contact:    sanitize(contact),
      status:     'pending',
      isAdmin:    false,
      joinDate:   new Date().toISOString().split('T')[0],
    };

    if (DB.addUser(newUser)) {
      Toast.success('Account created! Awaiting admin approval 🎉');
      resetBtn(btn, 'Create Account', 'fa-user-plus');
      document.getElementById('signupForm').reset();
      setTimeout(function() { switchTab('login'); }, 1500);
    } else {
      Toast.error('Failed to create account. UID may already exist.');
      resetBtn(btn, 'Create Account', 'fa-user-plus');
    }
  }, 800);
}

// ── Helper: Reset Button ──────────────────────────────────
function resetBtn(btn, text, icon) {
  if (!btn) return;
  btn.innerHTML = '' + text + '';
  btn.disabled = false;
}

// ── Initialize Auth Page ──────────────────────────────────
function initAuthPage() {
  // Redirect if already logged in
  redirectIfLoggedIn();

  // FORCE re-init the DB to make sure admin exists
  DB.init();

  // Verify admin exists in DB
  var adminCheck = DB.findUser('ADMIN-001');
  if (!adminCheck) {
    // Force add admin if missing
    console.warn('Admin not found, forcing re-creation...');
    var users = DB.getUsers();
    users.push(DEFAULT_ADMIN);
    DB.saveUsers(users);
    console.log('Admin re-added to database');
  }

  console.log('DB initialized. Total users:', DB.getUsers().length);
  console.log('Admin exists:', !!DB.findUser('ADMIN-001'));

  // Bind forms
  var loginForm  = document.getElementById('loginForm');
  var signupForm = document.getElementById('signupForm');

  if (loginForm)  loginForm.addEventListener('submit', handleLogin);
  if (signupForm) signupForm.addEventListener('submit', handleSignup);

  // Load remembered UID
  var rememberedUID = Storage.get(STORAGE_KEYS.REMEMBER);
  if (rememberedUID) {
    var uidInput = document.getElementById('loginUID');
    if (uidInput) uidInput.value = rememberedUID;
    var remChk = document.getElementById('rememberMe');
    if (remChk) remChk.checked = true;
  }

  // Clear errors on input
  var fields = ['loginUID','loginPassword','signupName','signupUID',
                'signupContact','signupDept','signupWorkplace','signupPassword'];
  fields.forEach(function(id) {
    var el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', function() {
        Validate.clearError(id);
      });
    }
  });
}