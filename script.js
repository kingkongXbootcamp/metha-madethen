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

  // 2. Document Preview Modal (supports PDF, JPEG, A3 Spread, and NIB English Translation)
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
        const src2 = btn.dataset.src2;
        const docType = btn.dataset.type || '';
        const isLandscape = btn.dataset.orientation === 'landscape';

        docModalTitle.textContent = title;
        docModalDownload.href = src;
        docModalDialog.classList.toggle('is-landscape', isLandscape);

        if (docType === 'nib-translated') {
          docModalBody.innerHTML = `
            <div class="nib-modal-stack">
              <div class="translation-card">
                <span class="translation-badge">ENGLISH TRANSLATION SUMMARY · OFFICIAL INDONESIAN GOVERNMENT RECORD</span>
                <h4>Risk-Based Business Licensing — Business Identification Number (NIB: 0307250033821)</h4>
                <div class="translation-grid">
                  <div><strong>Business Owner</strong>Metha E Madethen</div>
                  <div><strong>Enterprise Scale</strong>Micro Enterprise (Usaha Mikro)</div>
                  <div><strong>Business Sector (KBLI 56103)</strong>Food Stall / Culinary Micro-Business (Kedai Makanan)</div>
                  <div><strong>Active Operating Since</strong>May 2024 (Usaha Mikro berjalan sejak Mei 2024)</div>
                  <div><strong>Issuing Authority</strong>Ministry of Investment / BKPM, Republic of Indonesia</div>
                  <div><strong>Document Status</strong>Electronically Signed &amp; Verified (BSrE-BSSN)</div>
                </div>
                <p class="translation-note">
                  Summary: Certifies that Metha E Madethen is an officially registered solo micro-enterprise operator in Indonesia's culinary sector, actively operating since May 2024.
                </p>
              </div>
              <div class="nib-page-frame">
                <div class="nib-page-label">PAGE 1 OF 2 · ORIGINAL INDONESIAN NIB CERTIFICATE</div>
                <img src="${src}" alt="NIB Page 1" />
              </div>
              ${
                src2
                  ? `<div class="nib-page-frame">
                      <div class="nib-page-label">PAGE 2 OF 2 · BUSINESS SECTOR APPENDIX (ACTIVE SINCE MAY 2024)</div>
                      <img src="${src2}" alt="NIB Page 2" />
                    </div>`
                  : ''
              }
            </div>
          `;
        } else if (/\.(png|jpe?g|webp)$/i.test(src)) {
          docModalBody.innerHTML = `<img src="${src}" alt="${title}" />`;
        } else {
          docModalBody.innerHTML = `<iframe src="${src}" title="${title}"></iframe>`;
        }

        docModalBody.scrollTop = 0;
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
