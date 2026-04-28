/* ============================================
   UI UTILITIES - Common UI functions
   ============================================ */

const UI = {
  // ── Toast Notifications ──
  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <span class="toast-icon">${icons[type]}</span>
      <span class="toast-message">${message}</span>
      <span class="toast-close" onclick="this.parentElement.remove()">×</span>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  },

  // ── Modal ──
  openModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
  },

  closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
  },

  closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    document.body.style.overflow = '';
  },

  // ── Navbar ──
  updateNavbar() {
    const navbar = document.getElementById('navbar');
    const user = DataStore.getCurrentUser();
    const actionsEl = navbar.querySelector('.navbar-actions');

    if (user) {
      actionsEl.innerHTML = `
        <a href="#/dashboard" class="btn btn-sm btn-ghost" id="nav-dashboard-btn">
          <span>👤</span> ${user.name.split(' ')[0]}
        </a>
        <button class="btn btn-sm btn-primary" onclick="DataStore.logout(); UI.showToast('Sesión cerrada'); Router.navigate('#/'); UI.updateNavbar();" id="nav-logout-btn">
          Salir
        </button>
      `;
    } else {
      actionsEl.innerHTML = `
        <a href="#/login" class="btn btn-sm btn-ghost" id="nav-login-btn">Iniciar Sesión</a>
        <a href="#/register" class="btn btn-sm btn-primary" id="nav-register-btn">Registrarse</a>
      `;
    }
  },

  updateActiveLink() {
    const hash = window.location.hash || '#/';
    document.querySelectorAll('.navbar-links a').forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === hash) {
        link.classList.add('active');
      }
    });
  },

  // ── Stars ──
  renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      stars += i <= Math.round(rating) ? '★' : '<span class="empty">★</span>';
    }
    return `<span class="stars">${stars}</span>`;
  },

  // ── Scroll Animations ──
  initScrollAnimations() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach(el => {
      observer.observe(el);
    });
  },

  // ── Render into #app ──
  render(html) {
    document.getElementById('app').innerHTML = html;
    this.initScrollAnimations();
  }
};

// ── Navbar Scroll Effect ──
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
});

// ── Close modals on backdrop click ──
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    UI.closeAllModals();
  }
});

// ── Mobile Menu Toggle ──
function toggleMobileMenu() {
  document.querySelector('.navbar-links').classList.toggle('active');
}
