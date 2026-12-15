/**
 * FLOWX Corporate & Product Ecosystem Core Script
 * Crafted & Engineered by SILVA INDUSTRY
 */

(function () {
  'use strict';

  // -------------------------------------------------------------------------
  // 1. Theme (Dark / Light) Initialization (prevents FOUC)
  // -------------------------------------------------------------------------
  const savedTheme = localStorage.getItem('flowx-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
  }

  // -------------------------------------------------------------------------
  // 2. Shared Brand SVGs & Navigation Data
  // -------------------------------------------------------------------------
  const FLOWX_LOGO_SVG = `
    <svg class="w-9 h-9 shrink-0" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="flowxGrad" x1="4" y1="8" x2="44" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#0064E0"/>
          <stop offset="55%" stop-color="#00B4FF"/>
          <stop offset="100%" stop-color="#7C3AED"/>
        </linearGradient>
      </defs>
      <path d="M13.5 14C8.25 14 4 18.48 4 24C4 29.52 8.25 34 13.5 34C18.5 34 21.8 29.7 24 24C26.2 18.3 29.5 14 34.5 14C39.75 14 44 18.48 44 24C44 29.52 39.75 34 34.5 34C29.5 34 26.2 29.7 24 24C21.8 18.3 18.5 14 13.5 14Z" stroke="url(#flowxGrad)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="13.5" cy="24" r="2.5" fill="#0064E0"/>
      <circle cx="34.5" cy="24" r="2.5" fill="#7C3AED"/>
    </svg>
  `;

  function getCurrentPage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    return path === '' ? 'index.html' : path.toLowerCase();
  }

  // -------------------------------------------------------------------------
  // 3. Render Shared Header & Mega-Menus (Meta-inspired)
  // -------------------------------------------------------------------------
  function renderHeader() {
    const headerEl = document.getElementById('site-header');
    if (!headerEl) return;

    const current = getCurrentPage();
    const isActive = (page) =>
      current === page
        ? 'text-[#0064E0] dark:text-[#38BDF8] font-semibold'
        : 'text-slate-700 dark:text-slate-200 hover:text-[#0064E0] dark:hover:text-[#38BDF8]';

    headerEl.className = 'glass-nav sticky top-0 z-50 w-full transition-colors';
    headerEl.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16 md:h-18">
          <!-- Brand Logo -->
          <a href="index.html" class="flex items-center gap-2.5 group focus:outline-none">
            <div class="transition-transform duration-300 group-hover:scale-105">
              ${FLOWX_LOGO_SVG}
            </div>
            <div class="flex flex-col leading-none">
              <span class="font-display font-extrabold text-xl tracking-tight text-slate-900 dark:text-white">FLOWX</span>
              <span class="text-[10px] font-semibold tracking-widest uppercase text-slate-500 dark:text-slate-400">by Silva Industry</span>
            </div>
          </a>

          <!-- Desktop Nav -->
          <nav class="hidden lg:flex items-center gap-7 text-sm font-medium" aria-label="Primary Navigation">
            <a href="index.html" class="${isActive('index.html')} transition-colors py-2">Home</a>

            <!-- Who We Are Dropdown -->
            <div class="relative nav-dropdown">
              <button type="button" class="flex items-center gap-1 py-2 ${isActive('about.html')} transition-colors focus:outline-none">
                <span>Who We Are</span>
                <svg class="w-4 h-4 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
              </button>
              <div class="mega-menu absolute left-0 top-full pt-2 w-80">
                <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl p-4 space-y-1">
                  <a href="about.html" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition">
                    <span class="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-[#0064E0] flex items-center justify-center shrink-0">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                    </span>
                    <div>
                      <div class="font-semibold text-slate-900 dark:text-white">Our Mission & Principles</div>
                      <div class="text-xs text-slate-500 dark:text-slate-400">Connecting 3.2B+ people seamlessly.</div>
                    </div>
                  </a>
                  <a href="about.html#leadership" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition">
                    <span class="w-8 h-8 rounded-lg bg-purple-50 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center shrink-0">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                    </span>
                    <div>
                      <div class="font-semibold text-slate-900 dark:text-white">Leadership & Silva Industry</div>
                      <div class="text-xs text-slate-500 dark:text-slate-400">The visionaries & engineering team.</div>
                    </div>
                  </a>
                  <a href="careers.html" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/70 transition">
                    <span class="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center shrink-0">
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                    </span>
                    <div>
                      <div class="font-semibold text-slate-900 dark:text-white">Careers at FLOWX</div>
                      <div class="text-xs text-slate-500 dark:text-slate-400">Explore global open roles & teams.</div>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <!-- Our Apps Mega Menu -->
            <div class="relative nav-dropdown">
              <button type="button" class="flex items-center gap-1 py-2 ${isActive('apps.html')} transition-colors focus:outline-none">
                <span>Our Apps</span>
                <svg class="w-4 h-4 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/></svg>
              </button>
              <div class="mega-menu absolute -left-24 top-full pt-2 w-[480px]">
                <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xl p-5">
                  <div class="flex items-center justify-between mb-3 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span class="text-xs font-bold uppercase tracking-wider text-slate-400">FLOWX Family of Apps</span>
                    <a href="apps.html" class="text-xs font-semibold text-[#0064E0] hover:underline">Explore all apps &rarr;</a>
                  </div>
                  <div class="grid grid-cols-2 gap-2.5">
                    <a href="apps.html#flowfeed" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-blue-50/70 dark:hover:bg-slate-800/80 transition">
                      <span class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0064E0] to-[#00A3FF] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-sm">f</span>
                      <div>
                        <div class="font-semibold text-slate-900 dark:text-white">FlowFeed</div>
                        <div class="text-[11px] text-slate-500">Social Communities</div>
                      </div>
                    </a>
                    <a href="apps.html#flowgram" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-pink-50/70 dark:hover:bg-slate-800/80 transition">
                      <span class="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#F59E0B] via-[#EC4899] to-[#8B5CF6] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-sm">G</span>
                      <div>
                        <div class="font-semibold text-slate-900 dark:text-white">FlowGram</div>
                        <div class="text-[11px] text-slate-500">Reels & Visual Stories</div>
                      </div>
                    </a>
                    <a href="apps.html#flowchat" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-emerald-50/70 dark:hover:bg-slate-800/80 transition">
                      <span class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00C875] to-[#059669] text-white flex items-center justify-center font-display font-extrabold text-lg shadow-sm">C</span>
                      <div>
                        <div class="font-semibold text-slate-900 dark:text-white">FlowChat</div>
                        <div class="text-[11px] text-slate-500">Encrypted Messaging</div>
                      </div>
                    </a>
                    <a href="apps.html#flowwave" class="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition">
                      <span class="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 dark:from-slate-700 dark:to-slate-900 text-white flex items-center justify-center font-display font-extrabold text-lg shadow-sm">@</span>
                      <div>
                        <div class="font-semibold text-slate-900 dark:text-white">FlowWave</div>
                        <div class="text-[11px] text-slate-500">Live Microblogging</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <a href="technologies.html" class="${isActive('technologies.html')} transition-colors py-2">Technologies & AI</a>
            <a href="newsroom.html" class="${isActive('newsroom.html')} transition-colors py-2">Newsroom</a>
            <a href="careers.html" class="${isActive('careers.html')} transition-colors py-2">Careers</a>
            <a href="contact.html" class="${isActive('contact.html')} transition-colors py-2">Support</a>
          </nav>

          <!-- Right Actions -->
          <div class="flex items-center gap-2.5">
            <!-- Theme Toggle -->
            <button id="theme-toggle" type="button" aria-label="Toggle Dark Mode"
              class="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <svg id="icon-sun" class="w-5 h-5 hidden dark:block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
              <svg id="icon-moon" class="w-5 h-5 block dark:hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/></svg>
            </button>

            <a href="apps.html#sandbox" class="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0064E0] hover:bg-[#0052BA] text-white text-sm font-semibold shadow-md shadow-blue-500/20 transition">
              <span>Launch Web Apps</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
            </a>

            <!-- Mobile Hamburger -->
            <button id="mobile-menu-btn" type="button" aria-label="Open Navigation Menu"
              class="lg:hidden w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Drawer -->
      <div id="mobile-menu" class="hidden lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-5 space-y-2">
        <a href="index.html" class="block px-3 py-2.5 rounded-xl font-medium ${isActive('index.html')} hover:bg-slate-50 dark:hover:bg-slate-900">Home</a>
        <a href="apps.html" class="block px-3 py-2.5 rounded-xl font-medium ${isActive('apps.html')} hover:bg-slate-50 dark:hover:bg-slate-900">Our Apps (FlowFeed, FlowGram, FlowChat, FlowWave)</a>
        <a href="technologies.html" class="block px-3 py-2.5 rounded-xl font-medium ${isActive('technologies.html')} hover:bg-slate-50 dark:hover:bg-slate-900">Technologies & AI</a>
        <a href="about.html" class="block px-3 py-2.5 rounded-xl font-medium ${isActive('about.html')} hover:bg-slate-50 dark:hover:bg-slate-900">Who We Are & Silva Industry</a>
        <a href="newsroom.html" class="block px-3 py-2.5 rounded-xl font-medium ${isActive('newsroom.html')} hover:bg-slate-50 dark:hover:bg-slate-900">Newsroom</a>
        <a href="careers.html" class="block px-3 py-2.5 rounded-xl font-medium ${isActive('careers.html')} hover:bg-slate-50 dark:hover:bg-slate-900">Careers</a>
        <a href="contact.html" class="block px-3 py-2.5 rounded-xl font-medium ${isActive('contact.html')} hover:bg-slate-50 dark:hover:bg-slate-900">Contact & Support</a>
      </div>
    `;

    // Bind Theme Toggle
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('flowx-theme', isDark ? 'dark' : 'light');
      });
    }

    // Bind Mobile Menu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }
  }

  // -------------------------------------------------------------------------
  // 4. Render Shared Meta-Style Footer (with SILVA INDUSTRY credit)
  // -------------------------------------------------------------------------
  function renderFooter() {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl) return;

    footerEl.className = 'bg-slate-50 dark:bg-[#050811] border-t border-slate-200/80 dark:border-slate-800/80 pt-16 pb-10 transition-colors';
    footerEl.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-6 gap-8 pb-12 border-b border-slate-200/80 dark:border-slate-800">
          <!-- Brand Col -->
          <div class="col-span-2">
            <a href="index.html" class="inline-flex items-center gap-2.5 mb-4">
              ${FLOWX_LOGO_SVG}
              <span class="font-display font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">FLOWX</span>
            </a>
            <p class="text-sm text-slate-600 dark:text-slate-400 max-w-xs leading-relaxed mb-5">
              Building technologies that help people connect, find communities, and grow businesses across FlowFeed, FlowGram, FlowChat, and FlowWave.
            </p>
            <div class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span class="text-xs font-semibold text-slate-700 dark:text-slate-200">Designed & Engineered by <span class="text-[#0064E0] dark:text-[#38BDF8] font-bold">SILVA INDUSTRY</span></span>
            </div>
          </div>

          <!-- Our Apps -->
          <div>
            <h4 class="font-display font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white mb-4">Our Apps</h4>
            <ul class="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="apps.html#flowfeed" class="hover:text-[#0064E0] transition">FlowFeed</a></li>
              <li><a href="apps.html#flowgram" class="hover:text-[#0064E0] transition">FlowGram</a></li>
              <li><a href="apps.html#flowchat" class="hover:text-[#0064E0] transition">FlowChat</a></li>
              <li><a href="apps.html#flowwave" class="hover:text-[#0064E0] transition">FlowWave</a></li>
              <li><a href="apps.html#sandbox" class="hover:text-[#0064E0] transition">Live Web Sandbox</a></li>
            </ul>
          </div>

          <!-- Technologies -->
          <div>
            <h4 class="font-display font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white mb-4">Technologies</h4>
            <ul class="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="technologies.html#flowai" class="hover:text-[#0064E0] transition">FLOWX AI Core</a></li>
              <li><a href="technologies.html#spatial" class="hover:text-[#0064E0] transition">Spatial Reality XR</a></li>
              <li><a href="technologies.html#encryption" class="hover:text-[#0064E0] transition">Zero-Knowledge E2EE</a></li>
              <li><a href="technologies.html#infra" class="hover:text-[#0064E0] transition">Global Edge Cloud</a></li>
            </ul>
          </div>

          <!-- Company -->
          <div>
            <h4 class="font-display font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white mb-4">Company</h4>
            <ul class="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="about.html" class="hover:text-[#0064E0] transition">About FLOWX</a></li>
              <li><a href="about.html#silva-industry" class="hover:text-[#0064E0] transition">SILVA INDUSTRY</a></li>
              <li><a href="newsroom.html" class="hover:text-[#0064E0] transition">Newsroom</a></li>
              <li><a href="careers.html" class="hover:text-[#0064E0] transition">Careers</a></li>
            </ul>
          </div>

          <!-- Support -->
          <div>
            <h4 class="font-display font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white mb-4">Connect</h4>
            <ul class="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="contact.html" class="hover:text-[#0064E0] transition">Help Center</a></li>
              <li><a href="contact.html#inquiry" class="hover:text-[#0064E0] transition">Business & Ads</a></li>
              <li><a href="contact.html#developers" class="hover:text-[#0064E0] transition">Developer API</a></li>
              <li><a href="contact.html#faq" class="hover:text-[#0064E0] transition">Privacy & Safety</a></li>
            </ul>
          </div>
        </div>

        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>&copy; 2026 FLOWX Platforms Inc. All rights reserved. Website crafted by <strong class="text-slate-800 dark:text-slate-200">SILVA INDUSTRY</strong>.</p>
          <div class="flex flex-wrap items-center gap-5">
            <a href="contact.html#faq" class="hover:text-slate-900 dark:hover:text-white transition">Privacy Policy</a>
            <a href="contact.html#faq" class="hover:text-slate-900 dark:hover:text-white transition">Terms of Service</a>
            <a href="contact.html#faq" class="hover:text-slate-900 dark:hover:text-white transition">Community Standards</a>
          </div>
        </div>
      </div>
    `;
  }

  // -------------------------------------------------------------------------
  // 5. Toast Notification Helper
  // -------------------------------------------------------------------------
  function initToast() {
    if (document.getElementById('flowx-toast')) return;
    const toast = document.createElement('div');
    toast.id = 'flowx-toast';
    toast.className = 'flowx-toast max-w-sm rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-5 py-3.5 shadow-2xl border border-slate-700/50 dark:border-slate-200 flex items-start gap-3';
    toast.innerHTML = `
      <span class="w-6 h-6 rounded-full bg-[#0064E0] text-white flex items-center justify-center shrink-0 mt-0.5">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
      </span>
      <div>
        <div id="flowx-toast-title" class="text-sm font-bold leading-tight">Notification</div>
        <div id="flowx-toast-msg" class="text-xs opacity-85 mt-0.5">Action completed.</div>
      </div>
    `;
    document.body.appendChild(toast);
  }

  let toastTimer = null;
  window.showFlowxToast = function (title, message) {
    initToast();
    const toast = document.getElementById('flowx-toast');
    document.getElementById('flowx-toast-title').textContent = title;
    document.getElementById('flowx-toast-msg').textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3400);
  };

  // -------------------------------------------------------------------------
  // 6. Scroll Reveal & Animated Counters
  // -------------------------------------------------------------------------
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseFloat(el.dataset.count);
          const suffix = el.dataset.suffix || '';
          const decimals = (el.dataset.decimals && parseInt(el.dataset.decimals, 10)) || 0;
          const duration = 1400;
          const startTime = performance.now();

          function tick(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const val = (target * eased).toFixed(decimals);
            el.textContent = val + suffix;
            if (progress < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.3 }
    );
    counters.forEach((c) => observer.observe(c));
  }

  // -------------------------------------------------------------------------
  // 7. Interactive Ecosystem App Sandbox (FlowFeed / FlowGram / FlowChat / FlowWave)
  // -------------------------------------------------------------------------
  function initEcosystemSandbox() {
    const tabBtns = document.querySelectorAll('[data-app-tab]');
    const panels = document.querySelectorAll('[data-app-panel]');
    if (tabBtns.length && panels.length) {
      tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.appTab;
          tabBtns.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
          panels.forEach((p) => {
            p.classList.toggle('hidden', p.dataset.appPanel !== target);
          });
        });
      });
    }

    // FlowFeed: Event-delegated Like toggles & Live Post Publisher
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.feed-like-btn');
      if (!btn) return;
      const liked = btn.classList.toggle('is-liked');
      const countEl = btn.querySelector('.like-count');
      if (countEl) {
        let count = parseInt(countEl.textContent.replace(/,/g, ''), 10) || 0;
        count = liked ? count + 1 : Math.max(0, count - 1);
        countEl.textContent = count.toLocaleString();
      }
      btn.classList.toggle('text-[#0064E0]', liked);
    });

    const feedPostForm = document.getElementById('flowfeed-post-form');
    const feedStream = document.getElementById('flowfeed-stream');
    if (feedPostForm && feedStream) {
      feedPostForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('flowfeed-post-input');
        const text = input.value.trim();
        if (!text) return;
        const postEl = document.createElement('div');
        postEl.className = 'p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 space-y-2.5 animate-fade';
        postEl.innerHTML = `
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <div class="w-9 h-9 rounded-full bg-gradient-to-br from-[#0064E0] to-cyan-400 text-white font-bold flex items-center justify-center text-xs">SI</div>
              <div>
                <div class="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1">You <span class="text-[10px] px-1.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/50 text-[#0064E0] dark:text-sky-300">Verified</span></div>
                <div class="text-[11px] text-slate-500">Just now &bull; Public</div>
              </div>
            </div>
          </div>
          <p class="text-sm text-slate-700 dark:text-slate-200"></p>
          <div class="flex items-center gap-4 pt-1 text-xs font-semibold text-slate-500">
            <button type="button" class="feed-like-btn flex items-center gap-1 hover:text-[#0064E0] transition"><span>&#128077;</span> <span class="like-count">1</span> Likes</button>
            <span>&#128172; 0 Comments</span>
          </div>
        `;
        postEl.querySelector('p').textContent = text;
        feedStream.prepend(postEl);
        input.value = '';
        window.showFlowxToast('FlowFeed Updated', 'Your post is now live on the FlowFeed stream.');
      });
    }

    // FlowWave: Live Microblogging Thread Publisher & Repost Toggle
    const waveForm = document.getElementById('flowwave-form');
    const waveStream = document.getElementById('flowwave-stream');
    if (waveForm && waveStream) {
      waveForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('flowwave-input');
        const text = input.value.trim();
        if (!text) return;
        const item = document.createElement('div');
        item.className = 'p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70 space-y-2 animate-fade';
        item.innerHTML = `
          <div class="flex items-center justify-between text-xs">
            <div class="flex items-center gap-2">
              <div class="w-7 h-7 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold flex items-center justify-center text-[11px]">@</div>
              <span class="font-bold text-slate-900 dark:text-white">@you_flowx</span>
              <span class="text-slate-400">&bull; now</span>
            </div>
            <span class="text-[10px] px-2 py-0.5 rounded-full bg-slate-200/70 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold">Live Wave</span>
          </div>
          <p class="text-sm text-slate-700 dark:text-slate-200"></p>
          <div class="flex items-center gap-4 text-xs text-slate-500 pt-1">
            <button type="button" class="feed-like-btn flex items-center gap-1 hover:text-rose-500 transition"><span>&#9829;</span> <span class="like-count">1</span></button>
            <span>&#8635; 0 Reposts</span>
          </div>
        `;
        item.querySelector('p').textContent = text;
        waveStream.prepend(item);
        input.value = '';
        window.showFlowxToast('Wave Broadcasted', 'Your live update is now trending on FlowWave.');
      });
    }

    // FlowGram: Story Switcher & Heart Toggle
    const storyPreview = document.getElementById('flowgram-story-preview');
    document.querySelectorAll('[data-story-user]').forEach((storyBtn) => {
      storyBtn.addEventListener('click', () => {
        if (!storyPreview) return;
        const user = storyBtn.dataset.storyUser;
        const caption = storyBtn.dataset.storyCaption;
        const bg = storyBtn.dataset.storyBg;
        storyPreview.style.background = bg;
        storyPreview.querySelector('.story-author').textContent = user;
        storyPreview.querySelector('.story-caption').textContent = caption;
      });
    });

    document.querySelectorAll('.gram-heart-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const liked = btn.classList.toggle('text-pink-500');
        const countEl = btn.querySelector('.gram-likes');
        let num = parseInt(countEl.textContent.replace(/,/g, ''), 10);
        countEl.textContent = (liked ? num + 1 : num - 1).toLocaleString();
      });
    });

    // FlowChat: Live Encrypted Chat Demo
    const chatForm = document.getElementById('flowchat-form');
    const chatMessages = document.getElementById('flowchat-messages');
    if (chatForm && chatMessages) {
      const replies = [
        'Encrypted & delivered in 14ms via FLOWX Edge! Anything else I can assist with?',
        'SILVA INDUSTRY & FLOWX engineering teams keep FlowChat 100% zero-knowledge encrypted.',
        'Voice, 4K video, and Channels are all live across mobile and desktop!',
        'Awesome! Try testing FlowFeed or FlowGram tabs too.'
      ];
      let replyIndex = 0;

      chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = document.getElementById('flowchat-input');
        const msg = input.value.trim();
        if (!msg) return;

        const outBubble = document.createElement('div');
        outBubble.className = 'flex justify-end';
        outBubble.innerHTML = `<div class="max-w-[78%] rounded-2xl rounded-br-sm bg-[#00C875] text-white px-3.5 py-2 text-xs shadow-sm"><span></span><div class="text-[10px] opacity-80 text-right mt-0.5">Just now &#10003;&#10003;</div></div>`;
        outBubble.querySelector('span').textContent = msg;
        chatMessages.appendChild(outBubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        input.value = '';

        setTimeout(() => {
          const inBubble = document.createElement('div');
          inBubble.className = 'flex justify-start';
          inBubble.innerHTML = `<div class="max-w-[80%] rounded-2xl rounded-bl-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 px-3.5 py-2 text-xs shadow-sm">${replies[replyIndex % replies.length]}<div class="text-[10px] text-slate-400 mt-0.5">FLOWX Concierge &bull; E2EE</div></div>`;
          replyIndex++;
          chatMessages.appendChild(inBubble);
          chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 550);
      });
    }
  }

  // -------------------------------------------------------------------------
  // 8. Technologies Page: Interactive AI Demo
  // -------------------------------------------------------------------------
  function initTechAIDemo() {
    const aiForm = document.getElementById('flowai-demo-form');
    const aiOutput = document.getElementById('flowai-demo-output');
    if (!aiForm || !aiOutput) return;

    const presets = document.querySelectorAll('[data-ai-preset]');
    const promptInput = document.getElementById('flowai-prompt-input');

    presets.forEach((btn) => {
      btn.addEventListener('click', () => {
        promptInput.value = btn.dataset.aiPreset;
        aiForm.dispatchEvent(new Event('submit'));
      });
    });

    aiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = promptInput.value.trim();
      if (!q) return;

      aiOutput.innerHTML = `
        <div class="flex items-center gap-2 text-xs font-mono-code text-cyan-400">
          <span class="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
          FLOWX AI Core v4.2 processing across edge cluster...
        </div>
      `;

      setTimeout(() => {
        let responseText = `FLOWX AI analyzed "${q}": Multi-modal inference completed in 28ms. Automatically generated real-time captions in 42 languages, verified brand safety score (99.8% safe), and optimized distribution across FlowFeed, FlowGram Reels, and FlowChat Channels.`;
        if (q.toLowerCase().includes('translate')) {
          responseText = 'Instant Translation Ready: "Welcome to FLOWX, built by SILVA INDUSTRY" -> Sinhala: "SILVA INDUSTRY විසින් නිර්මාණය කළ FLOWX වෙත සාදරයෙන් පිළිගනිමු!" | Spanish: "¡Bienvenidos a FLOWX!" | Japanese: "FLOWXへようこそ！"';
        } else if (q.toLowerCase().includes('caption')) {
          responseText = 'FlowGram Viral Caption Pack: "Connecting worlds, one pulse at a time. Built on FLOWX ✨ #FLOWX #SilvaIndustry #NextGenSocial" — Predicted engagement boost: +34%.';
        }

        aiOutput.innerHTML = `
          <div class="space-y-2">
            <div class="flex items-center justify-between text-[11px] font-mono-code text-emerald-400">
              <span>STATUS: 200 OK &bull; LATENCY: 28ms</span>
              <span>SAFETY: VERIFIED</span>
            </div>
            <p class="text-sm text-slate-100 leading-relaxed"></p>
          </div>
        `;
        aiOutput.querySelector('p').textContent = responseText;
      }, 450);
    });
  }

  // -------------------------------------------------------------------------
  // 9. Newsroom Filters & Article Modal
  // -------------------------------------------------------------------------
  function initNewsroom() {
    const filterBtns = document.querySelectorAll('[data-news-filter]');
    const cards = document.querySelectorAll('[data-news-category]');
    const searchInput = document.getElementById('news-search');

    if (filterBtns.length && cards.length) {
      let currentCat = 'all';

      function applyFilters() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
        cards.forEach((card) => {
          const cat = card.dataset.newsCategory;
          const text = card.textContent.toLowerCase();
          const matchesCat = currentCat === 'all' || cat === currentCat;
          const matchesSearch = !query || text.includes(query);
          card.classList.toggle('hidden', !(matchesCat && matchesSearch));
        });
      }

      filterBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          currentCat = btn.dataset.newsFilter;
          filterBtns.forEach((b) => {
            b.classList.remove('bg-[#0064E0]', 'text-white');
            b.classList.add('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
          });
          btn.classList.remove('bg-slate-100', 'dark:bg-slate-800', 'text-slate-700', 'dark:text-slate-300');
          btn.classList.add('bg-[#0064E0]', 'text-white');
          applyFilters();
        });
      });

      if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
      }
    }

    // Article Modal
    const modal = document.getElementById('article-modal');
    if (modal) {
      document.querySelectorAll('[data-open-article]').forEach((trigger) => {
        trigger.addEventListener('click', () => {
          document.getElementById('modal-article-cat').textContent = trigger.dataset.articleCat || 'FLOWX News';
          document.getElementById('modal-article-title').textContent = trigger.dataset.articleTitle || '';
          document.getElementById('modal-article-date').textContent = trigger.dataset.articleDate || '';
          document.getElementById('modal-article-body').textContent = trigger.dataset.articleBody || '';
          modal.classList.remove('hidden');
          modal.classList.add('flex');
        });
      });

      modal.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', () => {
          modal.classList.add('hidden');
          modal.classList.remove('flex');
        });
      });
    }
  }

  // -------------------------------------------------------------------------
  // 10. Careers Filters & Apply Modal
  // -------------------------------------------------------------------------
  function initCareers() {
    const deptFilter = document.getElementById('career-dept-filter');
    const locFilter = document.getElementById('career-loc-filter');
    const jobs = document.querySelectorAll('[data-job-dept]');
    const countLabel = document.getElementById('jobs-count');

    if (deptFilter && locFilter && jobs.length) {
      function filterJobs() {
        const d = deptFilter.value;
        const l = locFilter.value;
        let visible = 0;
        jobs.forEach((job) => {
          const matchD = d === 'all' || job.dataset.jobDept === d;
          const matchL = l === 'all' || job.dataset.jobLoc === l;
          const show = matchD && matchL;
          job.classList.toggle('hidden', !show);
          if (show) visible++;
        });
        if (countLabel) countLabel.textContent = `${visible} Open Roles`;
      }
      deptFilter.addEventListener('change', filterJobs);
      locFilter.addEventListener('change', filterJobs);
    }

    const applyModal = document.getElementById('apply-modal');
    const applyForm = document.getElementById('apply-form');
    if (applyModal && applyForm) {
      document.querySelectorAll('[data-apply-role]').forEach((btn) => {
        btn.addEventListener('click', () => {
          document.getElementById('apply-role-title').textContent = btn.dataset.applyRole;
          applyModal.classList.remove('hidden');
          applyModal.classList.add('flex');
        });
      });
      applyModal.querySelectorAll('[data-close-apply]').forEach((btn) => {
        btn.addEventListener('click', () => {
          applyModal.classList.add('hidden');
          applyModal.classList.remove('flex');
        });
      });
      applyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const role = document.getElementById('apply-role-title').textContent;
        applyModal.classList.add('hidden');
        applyModal.classList.remove('flex');
        applyForm.reset();
        window.showFlowxToast('Application Submitted', `Your application for ${role} has been received by FLOWX Talent.`);
      });
    }
  }

  // -------------------------------------------------------------------------
  // 11. Contact Form & FAQ Accordion
  // -------------------------------------------------------------------------
  function initContact() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        contactForm.reset();
        window.showFlowxToast('Message Sent', 'Thank you! FLOWX & SILVA INDUSTRY support will respond within 24 hours.');
      });
    }

    document.querySelectorAll('[data-faq-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const panel = btn.nextElementSibling;
        const icon = btn.querySelector('.faq-icon');
        panel.classList.toggle('hidden');
        if (icon) icon.classList.toggle('rotate-180');
      });
    });
  }

  // -------------------------------------------------------------------------
  // Boot
  // -------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    initScrollReveal();
    initCounters();
    initEcosystemSandbox();
    initTechAIDemo();
    initNewsroom();
    initCareers();
    initContact();
  });
})();
