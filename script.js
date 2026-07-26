// ========== JAVASCRIPT ==========

  // --- Smooth scroll for anchor links (enhancement) ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navHeight = document.querySelector('.nav').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // --- Navbar "scrolled" state (colors now come from CSS variables, theme-aware) ---
  const nav = document.querySelector('.nav');

  function updateNavState() {
    if (window.pageYOffset > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateNavState);
  updateNavState();

  // --- Scroll cue fade out ---
  const scrollCue = document.querySelector('.scroll-cue');
  if (scrollCue) {
    window.addEventListener('scroll', () => {
      const scrollPosition = window.pageYOffset;
      const fadePoint = 200;

      if (scrollPosition < fadePoint) {
        scrollCue.style.opacity = 1 - (scrollPosition / fadePoint);
        scrollCue.style.transition = 'opacity 0.1s';
      } else {
        scrollCue.style.opacity = 0;
      }
    });
  }

  // --- Intersection Observer for fade-in animations (optional enhancement) ---
  const sections = document.querySelectorAll('section');

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
  });

  // --- Dark mode / light mode toggle ---
  // Theme is set as early as possible in an inline <head> script (see index.html)
  // to avoid a flash of the wrong theme; this just wires up the button and
  // keeps things in sync afterwards.
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
  }

  // Sync the toggle button's ARIA state with whatever theme the head script set.
  applyTheme(root.getAttribute('data-theme') || 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme', next);
      } catch (err) {
        // localStorage may be unavailable (private browsing, etc.) — theme
        // still works for the current page load, it just won't persist.
        console.warn('Could not save theme preference:', err);
      }
    });
  }

  // Keep in sync with the OS setting if the user hasn't chosen a theme manually.
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      let saved = null;
      try {
        saved = localStorage.getItem('theme');
      } catch (err) {
        /* ignore */
      }
      if (!saved) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  // --- Handle mobile menu (if you add a hamburger menu later) ---
  console.log('Sheera Mae Magnaye — Portfolio loaded successfully!');
  console.log('💜 Built with love and attention to detail.');

  // --- Image loading fallback (prevents broken image errors) ---
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
      // If image fails to load, replace with a colored placeholder
      this.style.background = 'linear-gradient(135deg, #c6aee0, #8b6bb8)';
      this.style.minHeight = '200px';
      this.alt = 'Image placeholder';
    });
  });

  // --- Console greeting for recruiters ---
  console.log('%c👋 Hi there, recruiter!', 'font-size: 20px; font-weight: bold; color: #8b6bb8;');
  console.log('%cThanks for checking out my portfolio!', 'font-size: 14px; color: #5c4d70;');
  console.log('%c📧 magnaye.sheeramae@gmail.com', 'font-size: 14px; color: #c9a15c;');