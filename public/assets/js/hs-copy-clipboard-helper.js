(function () {
  window.addEventListener('load', () => {
    const $clipboards = document.querySelectorAll('.js-clipboard');
    $clipboards.forEach((el) => {
      if (typeof ClipboardJS === 'undefined') return;
      const clipboard = new ClipboardJS(el, {
        text: (trigger) => {
          const clipboardText = trigger.dataset.clipboardText;

          if (clipboardText) return clipboardText;

          const clipboardTarget = trigger.dataset.clipboardTarget;
          const $element = document.querySelector(clipboardTarget);

          if (!$element) return '';

          if (
            $element.tagName === 'SELECT'
            || $element.tagName === 'INPUT'
            || $element.tagName === 'TEXTAREA'
          ) return $element.value;
          else return $element.textContent;
        }
      });
      clipboard.on('success', () => {
        const $default = el.querySelector('.js-clipboard-default');
        const $success = el.querySelector('.js-clipboard-success');
        const $successText = el.querySelector('.js-clipboard-success-text');
        const successText = el.dataset.clipboardSuccessText || '';
        const tooltip = el.closest('.hs-tooltip');
        let oldSuccessText;

        if ($successText) {
          oldSuccessText = $successText.textContent;
          $successText.textContent = successText;
        }
        if ($default && $success) {
          $default.style.display = 'none';
          $success.style.display = 'block';
        }
        if (tooltip && typeof HSTooltip !== 'undefined') HSTooltip.show(tooltip);

        setTimeout(function () {
          if ($successText && oldSuccessText) $successText.textContent = oldSuccessText;
          if (tooltip && typeof HSTooltip !== 'undefined') HSTooltip.hide(tooltip);
          if ($default && $success) {
            $success.style.display = '';
            $default.style.display = '';
          }
        }, 800);
      });
    });
  });
})();

/**
 * ============================================================================
 * FITUR GLOBAL SEPATUSTORE (AKTIF OTOMATIS DI SEMUA HALAMAN WEB)
 * 1. Mode Terang & Malam (Light / Dark Mode)
 * 2. Pilih Bahasa (Bahasa Indonesia & English)
 * 3. Navigasi Logo SepatuStore & My Order Otomatis di Semua Halaman
 * ============================================================================
 */
