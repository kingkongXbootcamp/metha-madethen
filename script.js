document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) =>
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      }),
    );
  }

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Helper: Copy text to clipboard
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const tempInput = document.createElement('textarea');
      tempInput.value = text;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
    }
  }

  // 1. Copy Motivation Letter Button
  const copyMotivBtn = document.getElementById('copyMotivBtn');
  const motivLetterContent = document.getElementById('motivLetterContent');

  if (copyMotivBtn && motivLetterContent) {
    copyMotivBtn.addEventListener('click', async () => {
      await copyText(motivLetterContent.innerText.trim());
      const original = copyMotivBtn.textContent;
      copyMotivBtn.textContent = 'Copied to Clipboard ✓';
      copyMotivBtn.classList.add('copied');
      setTimeout(() => {
        copyMotivBtn.textContent = original;
        copyMotivBtn.classList.remove('copied');
      }, 1800);
    });
  }

  // 2. Document Preview Modal
  const docModal = document.getElementById('docModal');
  const docModalDialog = document.getElementById('docModalDialog');
  const docModalTitle = document.getElementById('docModalTitle');
  const docModalBody = document.getElementById('docModalBody');
  const docModalDownload = document.getElementById('docModalDownload');

  function closeDocModal() {
    if (!docModal) return;
    docModal.classList.remove('open');
    docModal.setAttribute('aria-hidden', 'true');
    if (docModalBody) docModalBody.innerHTML = '';
  }

  if (docModal) {
    document.querySelectorAll('.doc-btn-preview').forEach((btn) => {
      btn.addEventListener('click', () => {
        const title = btn.dataset.title || 'Document Preview';
        const src = btn.dataset.src;
        const isLandscape = btn.dataset.orientation === 'landscape';

        docModalTitle.textContent = title;
        docModalDownload.href = src;
        docModalDialog.classList.toggle('is-landscape', isLandscape);

        if (/\.(png|jpe?g|webp)$/i.test(src)) {
          docModalBody.innerHTML = `<img src="${src}" alt="${title}" />`;
        } else {
          docModalBody.innerHTML = `<iframe src="${src}" title="${title}"></iframe>`;
        }

        docModal.classList.add('open');
        docModal.setAttribute('aria-hidden', 'false');
      });
    });

    docModal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', closeDocModal);
    });
  }

  // 3. Kriyamandiri Tiered Demo Launchpad Modal
  const demoModal = document.getElementById('demoModal');
  const openDemoModalBtn = document.getElementById('openDemoModal');
  const heroDemoCard = document.getElementById('heroDemoCard');

  function openDemoModal() {
    if (!demoModal) return;
    demoModal.classList.add('open');
    demoModal.setAttribute('aria-hidden', 'false');
  }

  function closeDemoModal() {
    if (!demoModal) return;
    demoModal.classList.remove('open');
    demoModal.setAttribute('aria-hidden', 'true');
  }

  if (openDemoModalBtn) {
    openDemoModalBtn.addEventListener('click', openDemoModal);
  }

  if (heroDemoCard) {
    heroDemoCard.addEventListener('click', openDemoModal);
    heroDemoCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDemoModal();
      }
    });
  }

  if (demoModal) {
    demoModal.querySelectorAll('[data-close-demo]').forEach((el) => {
      el.addEventListener('click', closeDemoModal);
    });

    demoModal.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const target = document.getElementById(btn.dataset.copy);
        if (!target) return;
        await copyText(target.textContent.trim());

        const original = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove('copied');
        }, 1600);
      });
    });
  }

  // Close open modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (docModal && docModal.classList.contains('open')) closeDocModal();
      if (demoModal && demoModal.classList.contains('open')) closeDemoModal();
    }
  });
});
