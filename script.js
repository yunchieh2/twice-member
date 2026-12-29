document.addEventListener('DOMContentLoaded', () => {
  initMobileNavigation();
  initMicroInteractions();
});

/**
 * 模組：手機版頂部導覽列漢堡選單開合控制
 */
function initMobileNavigation() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.nav-list');

  if (!menuToggle || !navList) {
    return;
  }

  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    const nextState = !isExpanded;

    menuToggle.setAttribute('aria-expanded', String(nextState));
    navList.classList.toggle('is-open', nextState);
  });

  // 點擊導覽連結後於手機版自動收合選單
  const navLinks = navList.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navList.classList.contains('is-open')) {
        navList.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // 按下 Escape 鍵時關閉已展開的手機版選單
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navList.classList.contains('is-open')) {
      navList.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.focus();
    }
  });
}

/**
 * 模組：成員介紹照片翻卡互動（正面成員照 <-> 背面 Lovely 角色）
 */
function initMicroInteractions() {
  const flipButtons = document.querySelectorAll('.member-photo-flip');
  if (!flipButtons.length) {
    return;
  }

  flipButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const isFlipped = button.classList.toggle('is-flipped');
      button.setAttribute('aria-pressed', String(isFlipped));
    });
  });
}