(function () {
  // 1. Terapkan tema yang tersimpan di localStorage secepat mungkin
  const applySavedThemeImmediate = () => {
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('hs_theme') || 'light';
    const isDark =
      savedTheme === 'dark' ||
      (savedTheme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    html.classList.remove('light', 'dark', 'default', 'auto');
    html.classList.add(isDark ? 'dark' : 'light');
  };

  applySavedThemeImmediate();

  const initSepatuStoreGlobal = () => {
    const html = document.documentElement;

    // -------------------------------------------------------------------------
    // A. MODE TERANG & MALAM (DARK / LIGHT MODE) DI SEMUA HALAMAN
    // -------------------------------------------------------------------------
    const setAppearance = (theme) => {
      localStorage.setItem('hs_theme', theme);
      const isDark =
        theme === 'dark' ||
        (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);

      html.classList.remove('light', 'dark', 'default', 'auto');
      html.classList.add(isDark ? 'dark' : 'light');
    };

    document.querySelectorAll('[data-hs-theme-click-value]').forEach((button) => {
      if (button.dataset.themeBound === 'true') return;
      button.dataset.themeBound = 'true';
      button.classList.add('cursor-pointer');

      button.addEventListener('click', (e) => {
        e.preventDefault();
        const targetTheme = button.getAttribute('data-hs-theme-click-value');
        if (targetTheme) {
          setAppearance(targetTheme);
        }
      });
    });

    // -------------------------------------------------------------------------
    // B. PERBAIKAN OTOMATIS LINK LOGO SEPATUSTORE & MY ORDER DI HALAMAN LAIN
    // -------------------------------------------------------------------------
    document.querySelectorAll('a[href*="shop-marketplace/index.html"]').forEach((logoLink) => {
      logoLink.setAttribute('href', '/');
    });

    document.querySelectorAll('header a[href="#"]').forEach((link) => {
      const label = link.textContent.trim().toLowerCase();
      if (label === 'my order' || label === 'pesanan saya') {
        link.setAttribute('href', '/check-booking');
      }
    });

    // -------------------------------------------------------------------------
    // C. PILIH BAHASA (INDONESIA & ENGLISH) OTOMATIS DI SEMUA HALAMAN
    // -------------------------------------------------------------------------
    let switcherBtn = document.getElementById('lang-switcher-btn');
    let dropdownMenu = document.getElementById('lang-dropdown-menu');

    // Jika halaman belum punya dropdown bahasa (masih tombol bawaan template), buat otomatis
    if (!switcherBtn) {
      const rawLangBtn = document.querySelector('[data-hs-overlay="#hs-pro-shmnrsm"]');
      if (rawLangBtn && rawLangBtn.parentElement) {
        const parentLi = rawLangBtn.parentElement;
        parentLi.classList.add('relative');

        rawLangBtn.id = 'lang-switcher-btn';
        rawLangBtn.removeAttribute('data-hs-overlay');
        rawLangBtn.classList.add('cursor-pointer');
        rawLangBtn.innerHTML = `
          <img id="lang-current-flag" class="shrink-0 size-3.5 rounded-full" src="/assets/vendor/svg-country-flags/png250px/id.png" alt="Bahasa Indonesia">
          <span id="lang-current-label">Indonesia · IDR</span>
          <svg class="shrink-0 size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m6 9 6 6 6-6"/>
          </svg>
        `;

        const menuDiv = document.createElement('div');
        menuDiv.id = 'lang-dropdown-menu';
        menuDiv.className = 'hidden absolute end-0 top-full mt-2 w-44 bg-white border border-gray-200 rounded-xl shadow-lg z-50 p-1 dark:bg-neutral-900 dark:border-neutral-700';
        menuDiv.innerHTML = `
          <button type="button" data-lang-select="id" class="w-full flex items-center gap-x-2 py-2 px-3 rounded-lg text-xs text-gray-800 hover:bg-gray-100 focus:outline-hidden dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer">
            <img class="shrink-0 size-3.5 rounded-full" src="/assets/vendor/svg-country-flags/png250px/id.png" alt="Indonesia">
            <span>Indonesia · IDR</span>
          </button>
          <button type="button" data-lang-select="en" class="w-full flex items-center gap-x-2 py-2 px-3 rounded-lg text-xs text-gray-800 hover:bg-gray-100 focus:outline-hidden dark:text-neutral-200 dark:hover:bg-neutral-800 cursor-pointer">
            <img class="shrink-0 size-3.5 rounded-full" src="/assets/vendor/svg-country-flags/png250px/us.png" alt="English">
            <span>English · USD</span>
          </button>
        `;
        parentLi.appendChild(menuDiv);

        switcherBtn = rawLangBtn;
        dropdownMenu = menuDiv;
      }
    }

    const translations = {
      id: {
        flag: '/assets/vendor/svg-country-flags/png250px/id.png',
        label: 'Indonesia · IDR',
        texts: {
          catalog: 'Katalog',
          my_order: 'Pesanan Saya',
          cart: 'Keranjang',
          latest_shoes: 'Sepatu Terbaru',
          empty_shoes: 'Belum ada sepatu tersedia.',
          see_more: 'Lihat lainnya',
          footer_products: 'Produk',
          express_shipping: 'Pengiriman Ekspres ⚡',
          apparel: 'Pakaian',
          luxury: 'Koleksi Mewah',
          electronics_collectibles: 'Elektronik & Koleksi',
          footer_about: 'Tentang Kami',
          our_story: 'Cerita Kami',
          blog_news: 'Blog & Berita',
          privacy_policy: 'Kebijakan Privasi',
          terms_conditions: 'Syarat & Ketentuan',
          footer_help: 'Bantuan',
          customer_service: 'Layanan Pelanggan',
          events_partnership: 'Acara & Kemitraan',
          download_app: 'Unduh Aplikasi Sepatu Store',
          download_on: 'Unduh di',
          get_it_on: 'Dapatkan di',
          stay_connected: 'Tetap Terhubung',
          all_rights_reserved: 'Hak Cipta Dilindungi',
          add_to_cart: '+ Keranjang',
          cart_title: 'Keranjang Belanja',
          clear_cart: 'Kosongkan',
          cart_empty: 'Keranjang belanja masih kosong.',
          cart_total: 'Total Harga:',
          checkout_now: 'Checkout Sekarang',
          shoe_categories: 'Kategori SepatuStore'
        },
        placeholders: {
          search_placeholder: 'Cari sepatu di SepatuStore...'
        }
      },
      en: {
        flag: '/assets/vendor/svg-country-flags/png250px/us.png',
        label: 'English · USD',
        texts: {
          catalog: 'Catalog',
          my_order: 'My Order',
          cart: 'Cart',
          latest_shoes: 'Latest Shoes',
          empty_shoes: 'No shoes available yet.',
          see_more: 'See more',
          footer_products: 'Products',
          express_shipping: 'Express Shipping ⚡',
          apparel: 'Apparel',
          luxury: 'Luxury',
          electronics_collectibles: 'Electronics & Collectibles',
          footer_about: 'About',
          our_story: 'Our Story',
          blog_news: 'Blog & News',
          privacy_policy: 'Privacy Policy',
          terms_conditions: 'Terms and Conditions',
          footer_help: 'Help',
          customer_service: 'Customer Service',
          events_partnership: 'Events & Partnership',
          download_app: 'Download Sepatu Store App',
          download_on: 'Download on the',
          get_it_on: 'Get it on',
          stay_connected: 'Stay connected',
          all_rights_reserved: 'All Rights Reserved',
          add_to_cart: '+ Add to Cart',
          cart_title: 'Shopping Cart',
          clear_cart: 'Clear all',
          cart_empty: 'Your cart is currently empty.',
          cart_total: 'Total Price:',
          checkout_now: 'Checkout Now',
          shoe_categories: 'SepatuStore Categories'
        },
        placeholders: {
          search_placeholder: 'Search Preline'
        }
      }
    };

    // Pasangan kata otomatis untuk menerjemahkan halaman lain (Detail, Search, Category, Booking, Check Booking, Payment)
    const autoPairs = [
      ['Catalog', 'Katalog'],
      ['My Order', 'Pesanan Saya'],
      ['Cart', 'Keranjang'],
      ['See more', 'Lihat lainnya'],
      ['Shop by categories', 'Belanja berdasarkan kategori'],
      ['Explore your Interests', 'Jelajahi produk pilihan'],
      ['No shoes in this category.', 'Belum ada sepatu di kategori ini.'],
      ['This is a placeholder loader.', 'Ini adalah pemuat placeholder.'],
      ['This conent is empty.', 'Konten ini kosong.'],
      ['Product photo is not available.', 'Foto produk belum tersedia.'],
      ['Previous', 'Sebelumnya'],
      ['Next', 'Berikutnya'],
      ['Favorite', 'Favorit'],
      ['Size', 'Ukuran'],
      ['Ukuran belum tersedia.', 'No sizes available.'],
      ['View all', 'Lihat semua'],
      ['No other products are available.', 'Belum ada produk lain tersedia.'],
      ['Explore more', 'Jelajahi lainnya'],
      ['No categories are available.', 'Belum ada kategori tersedia.'],
      ['Shop by brands', 'Belanja berdasarkan merek'],
      ['No brands are available.', 'Belum ada merek tersedia.'],
      ['Complete Name', 'Nama Lengkap'],
      ['Email Address', 'Alamat Email'],
      ['Promo code', 'Kode promo'],
      ['Redeem', 'Tukarkan'],
      ['Subtotal:', 'Subtotal:'],
      ['Discount:', 'Diskon:'],
      ['Order total:', 'Total pesanan:'],
      ['No image', 'Tidak ada gambar'],
      ['Products', 'Produk'],
      ['Express Shipping ⚡', 'Pengiriman Ekspres ⚡'],
      ['Apparel', 'Pakaian'],
      ['Luxury', 'Koleksi Mewah'],
      ['Electronics & Collectibles', 'Elektronik & Koleksi'],
      ['About', 'Tentang Kami'],
      ['Our Story', 'Cerita Kami'],
      ['Blog & News', 'Blog & Berita'],
      ['Privacy Policy', 'Kebijakan Privasi'],
      ['Terms and Conditions', 'Syarat & Ketentuan'],
      ['Help', 'Bantuan'],
      ['Customer Service', 'Layanan Pelanggan'],
      ['Events & Partnership', 'Acara & Kemitraan'],
      ['Download Sepatu Store App', 'Unduh Aplikasi Sepatu Store'],
      ['Download on the', 'Unduh di'],
      ['Get it on', 'Dapatkan di'],
      ['Stay connected', 'Tetap Terhubung'],
      ['All Rights Reserved', 'Hak Cipta Dilindungi'],
      ['Check My Order', 'Cek Pesanan Saya'],
      ['Use your booking ID and email address to track your order.', 'Gunakan ID pesanan dan email untuk melacak pesanan Anda.'],
      ['Check Order', 'Cek Pesanan'],
      ['Booking ID', 'ID Pesanan (Booking ID)'],
      ['Phone Number', 'Nomor Telepon'],
      ['Give your product a short and clear name.', 'Masukkan nama lengkap Anda.'],
      ['Booking Details', 'Rincian Pesanan'],
      ['Your Order', 'Pesanan Anda'],
      ['Checkout At', 'Waktu Checkout'],
      ['Pending', 'Menunggu'],
      ['Success', 'Berhasil'],
      ['Brand', 'Merek'],
      ['Brand:', 'Merek:'],
      ['Price', 'Harga'],
      ['Quantity', 'Jumlah'],
      ['Quantity:', 'Jumlah:'],
      ['Shoe Size', 'Ukuran Sepatu'],
      ['Name', 'Nama'],
      ['Phone No.', 'No. Telepon'],
      ['Email', 'Email'],
      ['Delivery to', 'Alamat Pengiriman'],
      ['Call Customer Service', 'Hubungi Layanan Pelanggan'],
      ['Shipping Address', 'Alamat Pengiriman'],
      ['Full Address', 'Alamat Lengkap'],
      ['Type your full address', 'Masukkan alamat lengkap'],
      ["What's your phone number", 'Masukkan nomor telepon'],
      ['City', 'Kota'],
      ['Type your city', 'Masukkan kota'],
      ['Post Code', 'Kode Pos'],
      ['Type your post code', 'Masukkan kode pos'],
      ['Information Privacy', 'Privasi Informasi'],
      ['We will not share your information with anyone. Your information is safe with us.', 'Kami tidak akan membagikan informasi Anda kepada siapa pun. Data Anda aman bersama kami.'],
      ['Prev', 'Sebelumnya'],
      ['Continue', 'Lanjutkan'],
      ['Product Summary', 'Ringkasan Produk'],
      ['Category:', 'Kategori:'],
      ['Size:', 'Ukuran:'],
      ['Sub Total:', 'Subtotal:'],
      ['Promo Code:', 'Kode Promo:'],
      ['Discount:', 'Diskon:'],
      ['Delivery:', 'Pengiriman:'],
      ['Grand Total:', 'Total Keseluruhan:'],
      ['Send Payment to', 'Kirim Pembayaran ke'],
      ['Upload Payment Proof', 'Unggah Bukti Pembayaran'],
      ['Add an attachment', 'Tambahkan lampiran'],
      ['JPG/JPEG or PNG, up to 2 MB.', 'JPG/JPEG atau PNG, maksimal 2 MB.'],
      ['Secure & Confidential', 'Aman & Rahasia'],
      ['Your payment proof will be encrypted and used solely for transaction verification.', 'Bukti pembayaran Anda dienkripsi dan hanya digunakan untuk verifikasi transaksi.'],
      ['Cancel', 'Batal'],
      ['Confirm Now', 'Konfirmasi Sekarang'],
      ['Order confirmed', 'Pesanan dikonfirmasi'],
      ['🎉 Order confirmed', '🎉 Pesanan dikonfirmasi'],
      ['Thank you for your order!', 'Terima kasih atas pesanan Anda!'],
      ['We will check your order, please check your order status periodically.', 'Kami akan memeriksa pesanan Anda. Silakan periksa status pesanan secara berkala.'],
      ['Copy ID', 'Salin ID'],
      ['Copied!', 'Tersalin!'],
      ['Copy failed', 'Gagal menyalin'],
      ['Continue shopping', 'Lanjutkan Belanja'],
      ['Find Booking', 'Cari Pesanan'],
      ['Buy Now', 'Beli Sekarang'],
      ['Order Summary', 'Ringkasan Pesanan'],
      ['Continue to Payment', 'Lanjut ke Pembayaran'],
      ['Confirm Payment', 'Konfirmasi Pembayaran'],
      ['View Booking', 'Lihat Pesanan'],
      ['Customer Information', 'Informasi Pembeli'],
      ['Delivery Address', 'Alamat Pengiriman'],
      ['Payment Details', 'Rincian Pembayaran'],
      ['Select Size', 'Pilih Ukuran'],
      ['Description', 'Deskripsi']
    ];

    const applyLanguage = (lang) => {
      const selectedLanguage = lang === 'en' ? 'en' : 'id';
      const config = translations[selectedLanguage];
      localStorage.setItem('hs_lang', selectedLanguage);
      document.documentElement.lang = selectedLanguage;

      const currentFlag = document.getElementById('lang-current-flag');
      const currentLabel = document.getElementById('lang-current-label');

      if (currentFlag) {
        currentFlag.src = config.flag;
        currentFlag.alt = config.label;
      }
      if (currentLabel) {
        currentLabel.textContent = config.label;
      }

      // 1. Terjemahkan elemen yang memiliki atribut data-i18n
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (config.texts[key]) {
          el.textContent = config.texts[key];
        }
      });

      // 2. Terjemahkan placeholder kolom pencarian di semua halaman
      document.querySelectorAll('input[name="keyword"], [data-i18n-placeholder]').forEach((el) => {
        el.setAttribute('placeholder', config.placeholders.search_placeholder);
      });

      // 3. Terjemahkan otomatis teks di halaman lain yang belum memiliki data-i18n
      const textMap = {};
      autoPairs.forEach(([enText, idText]) => {
        if (selectedLanguage === 'id') {
          textMap[enText] = idText;
        } else {
          textMap[idText] = enText;
        }
      });

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let textNode;

      while ((textNode = walker.nextNode())) {
        const parent = textNode.parentElement;
        const currentText = textNode.nodeValue;
        const cleanText = currentText.trim();

        if (!parent || parent.closest('script, style, noscript, [data-i18n]') || !textMap[cleanText]) {
          continue;
        }

        const textStart = currentText.indexOf(cleanText);
        textNode.nodeValue = `${currentText.slice(0, textStart)}${textMap[cleanText]}${currentText.slice(textStart + cleanText.length)}`;
      }

      document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach((el) => {
        if (el.hasAttribute('data-i18n-placeholder')) return;

        const placeholder = el.getAttribute('placeholder').trim();
        if (textMap[placeholder]) {
          el.setAttribute('placeholder', textMap[placeholder]);
        }
      });

      document.querySelectorAll('[aria-label], [title]').forEach((el) => {
        ['aria-label', 'title'].forEach((attribute) => {
          const value = el.getAttribute(attribute);
          if (value && textMap[value.trim()]) {
            el.setAttribute(attribute, textMap[value.trim()]);
          }
        });
      });

      document.querySelectorAll('[data-lang-select]').forEach((btn) => {
        const isSelected = btn.getAttribute('data-lang-select') === selectedLanguage;
        btn.classList.toggle('font-semibold', isSelected);
        btn.classList.toggle('bg-gray-100', isSelected);
        btn.classList.toggle('dark:bg-neutral-800', isSelected);
      });
    };

    if (
      switcherBtn &&
      dropdownMenu &&
      switcherBtn.dataset.globalLangBound !== 'true' &&
      !switcherBtn.hasAttribute('data-page-language-switcher')
    ) {
      switcherBtn.dataset.globalLangBound = 'true';

      switcherBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = dropdownMenu.classList.toggle('hidden');
        switcherBtn.setAttribute('aria-expanded', String(!isHidden));
      });

      document.querySelectorAll('[data-lang-select]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const selectedLang = btn.getAttribute('data-lang-select');
          applyLanguage(selectedLang);
          dropdownMenu.classList.add('hidden');
          switcherBtn.setAttribute('aria-expanded', 'false');
        });
      });

      document.addEventListener('click', (e) => {
        if (!dropdownMenu.contains(e.target) && !switcherBtn.contains(e.target)) {
          dropdownMenu.classList.add('hidden');
          switcherBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    const savedLang = localStorage.getItem('hs_lang') || 'id';
    applyLanguage(savedLang);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSepatuStoreGlobal);
  } else {
    initSepatuStoreGlobal();
  }
})();