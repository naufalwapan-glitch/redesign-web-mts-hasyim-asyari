/**
 * MTs NU Hasyim Asy'ari Gempol — Main Frontend Interactions
 * Handles:
 * 1. Mobile hamburger drawer open/close + accessibility
 * 2. Smooth scrolling for same-page anchor links (with sticky navbar offset)
 * 3. News detail modal ("Baca Selengkapnya") on index.html
 * 4. Real-time validation & success feedback for "Form Tanya Seputar Profil & PPDB" on profil.html
 */

(function () {
  'use strict';

  // --- 1. MOBILE NAVIGATION DRAWER ---
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');

  function setDrawerState(isOpen) {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      mobileDrawer.classList.remove('hidden');
      if (iconOpen) iconOpen.classList.add('hidden');
      if (iconClose) iconClose.classList.remove('hidden');
    } else {
      mobileDrawer.classList.add('hidden');
      if (iconOpen) iconOpen.classList.remove('hidden');
      if (iconClose) iconClose.classList.add('hidden');
    }
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', function () {
      const currentlyOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerState(!currentlyOpen);
    });

    // Close mobile drawer when clicking any link inside it
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerState(false);
      });
    });

    // Close mobile drawer on desktop resize (>= 1024px)
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024) {
        setDrawerState(false);
      }
    });
  }

  // --- 2. SMOOTH SCROLL FOR SAME-PAGE ANCHORS ---
  const stickyHeader = document.getElementById('main-header');

  function scrollToHash(hash) {
    if (!hash || hash === '#') return false;
    const target = document.querySelector(hash);
    if (!target) return false;
    const headerOffset = stickyHeader ? stickyHeader.offsetHeight + 16 : 84;
    const topPos = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({
      top: Math.max(0, topPos),
      behavior: 'smooth',
    });
    return true;
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = anchor.getAttribute('href');
      if (href && href.length > 1 && document.querySelector(href)) {
        e.preventDefault();
        scrollToHash(href);
        if (history.replaceState) {
          history.replaceState(null, '', href);
        }
      }
    });
  });

  // Handle cross-page hash navigation on initial load (e.g., profil.html#tanya-ppdb)
  if (window.location.hash) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        scrollToHash(window.location.hash);
      }, 60);
    });
  }

  // --- 3. NEWS DETAIL MODAL ("Baca Selengkapnya") ---
  const NEWS_ARTICLES = {
    'hari-santri': {
      category: 'Kesiswaan',
      badgeClass: 'bg-primary-soft text-primary border-primary/30',
      date: '22 Oktober 2024 · Kesiswaan',
      title: 'Peringatan Hari Santri Nasional 22 Oktober 2024',
      summary:
        'Civitas akademika MTs NU Hasyim Asy’ari memperingati Hari Santri Nasional dengan apel khidmat, pembacaan ikrar santri, dan kirab budaya Islami.',
      paragraphs: [
        'Dalam rangka memperingati Hari Santri Nasional setiap tanggal 22 Oktober, seluruh peserta didik, dewan guru, dan pengurus Yayasan Pendidikan Ma’arif (YPM) Hasyim Asy’ari menggelar upacara bendera di halaman madrasah.',
        'Kegiatan dilanjutkan dengan pembacaan Resolusi Jihad, lantunan shalawat badar bersama, serta kirab budaya santri mengelilingi lingkungan Desa Tawangsari dan Kejapanan untuk menumbuhkan rasa cinta tanah air sekaligus kebanggaan terhadap tradisi pesantren Ahlussunnah wal Jama’ah.',
        'Melalui momentum Hari Santri, madrasah menegaskan komitmennya dalam membentuk generasi yang santun dalam perilaku, tangguh menghadapi tantangan zaman, serta siap berkontribusi positif bagi masyarakat dan bangsa.',
      ],
    },
    'screening-kesehatan': {
      category: 'Kesehatan',
      badgeClass: 'bg-secondary-soft text-secondary border-secondary/30',
      date: '14 November 2024 · UKS Madrasah',
      title: 'Screening Kesehatan Berkala Bersama Puskesmas Gempol',
      summary:
        'Pemeriksaan kesehatan rutin bekerja sama dengan tim medis Puskesmas Gempol guna memantau tumbuh kembang dan kebugaran siswa kelas VII–IX.',
      paragraphs: [
        'Unit Kesehatan Sekolah (UKS) MTs NU Hasyim Asy’ari bersinergi dengan tim tenaga kesehatan Puskesmas Gempol menyelenggarakan kegiatan screening kesehatan berkala bagi seluruh peserta didik kelas VII, VIII, dan IX.',
        'Pemeriksaan meliputi pengukuran tinggi dan berat badan, pemeriksaan kesehatan mata, telinga, gigi dan mulut, tekanan darah, serta edukasi pola makan bergizi seimbang dan perilaku hidup bersih dan sehat (PHBS) di lingkungan sekolah.',
        'Kegiatan ini merupakan wujud perhatian madrasah terhadap aspek kesehatan fisik siswa sebagai penunjang utama keberhasilan proses belajar mengajar sehari-hari.',
      ],
    },
    'kurikulum-madrasah': {
      category: 'Akademik',
      badgeClass: 'bg-accent-soft text-accent-hover border-accent/30',
      date: '05 November 2024 · Kurikulum',
      title: 'Implementasi Kurikulum Madrasah Terpadu & Pembinaan Karakter',
      summary:
        'Penguatan pembelajaran aktif yang memadukan kurikulum nasional, literasi digital, serta pembinaan keagamaan yang aplikatif.',
      paragraphs: [
        'MTs NU Hasyim Asy’ari terus menyelaraskan kurikulum nasional dengan muatan lokal keislaman khas Nahdlatul Ulama seperti kajian kitab dasar, pembiasaan tahfidz juz ‘amma, serta praktik ibadah harian.',
        'Setiap pembelajaran dirancang memperhatikan empat ranah perkembangan siswa — sosial, emosional, intelektual, dan fisik — dengan nilai-nilai spiritual sebagai payung besar yang membentuk pribadi berakhlakul karimah.',
        'Selain kegiatan intrakurikuler di kelas, peserta didik juga didorong aktif dalam asesmen berbasis komputer (Garuda CBT) serta kegiatan ekstrakurikuler untuk mengasah bakat akademik maupun non-akademik.',
      ],
    },
  };

  const newsModal = document.getElementById('news-modal');
  const modalPanel = document.getElementById('news-modal-panel');
  const modalBadge = document.getElementById('modal-news-badge');
  const modalDate = document.getElementById('modal-news-date');
  const modalTitle = document.getElementById('modal-news-title');
  const modalBody = document.getElementById('modal-news-body');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBackdrop = document.getElementById('news-modal-backdrop');
  let lastTriggerEl = null;

  function openNewsModal(articleId, triggerEl) {
    const article = NEWS_ARTICLES[articleId];
    if (!article || !newsModal) return;
    lastTriggerEl = triggerEl || null;

    if (modalBadge) {
      modalBadge.textContent = article.category;
      modalBadge.className =
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ' +
        article.badgeClass;
    }
    if (modalDate) modalDate.textContent = article.date;
    if (modalTitle) modalTitle.textContent = article.title;
    if (modalBody) {
      modalBody.innerHTML = '';
      const lead = document.createElement('p');
      lead.className = 'text-base font-medium text-ink-primary leading-relaxed';
      lead.textContent = article.summary;
      modalBody.appendChild(lead);

      article.paragraphs.forEach(function (text) {
        const p = document.createElement('p');
        p.className = 'text-[15px] text-ink-muted leading-relaxed';
        p.textContent = text;
        modalBody.appendChild(p);
      });
    }

    newsModal.classList.remove('hidden');
    newsModal.classList.add('flex');
    document.body.classList.add('overflow-hidden');
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeNewsModal() {
    if (!newsModal) return;
    newsModal.classList.add('hidden');
    newsModal.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  if (newsModal) {
    document.querySelectorAll('[data-news-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-news-id');
        openNewsModal(id, btn);
      });
    });

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeNewsModal);
    }
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', closeNewsModal);
    }
    if (modalPanel) {
      modalPanel.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    }
  }

  // Global Escape handler for drawer and modal
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (newsModal && !newsModal.classList.contains('hidden')) {
        closeNewsModal();
      }
      if (mobileDrawer && !mobileDrawer.classList.contains('hidden')) {
        setDrawerState(false);
        if (menuBtn) menuBtn.focus();
      }
    }
  });

  // --- 4. FORM "TANYA SEPUTAR PROFIL & PPDB" REAL-TIME VALIDATION ---
  const ppdbForm = document.getElementById('ppdb-inquiry-form');
  if (ppdbForm) {
    const namaInput = document.getElementById('input-nama');
    const waInput = document.getElementById('input-wa');
    const kategoriInput = document.getElementById('input-kategori');
    const pesanInput = document.getElementById('input-pesan');
    const setujuInput = document.getElementById('input-setuju');
    const successBanner = document.getElementById('form-success-banner');
    const successDetail = document.getElementById('form-success-detail');
    const waDirectLink = document.getElementById('form-wa-direct');

    const validators = {
      nama: function (val) {
        const trimmed = val.trim();
        if (!trimmed) return 'Nama lengkap wajib diisi.';
        if (trimmed.length < 3) return 'Nama lengkap minimal 3 karakter.';
        if (!/^[a-zA-ZÀ-ÿ\s'.,-]+$/.test(trimmed)) {
          return 'Nama hanya boleh berisi huruf dan tanda baca nama yang wajar.';
        }
        return '';
      },
      wa: function (val) {
        const digits = val.replace(/[\s\-()+]/g, '');
        if (!val.trim()) return 'Nomor WhatsApp wajib diisi.';
        if (!/^\d+$/.test(digits)) return 'Nomor WhatsApp hanya boleh berisi angka.';
        if (digits.length < 9 || digits.length > 15) {
          return 'Masukkan nomor WhatsApp aktif (9–15 digit, mis. 0812xxxx).';
        }
        return '';
      },
      kategori: function (val) {
        if (!val || val === '') return 'Silakan pilih salah satu kategori pertanyaan.';
        return '';
      },
      pesan: function (val) {
        const trimmed = val.trim();
        if (!trimmed) return 'Pesan atau pertanyaan wajib diisi.';
        if (trimmed.length < 10) return 'Pesan minimal 10 karakter agar mudah kami pahami.';
        return '';
      },
      setuju: function (checked) {
        if (!checked) return 'Centang persetujuan sebelum mengirim pertanyaan.';
        return '';
      },
    };

    const fields = [
      { key: 'nama', el: namaInput, type: 'text' },
      { key: 'wa', el: waInput, type: 'text' },
      { key: 'kategori', el: kategoriInput, type: 'select' },
      { key: 'pesan', el: pesanInput, type: 'textarea' },
      { key: 'setuju', el: setujuInput, type: 'checkbox' },
    ];

    function setFieldVisualError(fieldObj, errorMsg) {
      const { key, el, type } = fieldObj;
      if (!el) return;
      const errEl = document.getElementById('error-' + key);
      const helpEl = document.getElementById('helper-' + key);

      if (type === 'checkbox') {
        const boxWrap = document.getElementById('checkbox-wrap-' + key);
        if (errorMsg) {
          if (boxWrap) {
            boxWrap.classList.remove('border-border', 'bg-surface', 'border-primary');
            boxWrap.classList.add('border-status-error', 'bg-status-error-soft');
          }
          el.setAttribute('aria-invalid', 'true');
        } else {
          if (boxWrap) {
            boxWrap.classList.remove('border-status-error', 'bg-status-error-soft');
            boxWrap.classList.add(el.checked ? 'border-primary' : 'border-border', 'bg-surface');
          }
          el.setAttribute('aria-invalid', 'false');
        }
      } else {
        if (errorMsg) {
          el.classList.remove('border-border', 'bg-surface', 'focus:border-primary', 'focus:shadow-focus-primary');
          el.classList.add('border-status-error', 'bg-status-error-soft', 'focus:border-status-error', 'focus:shadow-focus-error');
          el.setAttribute('aria-invalid', 'true');
        } else {
          el.classList.remove('border-status-error', 'bg-status-error-soft', 'focus:border-status-error', 'focus:shadow-focus-error');
          el.classList.add('border-border', 'bg-surface', 'focus:border-primary', 'focus:shadow-focus-primary');
          el.setAttribute('aria-invalid', 'false');
        }
      }

      if (errEl && helpEl) {
        if (errorMsg) {
          errEl.textContent = errorMsg;
          errEl.classList.remove('hidden');
          helpEl.classList.add('hidden');
        } else {
          errEl.textContent = '';
          errEl.classList.add('hidden');
          helpEl.classList.remove('hidden');
        }
      }
    }

    function validateField(fieldObj) {
      const value = fieldObj.type === 'checkbox' ? fieldObj.el.checked : fieldObj.el.value;
      const errorMsg = validators[fieldObj.key](value);
      setFieldVisualError(fieldObj, errorMsg);
      return errorMsg === '';
    }

    // Real-time validation listeners
    fields.forEach(function (fieldObj) {
      if (!fieldObj.el) return;
      const eventName = fieldObj.type === 'select' || fieldObj.type === 'checkbox' ? 'change' : 'input';

      fieldObj.el.addEventListener('blur', function () {
        fieldObj.touched = true;
        validateField(fieldObj);
      });

      fieldObj.el.addEventListener(eventName, function () {
        // Always update checkbox container border & validate immediately if previously touched or on change
        if (fieldObj.touched || fieldObj.type === 'checkbox' || fieldObj.type === 'select') {
          validateField(fieldObj);
        }
        if (successBanner && !successBanner.classList.contains('hidden')) {
          successBanner.classList.add('hidden');
        }
      });
    });

    ppdbForm.addEventListener('submit', function (e) {
      e.preventDefault();
      let allValid = true;
      let firstInvalidEl = null;

      fields.forEach(function (fieldObj) {
        fieldObj.touched = true;
        const ok = validateField(fieldObj);
        if (!ok) {
          allValid = false;
          if (!firstInvalidEl) firstInvalidEl = fieldObj.el;
        }
      });

      if (!allValid) {
        if (firstInvalidEl) firstInvalidEl.focus();
        return;
      }

      // Build confirmation message + WhatsApp direct shortcut
      const nama = namaInput.value.trim();
      const wa = waInput.value.trim();
      const kategori = kategoriInput.options[kategoriInput.selectedIndex].text;
      const pesan = pesanInput.value.trim();

      if (successDetail) {
        successDetail.textContent =
          'Terima kasih, ' +
          nama +
          '. Pertanyaan kategori "' +
          kategori +
          '" telah tercatat. Tim Sekretariat akan menghubungi nomor WhatsApp ' +
          wa +
          ' pada jam layanan.';
      }

      if (waDirectLink) {
        const waMsg = encodeURIComponent(
          "Assalamu'alaikum Admin MTs NU Hasyim Asy'ari,\n" +
            'Nama: ' + nama + '\n' +
            'No. WA: ' + wa + '\n' +
            'Kategori: ' + kategori + '\n' +
            'Pertanyaan: ' + pesan
        );
        waDirectLink.href = 'https://wa.me/6285331018090?text=' + waMsg;
      }

      if (successBanner) {
        successBanner.classList.remove('hidden');
        successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      ppdbForm.reset();
      fields.forEach(function (fieldObj) {
        fieldObj.touched = false;
        setFieldVisualError(fieldObj, '');
      });
    });
  }
})();
