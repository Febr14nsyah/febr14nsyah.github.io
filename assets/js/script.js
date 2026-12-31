document.addEventListener('DOMContentLoaded', () => {

  /* =====================================================
     1. NAV: latar belakang solid saat scroll + toggle mobile
  ===================================================== */
  const topnav = document.getElementById('topnav');
  const navBurger = document.getElementById('navBurger');
  const navLinksWrap = document.getElementById('navLinks');

  const onScrollNav = () => {
    topnav.classList.toggle('scrolled', window.scrollY > 30);
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  function setMenu(open){
    navLinksWrap.classList.toggle('open', open);
    navBurger.setAttribute('aria-expanded', String(open));
    navBurger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
  }

  navBurger.addEventListener('click', () => {
    setMenu(!navLinksWrap.classList.contains('open'));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  document.addEventListener('click', (e) => {
    if (!navLinksWrap.contains(e.target) && !navBurger.contains(e.target)) setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) setMenu(false);
  });

  /* =====================================================
     2. NAV SLIDER: indikator yang meluncur ke link aktif
  ===================================================== */
  const navIndicator = document.getElementById('navIndicator');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function moveIndicatorTo(link){
    if (!link) return;
    navIndicator.style.width = link.offsetWidth + 'px';
    navIndicator.style.left = link.offsetLeft + 'px';
  }

  // posisi awal
  moveIndicatorTo(navLinks[0]);

  // saat hover, slider mengikuti sementara
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => moveIndicatorTo(link));
  });
  navLinksWrap.addEventListener('mouseleave', () => {
    const active = document.querySelector('.nav-link.active');
    moveIndicatorTo(active);
  });

  // klik langsung set aktif (juga dibantu IntersectionObserver di bawah)
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      moveIndicatorTo(link);
      setMenu(false);
    });
  });

  /* =====================================================
     3. AKTIFKAN LINK NAV SESUAI SECTION YANG TERLIHAT
  ===================================================== */
  const sections = document.querySelectorAll('section[id]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = entry.target.getAttribute('id');
        const matchingLink = navLinks.find(l => l.dataset.section === id);
        navLinks.forEach(l => l.classList.remove('active'));
        if (matchingLink){
          matchingLink.classList.add('active');
          moveIndicatorTo(matchingLink);
        }
      }
    });
  }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });

  sections.forEach(sec => sectionObserver.observe(sec));

  // Reposisi indikator saat ukuran layar berubah
  window.addEventListener('resize', () => {
    const active = document.querySelector('.nav-link.active');
    moveIndicatorTo(active);
  });

  /* =====================================================
     4. REVEAL ON SCROLL — elemen muncul halus saat terlihat
  ===================================================== */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

});
