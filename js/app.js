/* ==========================================================================
   RobeTech Aksesoris - Logika Aplikasi Toko
   Penyimpanan menggunakan localStorage:
   - robetech_produk
   - robetech_pesanan
   - robetech_pesan
   ========================================================================== */

const KEY_PRODUK = 'robetech_produk';
const KEY_PESANAN = 'robetech_pesanan';
const KEY_KERANJANG = 'robetech_keranjang';
const KEY_PESAN_KONTAK = 'robetech_pesan';
const GAMBAR_DEFAULT = 'assets/img/mouse.jpg';

// Data awal (seed) 8 produk aksesoris gadget
const PRODUK_DEFAULT = [
  {
    id: 1,
    nama: 'Mouse Wireless Silent Ergonomis',
    kategori: 'Mouse',
    harga: 135000,
    diskon: 15,
    stok: 18,
    gambar: 'assets/img/mouse.jpg',
    deskripsi: 'Mouse wireless 2.4GHz dengan klik senyap, DPI dapat diatur, dan nyaman digenggam seharian.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech M100 Silent',
      'Konektivitas': 'Wireless 2.4GHz (USB Nano Receiver)',
      'Fitur Utama': 'Tombol Silent Click, 800 / 1200 / 1600 DPI',
      'Kompatibilitas': 'Windows 10/11, macOS, Linux',
      'Isi Paket': '1x Mouse Wireless, 1x USB Receiver, 1x Baterai AA',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  },
  {
    id: 2,
    nama: 'Keyboard Mechanical Compact TKL',
    kategori: 'Keyboard',
    harga: 385000,
    diskon: 20,
    stok: 12,
    gambar: 'assets/img/keyboard.jpg',
    deskripsi: 'Keyboard mechanical 87 tombol dengan switch responsif dan lampu latar yang rapi untuk coding maupun gaming.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech K87 TKL',
      'Konektivitas': 'Kabel USB Type-C Lepas-Pasang (1.5m)',
      'Fitur Utama': '87 Tombol, Tactile Brown Switch, White Backlight',
      'Kompatibilitas': 'Windows, macOS, Android (via OTG)',
      'Isi Paket': '1x Keyboard TKL, 1x Kabel Type-C, 1x Keycap Puller',
      'Garansi': 'Garansi Toko 1 Tahun'
    }
  },
  {
    id: 3,
    nama: 'Headset Stereo Gaming & Meeting',
    kategori: 'Audio',
    harga: 245000,
    diskon: 0,
    stok: 15,
    gambar: 'assets/img/headset.jpg',
    deskripsi: 'Headset over-ear dengan bantalan empuk, suara jernih, dan mikrofon noise-canceling.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech H50 Studio',
      'Konektivitas': 'Jack Audio 3.5mm + Splitter PC',
      'Fitur Utama': 'Driver 40mm, Mikrofon Noise-Canceling, Kontrol Volume',
      'Kompatibilitas': 'PC, Laptop, Smartphone, Konsol',
      'Isi Paket': '1x Headset, 1x Kabel Splitter 3.5mm, Panduan Pengguna',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  },
  {
    id: 4,
    nama: 'Powerbank Slim 10000mAh Fast Charge',
    kategori: 'Charger & Kabel',
    harga: 195000,
    diskon: 10,
    stok: 20,
    gambar: 'assets/img/powerbank.jpg',
    deskripsi: 'Powerbank ringkas berkapasitas 10000mAh dengan dukungan pengisian cepat USB-C dan dual output.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech PB10 Slim',
      'Konektivitas': '1x USB-C PD 20W, 2x USB-A QC 18W',
      'Fitur Utama': 'Kapasitas 10000mAh, Indikator LED, Proteksi Overcharge',
      'Kompatibilitas': 'Semua Smartphone & Tablet (Android / iOS)',
      'Isi Paket': '1x Powerbank 10000mAh, 1x Kabel USB-C Pendek',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  },
  {
    id: 5,
    nama: 'Kabel Data Braided Type-C 100W',
    kategori: 'Charger & Kabel',
    harga: 65000,
    diskon: 0,
    stok: 35,
    gambar: 'assets/img/kabel-typec.jpg',
    deskripsi: 'Kabel USB-C berlapis nilon braided anti-kusut, mendukung fast charging dan transfer data cepat.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech C100 Braided',
      'Konektivitas': 'USB-C to USB-C (Panjang 1.5 Meter)',
      'Fitur Utama': 'Daya hingga 100W PD, Transfer Data 480Mbps',
      'Kompatibilitas': 'Laptop USB-C, Smartphone, Tablet, Powerbank',
      'Isi Paket': '1x Kabel Braided 1.5m, 1x Pengikat Kabel Velcro',
      'Garansi': 'Garansi Toko 3 Bulan'
    }
  },
  {
    id: 6,
    nama: 'Stand Laptop Aluminium Lipat',
    kategori: 'Aksesoris Laptop',
    harga: 160000,
    diskon: 15,
    stok: 14,
    gambar: 'assets/img/stand-laptop.jpg',
    deskripsi: 'Penyangga laptop berbahan aluminium kokoh dengan 6 tingkat ketinggian untuk posisi kerja ergonomis.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech LS-06 Pro',
      'Konektivitas': 'Mekanik Lipat 6 Level Kemiringan',
      'Fitur Utama': 'Material Aluminium Alloy, Bantalan Silikon Anti-Selip',
      'Kompatibilitas': 'Laptop & Tablet ukuran 10 - 16 Inci',
      'Isi Paket': '1x Stand Laptop Aluminium, 1x Kantong Penyimpanan',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  },
  {
    id: 7,
    nama: 'Desk Mat & Mousepad Anti-Slip',
    kategori: 'Aksesoris Laptop',
    harga: 85000,
    diskon: 0,
    stok: 25,
    gambar: 'assets/img/mousepad.jpg',
    deskripsi: 'Alas meja luas berbahan kain halus dan dasar karet anti-selip agar gerakan mouse lebih presisi.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech DeskMat XL',
      'Konektivitas': 'Ukuran 80 x 30 cm, Ketebalan 3mm',
      'Fitur Utama': 'Permukaan Speed-Control, Jahitan Tepi Rapi, Anti-Slip',
      'Kompatibilitas': 'Semua Jenis Mouse Optik & Laser',
      'Isi Paket': '1x Desk Mat RobeTech 80x30cm',
      'Garansi': 'Garansi Toko 3 Bulan'
    }
  },
  {
    id: 8,
    nama: 'USB-C Hub 6-in-1 HDMI & Card Reader',
    kategori: 'Aksesoris Laptop',
    harga: 225000,
    diskon: 10,
    stok: 10,
    gambar: 'assets/img/usb-hub.jpg',
    deskripsi: 'Adapter multifungsi USB-C dengan port HDMI 4K, 3x USB 3.0, slot SD Card, dan Power Delivery.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech Hub 6-in-1',
      'Konektivitas': 'USB-C Plug & Play (Bodi Aluminium)',
      'Fitur Utama': 'HDMI 4K@30Hz, 3x USB 3.0, SD/TF Reader, PD 100W',
      'Kompatibilitas': 'Laptop USB-C, MacBook, iPad Pro, Smartphone OTG',
      'Isi Paket': '1x USB-C Hub 6-in-1, Panduan Singkat',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  },
  {
    id: 9,
    nama: 'Mouse Gaming Kabel Ringan 6400 DPI',
    kategori: 'Mouse',
    harga: 165000,
    diskon: 15,
    stok: 14,
    gambar: 'assets/img/mouse-gaming.jpg',
    deskripsi: 'Mouse gaming kabel braided dengan sensor presisi hingga 6400 DPI, bobot ringan, dan desain ergonomis.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech G200 Pulse',
      'Konektivitas': 'Kabel USB Braided 1.8m',
      'Fitur Utama': 'Sensor Optik 800-6400 DPI, 6 Tombol Responsif',
      'Kompatibilitas': 'Windows, macOS, Linux',
      'Isi Paket': '1x Mouse Gaming, Buku Panduan',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  },
  {
    id: 10,
    nama: 'Keyboard Wireless Slim Compact',
    kategori: 'Keyboard',
    harga: 245000,
    diskon: 0,
    stok: 12,
    gambar: 'assets/img/keyboard-slim.jpg',
    deskripsi: 'Keyboard wireless tipis dengan tombol scissor-switch yang senyap, ringan dibawa kuliah atau kerja di kafe.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech SlimKey S1',
      'Konektivitas': 'Dual Mode Bluetooth 5.0 & 2.4GHz',
      'Fitur Utama': 'Desain Ultra-Slim, Baterai Isi Ulang Type-C',
      'Kompatibilitas': 'Windows, macOS, iPadOS, Android',
      'Isi Paket': '1x Keyboard Slim, Kabel Type-C, Receiver USB',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  },
  {
    id: 11,
    nama: 'TWS Earbuds Wireless Low Latency',
    kategori: 'Audio',
    harga: 195000,
    diskon: 20,
    stok: 22,
    gambar: 'assets/img/tws-earbuds.jpg',
    deskripsi: 'Earbuds wireless Bluetooth 5.3 dengan suara bass jernih, mode low latency, dan charging case ringkas.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech Pods Air',
      'Konektivitas': 'Bluetooth 5.3 (Jarak hingga 10m)',
      'Fitur Utama': 'Touch Control, Baterai Case 24 Jam, ENC Mic',
      'Kompatibilitas': 'Android, iOS, Laptop Bluetooth',
      'Isi Paket': '1x TWS + Case, Kabel Type-C, Eartips S/M/L',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  },
  {
    id: 12,
    nama: 'Speaker Bluetooth Desktop Mini',
    kategori: 'Audio',
    harga: 175000,
    diskon: 10,
    stok: 9,
    gambar: 'assets/img/speaker-mini.jpg',
    deskripsi: 'Speaker meja ringkas dengan suara stereo bertenaga untuk mendengarkan musik, film, dan rapat online.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech SoundCube Mini',
      'Konektivitas': 'Bluetooth 5.1 & AUX 3.5mm',
      'Fitur Utama': 'Driver 5W Full-Range, Baterai Tahan 8 Jam',
      'Kompatibilitas': 'Laptop, PC, Smartphone, Tablet',
      'Isi Paket': '1x Speaker Mini, Kabel Charge Type-C, Kabel AUX',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  },
  {
    id: 13,
    nama: 'Charger GaN 65W Dual USB-C Fast Charging',
    kategori: 'Charger & Kabel',
    harga: 215000,
    diskon: 15,
    stok: 16,
    gambar: 'assets/img/charger-gan.jpg',
    deskripsi: 'Kepala charger teknologi GaN 65W ringkas dengan 2 port USB-C untuk mengisi daya laptop dan HP bersamaan.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech GaN 65W Pro',
      'Konektivitas': '2x Port USB-C Power Delivery + 1x USB-A',
      'Fitur Utama': 'Output Maksimal 65W, Proteksi Overheat',
      'Kompatibilitas': 'Laptop USB-C, MacBook, iPhone, Android',
      'Isi Paket': '1x Adapter Charger GaN 65W',
      'Garansi': 'Garansi Toko 1 Tahun'
    }
  },
  {
    id: 14,
    nama: 'Sleeve Tas Laptop 14 Inch Anti Air',
    kategori: 'Aksesoris Laptop',
    harga: 125000,
    diskon: 0,
    stok: 20,
    gambar: 'assets/img/laptop-sleeve.jpg',
    deskripsi: 'Tas sleeve laptop 14 inch berbahan tahan cipratan air dengan busa pelindung lembut dan kantong tambahan.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech Sleeve 14',
      'Konektivitas': 'Kompartemen Utama + Saku Resleting Depan',
      'Fitur Utama': 'Lapisan Microfiber Lembut & Bahan Water-Resistant',
      'Kompatibilitas': 'Laptop / Ultrabook ukuran 13 - 14.2 inch',
      'Isi Paket': '1x Laptop Sleeve 14 Inch',
      'Garansi': 'Garansi Toko 3 Bulan'
    }
  },
  {
    id: 15,
    nama: 'Webcam Full HD 1080p Autofocus',
    kategori: 'Aksesoris Laptop',
    harga: 235000,
    diskon: 10,
    stok: 11,
    gambar: 'assets/img/webcam-hd.jpg',
    deskripsi: 'Webcam jernih resolusi Full HD 1080p dengan mikrofon internal dan klip fleksibel untuk kuliah atau meeting online.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech Cam 1080p',
      'Konektivitas': 'USB 2.0 Plug & Play (Tanpa Driver)',
      'Fitur Utama': 'Resolusi 1080p 30fps, Built-in Noise Reduction Mic',
      'Kompatibilitas': 'Windows, macOS, Zoom, Google Meet, OBS',
      'Isi Paket': '1x Webcam 1080p, Penutup Privasi Lensa',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  },
  {
    id: 16,
    nama: 'Cooling Pad Laptop Dual Fan Silent',
    kategori: 'Aksesoris Laptop',
    harga: 140000,
    diskon: 20,
    stok: 15,
    gambar: 'assets/img/cooling-pad.jpg',
    deskripsi: 'Alas pendingin laptop dengan 2 kipas besar senyap dan penampang jaring besi untuk menjaga suhu tetap stabil.',
    spesifikasi: {
      'Merek / Seri': 'RobeTech CoolPad D2',
      'Konektivitas': 'USB Powered (Tersedia Port USB Pass-Through)',
      'Fitur Utama': '2x Kipas 120mm Senyap, 2 Tingkat Kemiringan',
      'Kompatibilitas': 'Laptop ukuran 12 - 15.6 inch',
      'Isi Paket': '1x Cooling Pad, 1x Kabel USB Male-to-Male',
      'Garansi': 'Garansi Toko 6 Bulan'
    }
  }
];

/* ==========================================================================
   Helper Format, Diskon & LocalStorage
   ========================================================================== */

function formatRupiah(angka) {
  const nilai = Number(angka) || 0;
  return 'Rp ' + nilai.toLocaleString('id-ID');
}

function hitungHargaDiskon(harga, diskon) {
  const hargaAsli = Number(harga) || 0;
  const persen = Math.min(90, Math.max(0, Number(diskon) || 0));
  return Math.round(hargaAsli - (hargaAsli * persen / 100));
}

function ambilDataProduk() {
  const dataTersimpan = localStorage.getItem(KEY_PRODUK);
  if (dataTersimpan === null) {
    simpanDataProduk(PRODUK_DEFAULT);
    return [...PRODUK_DEFAULT];
  }
  try {
    const parsed = JSON.parse(dataTersimpan);
    if (!Array.isArray(parsed)) return [];
    // Pastikan data lama yang belum memiliki field diskon/spesifikasi tetap kompatibel
    const hasil = parsed.map((item) => {
      const bawaan = PRODUK_DEFAULT.find((d) => String(d.id) === String(item.id));
      const diskonFinal = item.diskon !== undefined ? item.diskon : (bawaan ? bawaan.diskon : 0);
      const spesifikasiFinal = item.spesifikasi || (bawaan ? bawaan.spesifikasi : {
        'Kategori': item.kategori || '-',
        'Kondisi': 'Baru (Original)',
        'Garansi': 'Garansi Toko 6 Bulan',
        'Pengemasan': 'Bubble Wrap & Dus Aman'
      });

      return {
        ...item,
        diskon: diskonFinal,
        spesifikasi: spesifikasiFinal
      };
    });

    // Tambahkan produk bawaan baru yang belum ada di localStorage pengguna
    let adaTambahan = false;
    PRODUK_DEFAULT.forEach((bawaan) => {
      const sudahAda = hasil.some((item) => String(item.id) === String(bawaan.id));
      if (!sudahAda) {
        hasil.push({ ...bawaan });
        adaTambahan = true;
      }
    });
    if (adaTambahan) {
      simpanDataProduk(hasil);
    }

    return hasil;
  } catch (e) {
    return [];
  }
}

function simpanDataProduk(data) {
  localStorage.setItem(KEY_PRODUK, JSON.stringify(data));
}

function ambilDataPesanan() {
  const dataTersimpan = localStorage.getItem(KEY_PESANAN);
  if (!dataTersimpan) {
    return [];
  }
  try {
    const parsed = JSON.parse(dataTersimpan);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function simpanDataPesanan(data) {
  localStorage.setItem(KEY_PESANAN, JSON.stringify(data));
}

function ambilDataKeranjang() {
  const dataTersimpan = localStorage.getItem(KEY_KERANJANG);
  if (!dataTersimpan) return [];
  try {
    const parsed = JSON.parse(dataTersimpan);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function simpanDataKeranjang(data) {
  localStorage.setItem(KEY_KERANJANG, JSON.stringify(data));
  perbaruiBadgeKeranjang();
}

function perbaruiBadgeKeranjang() {
  const badge = document.getElementById('badge-keranjang');
  if (!badge) return;

  const keranjang = ambilDataKeranjang();
  const totalItem = keranjang.reduce((sum, item) => sum + (Number(item.jumlah) || 0), 0);
  badge.textContent = totalItem;
  if (totalItem > 0) {
    badge.classList.remove('d-none');
  } else {
    badge.classList.add('d-none');
  }
}

/* ==========================================================================
   Keranjang Belanja (Bootstrap 5 Offcanvas)
   ========================================================================== */

function pastikanOffcanvasKeranjang() {
  let el = document.getElementById('offcanvasKeranjang');
  if (!el) {
    el = document.createElement('div');
    el.className = 'offcanvas offcanvas-end';
    el.tabIndex = -1;
    el.id = 'offcanvasKeranjang';
    el.setAttribute('aria-labelledby', 'offcanvasKeranjangLabel');
    el.innerHTML = `
      <div class="offcanvas-header border-bottom">
        <h5 class="offcanvas-title fw-bold d-flex align-items-center gap-2" id="offcanvasKeranjangLabel">
          <i class="bi bi-bag text-orange"></i>Keranjang Belanja
        </h5>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Tutup"></button>
      </div>
      <div class="offcanvas-body d-flex flex-column p-0">
        <div id="isi-keranjang-offcanvas" class="flex-grow-1 overflow-auto p-3"></div>
        <div class="border-top p-3 bg-light" id="footer-keranjang-offcanvas">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="fw-semibold text-secondary">Total Belanja</span>
            <span id="total-keranjang-offcanvas" class="fw-bold fs-5 text-orange">Rp 0</span>
          </div>
          <a href="checkout.html?mode=keranjang" id="btn-checkout-keranjang" class="btn btn-orange w-100 py-2 fw-semibold">
            <i class="bi bi-bag-check me-2"></i>Checkout Sekarang
          </a>
        </div>
      </div>
    `;
    document.body.appendChild(el);
  }
  return el;
}

function renderOffcanvasKeranjang() {
  pastikanOffcanvasKeranjang();
  const wadah = document.getElementById('isi-keranjang-offcanvas');
  const elTotal = document.getElementById('total-keranjang-offcanvas');
  const btnCheckout = document.getElementById('btn-checkout-keranjang');
  if (!wadah) return;

  const keranjang = ambilDataKeranjang();
  const daftarProduk = ambilDataProduk();

  if (keranjang.length === 0) {
    wadah.innerHTML = `
      <div class="text-center py-5 text-secondary">
        <i class="bi bi-bag-x fs-1 d-block mb-2 text-muted"></i>
        <p class="mb-3 small">Keranjang belanja masih kosong.</p>
        <a href="produk.html" class="btn btn-outline-orange btn-sm">Mulai Belanja</a>
      </div>
    `;
    if (elTotal) elTotal.textContent = formatRupiah(0);
    if (btnCheckout) btnCheckout.classList.add('disabled');
    return;
  }

  let totalBelanja = 0;
  wadah.innerHTML = keranjang
    .map((item) => {
      const produk = daftarProduk.find((p) => String(p.id) === String(item.produkId));
      if (!produk) return '';

      const diskon = Number(produk.diskon) || 0;
      const hargaFinal = hitungHargaDiskon(produk.harga, diskon);
      const subtotalItem = hargaFinal * Number(item.jumlah);
      totalBelanja += subtotalItem;

      return `
        <div class="d-flex gap-3 pb-3 mb-3 border-bottom align-items-center">
          <img src="${produk.gambar}" onerror="this.src='${GAMBAR_DEFAULT}'" alt="${produk.nama}" class="rounded border" style="width: 64px; height: 64px; object-fit: cover;">
          <div class="flex-grow-1 min-width-0">
            <a href="detail.html?id=${produk.id}" class="fw-semibold text-dark text-decoration-none small d-block text-truncate">${produk.nama}</a>
            <div class="text-orange fw-semibold small mb-2">${formatRupiah(hargaFinal)}</div>
            <div class="d-flex align-items-center gap-2">
              <button type="button" class="btn btn-outline-secondary btn-sm py-0 px-2" onclick="ubahJumlahKeranjang(${produk.id}, -1)">-</button>
              <span class="small fw-semibold">${item.jumlah}</span>
              <button type="button" class="btn btn-outline-secondary btn-sm py-0 px-2" onclick="ubahJumlahKeranjang(${produk.id}, 1)">+</button>
              <button type="button" class="btn btn-link text-danger btn-sm ms-auto p-0 text-decoration-none" onclick="hapusDariKeranjang(${produk.id})" title="Hapus">
                <i class="bi bi-trash"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  if (elTotal) elTotal.textContent = formatRupiah(totalBelanja);
  if (btnCheckout) btnCheckout.classList.remove('disabled');
}

function bukaKeranjang() {
  renderOffcanvasKeranjang();
  const el = pastikanOffcanvasKeranjang();
  bootstrap.Offcanvas.getOrCreateInstance(el).show();
}

function tambahKeKeranjang(idProduk, jumlah = 1) {
  const daftarProduk = ambilDataProduk();
  const produk = daftarProduk.find((p) => String(p.id) === String(idProduk));
  if (!produk) return;

  if (Number(produk.stok) <= 0) {
    tampilModalInfo('Stok Habis', `Maaf, stok <strong>${produk.nama}</strong> sedang habis.`, 'error');
    return;
  }

  const keranjang = ambilDataKeranjang();
  const idx = keranjang.findIndex((item) => String(item.produkId) === String(idProduk));

  if (idx !== -1) {
    const jumlahBaru = Number(keranjang[idx].jumlah) + Number(jumlah);
    if (jumlahBaru > Number(produk.stok)) {
      tampilModalInfo('Stok Maksimal', `Stok <strong>${produk.nama}</strong> hanya tersedia ${produk.stok} unit.`, 'error');
      return;
    }
    keranjang[idx].jumlah = jumlahBaru;
  } else {
    keranjang.push({ produkId: produk.id, jumlah: Number(jumlah) });
  }

  simpanDataKeranjang(keranjang);
  bukaKeranjang();
}

function tambahKeKeranjangDariDetail() {
  if (window.produkDetailAktifId) {
    tambahKeKeranjang(window.produkDetailAktifId, 1);
  }
}

function ubahJumlahKeranjang(idProduk, delta) {
  const daftarProduk = ambilDataProduk();
  const produk = daftarProduk.find((p) => String(p.id) === String(idProduk));
  const keranjang = ambilDataKeranjang();
  const idx = keranjang.findIndex((item) => String(item.produkId) === String(idProduk));
  if (idx === -1) return;

  const jumlahBaru = Number(keranjang[idx].jumlah) + delta;
  if (jumlahBaru <= 0) {
    keranjang.splice(idx, 1);
  } else if (produk && jumlahBaru > Number(produk.stok)) {
    tampilModalInfo('Stok Maksimal', `Sisa stok <strong>${produk.nama}</strong> hanya ${produk.stok} unit.`, 'error');
    return;
  } else {
    keranjang[idx].jumlah = jumlahBaru;
  }

  simpanDataKeranjang(keranjang);
  renderOffcanvasKeranjang();
}

function hapusDariKeranjang(idProduk) {
  const keranjang = ambilDataKeranjang().filter((item) => String(item.produkId) !== String(idProduk));
  simpanDataKeranjang(keranjang);
  renderOffcanvasKeranjang();
}

/* ==========================================================================
   Helper Modal Bootstrap 5 (Pengganti alert & confirm)
   ========================================================================== */

function tampilModalInfo(judul, pesanHtml, tipe = 'info', opsi = {}) {
  let modalEl = document.getElementById('modalInfoBootstrap');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.className = 'modal fade';
    modalEl.id = 'modalInfoBootstrap';
    modalEl.tabIndex = -1;
    modalEl.setAttribute('aria-hidden', 'true');
    modalEl.innerHTML = `
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header border-0 pb-0">
            <h5 class="modal-title fw-bold d-flex align-items-center gap-2" id="modalInfoJudul"></h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
          </div>
          <div class="modal-body" id="modalInfoIsi"></div>
          <div class="modal-footer border-0 pt-0" id="modalInfoFooter"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);
  }

  const ikonMap = {
    sukses: 'bi-check-circle-fill text-success',
    error: 'bi-exclamation-circle-fill text-danger',
    info: 'bi-info-circle-fill text-orange'
  };
  const ikonKelas = ikonMap[tipe] || ikonMap.info;

  const elJudul = document.getElementById('modalInfoJudul');
  const elIsi = document.getElementById('modalInfoIsi');
  const elFooter = document.getElementById('modalInfoFooter');

  if (elJudul) elJudul.innerHTML = `<i class="bi ${ikonKelas}"></i><span>${judul}</span>`;
  if (elIsi) elIsi.innerHTML = pesanHtml;
  if (elFooter) {
    const tombolLink = (opsi && opsi.linkTeks && opsi.linkHref)
      ? `<a href="${opsi.linkHref}" class="btn btn-outline-orange">${opsi.linkTeks}</a>`
      : '';
    elFooter.innerHTML = `${tombolLink}<button type="button" class="btn btn-orange" data-bs-dismiss="modal">Tutup</button>`;
  }

  if (opsi && typeof opsi.onTutup === 'function') {
    modalEl.addEventListener('hidden.bs.modal', function () {
      opsi.onTutup();
    }, { once: true });
  }

  bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

function tampilModalKonfirmasi(judul, pesan, onYa) {
  let modalEl = document.getElementById('modalKonfirmasiBootstrap');
  if (!modalEl) {
    modalEl = document.createElement('div');
    modalEl.className = 'modal fade';
    modalEl.id = 'modalKonfirmasiBootstrap';
    modalEl.tabIndex = -1;
    modalEl.setAttribute('aria-hidden', 'true');
    modalEl.innerHTML = `
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header border-0 pb-0">
            <h5 class="modal-title fw-bold d-flex align-items-center gap-2" id="modalKonfirmasiJudul"></h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Batal"></button>
          </div>
          <div class="modal-body" id="modalKonfirmasiIsi"></div>
          <div class="modal-footer border-0 pt-0">
            <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Batal</button>
            <button type="button" class="btn btn-danger" id="btnKonfirmasiYa">Ya, Lanjutkan</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);
  }

  const elJudul = document.getElementById('modalKonfirmasiJudul');
  const elIsi = document.getElementById('modalKonfirmasiIsi');
  const btnYa = document.getElementById('btnKonfirmasiYa');

  if (elJudul) elJudul.innerHTML = `<i class="bi bi-exclamation-triangle-fill text-danger"></i><span>${judul}</span>`;
  if (elIsi) elIsi.textContent = pesan;
  if (btnYa) {
    btnYa.onclick = function () {
      bootstrap.Modal.getOrCreateInstance(modalEl).hide();
      if (typeof onYa === 'function') {
        onYa();
      }
    };
  }

  bootstrap.Modal.getOrCreateInstance(modalEl).show();
}

function buatKartuProdukHTML(produk) {
  const diskon = Number(produk.diskon) || 0;
  const hargaFinal = hitungHargaDiskon(produk.harga, diskon);

  const badgeDiskon = diskon > 0
    ? `<span class="badge bg-danger product-discount-badge">Diskon ${diskon}%</span>`
    : '';

  const blokHarga = diskon > 0
    ? `<span class="fw-semibold text-orange">${formatRupiah(hargaFinal)}</span> <del class="text-secondary small ms-1">${formatRupiah(produk.harga)}</del>`
    : `<span class="fw-semibold text-dark">${formatRupiah(produk.harga)}</span>`;

  return `
    <div class="col-6 col-md-4 col-lg-3">
      <a href="detail.html?id=${produk.id}" class="product-item">
        <div class="product-thumb rounded">
          ${badgeDiskon}
          <img src="${produk.gambar}" alt="${produk.nama}" onerror="this.src='${GAMBAR_DEFAULT}'">
        </div>
        <div class="product-title-minimal">${produk.nama}</div>
        <div>${blokHarga}</div>
        <div class="small text-secondary mt-1">${produk.kategori} &middot; Stok ${produk.stok}</div>
      </a>
    </div>
  `;
}

function initDetailProduk() {
  const container = document.getElementById('detail-produk-container');
  if (!container) return;

  const daftarProduk = ambilDataProduk();
  if (daftarProduk.length === 0) return;

  const params = new URLSearchParams(window.location.search);
  const idParam = params.get('id');
  const produk = daftarProduk.find((p) => String(p.id) === String(idParam)) || daftarProduk[0];
  window.produkDetailAktifId = produk.id;

  const diskon = Number(produk.diskon) || 0;
  const hargaFinal = hitungHargaDiskon(produk.harga, diskon);
  const stokHabis = Number(produk.stok) <= 0;

  const elBreadcrumb = document.getElementById('breadcrumb-nama');
  const elGambar = document.getElementById('detail-gambar');
  const elBadgeDiskon = document.getElementById('detail-badge-diskon');
  const elKategori = document.getElementById('detail-kategori');
  const elNama = document.getElementById('detail-nama');
  const elHarga = document.getElementById('detail-harga');
  const elStok = document.getElementById('detail-stok');
  const elDeskripsi = document.getElementById('detail-deskripsi');
  const btnBeli = document.getElementById('btn-beli-detail');
  const wadahLainnya = document.getElementById('produk-lainnya');

  if (elBreadcrumb) elBreadcrumb.textContent = produk.nama;
  if (elGambar) {
    elGambar.src = produk.gambar;
    elGambar.alt = produk.nama;
    elGambar.onerror = function () {
      this.src = GAMBAR_DEFAULT;
    };
  }
  if (elBadgeDiskon) {
    if (diskon > 0) {
      elBadgeDiskon.textContent = `Diskon ${diskon}%`;
      elBadgeDiskon.classList.remove('d-none');
    } else {
      elBadgeDiskon.classList.add('d-none');
    }
  }
  if (elKategori) elKategori.textContent = produk.kategori;
  if (elNama) elNama.textContent = produk.nama;
  if (elHarga) {
    if (diskon > 0) {
      elHarga.innerHTML = `<span class="fs-4 fw-bold text-orange">${formatRupiah(hargaFinal)}</span> <del class="text-secondary fs-6 ms-2">${formatRupiah(produk.harga)}</del>`;
    } else {
      elHarga.innerHTML = `<span class="fs-4 fw-bold text-dark">${formatRupiah(produk.harga)}</span>`;
    }
  }
  if (elStok) {
    elStok.innerHTML = stokHabis
      ? '<span class="badge bg-secondary px-3 py-2 lh-base">Stok Habis</span>'
      : `<span class="badge bg-light text-dark border px-3 py-2 lh-base">Tersedia: ${produk.stok} unit</span>`;
  }
  if (elDeskripsi) elDeskripsi.textContent = produk.deskripsi || 'Tidak ada deskripsi produk.';
  if (btnBeli) {
    if (stokHabis) {
      btnBeli.href = '#';
      btnBeli.textContent = 'Stok Habis';
      btnBeli.classList.remove('btn-orange');
      btnBeli.classList.add('btn-secondary', 'disabled');
      btnBeli.setAttribute('aria-disabled', 'true');
    } else {
      btnBeli.href = `checkout.html?id=${produk.id}`;
      btnBeli.textContent = 'Beli Sekarang';
      btnBeli.classList.remove('btn-secondary', 'disabled');
      btnBeli.classList.add('btn-orange');
      btnBeli.removeAttribute('aria-disabled');
    }
  }

  const btnTambahKeranjang = document.getElementById('btn-tambah-keranjang');
  if (btnTambahKeranjang) {
    btnTambahKeranjang.disabled = stokHabis;
  }

  if (wadahLainnya) {
    const produkLain = daftarProduk.filter((p) => String(p.id) !== String(produk.id)).slice(0, 4);
    wadahLainnya.innerHTML = produkLain.map(buatKartuProdukHTML).join('');
  }

  const tabelSpesifikasi = document.getElementById('detail-spesifikasi');
  if (tabelSpesifikasi && produk.spesifikasi) {
    tabelSpesifikasi.innerHTML = Object.entries(produk.spesifikasi)
      .map(([kunci, nilai]) => `
        <tr>
          <th class="bg-light text-secondary fw-semibold" style="width: 32%;">${kunci}</th>
          <td>${nilai}</td>
        </tr>
      `)
      .join('');
  }
}

/* ==========================================================================
   Kontrol Video Hero Beranda
   ========================================================================== */

function toggleHeroVideo() {
  const video = document.getElementById('heroVideo');
  const tombol = document.getElementById('btnToggleVideo');
  if (!video || !tombol) return;

  if (video.paused) {
    video.play();
    tombol.innerHTML = '<i class="bi bi-pause-fill"></i>';
  } else {
    video.pause();
    tombol.innerHTML = '<i class="bi bi-play-fill"></i>';
  }
}

/* ==========================================================================
   Halaman Beranda & Katalog Produk
   ========================================================================== */

function tampilProdukUnggulan(kategori = 'Semua', btnEl = null) {
  const wadah = document.getElementById('produk-unggulan');
  if (!wadah) return;

  if (btnEl) {
    const semuaTab = document.querySelectorAll('.btn-tab-beranda');
    semuaTab.forEach((btn) => btn.classList.remove('active'));
    btnEl.classList.add('active');
  }

  const semuaProduk = ambilDataProduk();
  const hasilFilter = kategori === 'Semua'
    ? semuaProduk
    : semuaProduk.filter((item) => item.kategori === kategori);

  const daftarProduk = hasilFilter.slice(0, 8);
  if (daftarProduk.length === 0) {
    wadah.innerHTML = '<div class="col-12 text-center text-muted py-4">Belum ada produk pada kategori ini.</div>';
    return;
  }

  wadah.innerHTML = daftarProduk.map(buatKartuProdukHTML).join('');
}

function tampilProdukPromo() {
  const wadah = document.getElementById('produk-promo');
  if (!wadah) return;

  const daftarPromo = ambilDataProduk()
    .filter((item) => Number(item.diskon) > 0)
    .sort((a, b) => Number(b.diskon) - Number(a.diskon))
    .slice(0, 4);

  if (daftarPromo.length === 0) {
    wadah.innerHTML = '<div class="col-12 text-center text-muted py-4">Belum ada produk promo saat ini.</div>';
    return;
  }

  wadah.innerHTML = daftarPromo.map(buatKartuProdukHTML).join('');
}

function tampilSemuaProduk() {
  const wadah = document.getElementById('daftar-produk');
  if (!wadah) return;

  const elemenKategori = document.getElementById('filter-kategori');
  const elemenCari = document.getElementById('cari-produk');

  const kategoriDipilih = elemenKategori ? elemenKategori.value : 'Semua';
  const kataKunci = elemenCari ? elemenCari.value.trim().toLowerCase() : '';

  const semuaProduk = ambilDataProduk();
  const hasilFilter = semuaProduk.filter((item) => {
    const cocokKategori = kategoriDipilih === 'Semua' || item.kategori === kategoriDipilih;
    const teksCari = `${item.nama} ${item.deskripsi || ''}`.toLowerCase();
    const cocokCari = kataKunci === '' || teksCari.includes(kataKunci);
    return cocokKategori && cocokCari;
  });

  if (hasilFilter.length === 0) {
    wadah.innerHTML = `
      <div class="col-12">
        <div class="alert alert-light border text-center py-4">
          Produk tidak ditemukan. Coba ubah kata kunci atau filter kategori.
        </div>
      </div>
    `;
    return;
  }

  wadah.innerHTML = hasilFilter.map(buatKartuProdukHTML).join('');
}

/* ==========================================================================
   Halaman Checkout & Validasi Angka
   ========================================================================== */

function hanyaAngka(input) {
  input.value = input.value.replace(/[^0-9]/g, '');
}

function hanyaAngkaJumlah(input) {
  input.value = input.value.replace(/[^0-9]/g, '');
  hitungTotalCheckout();
}

function pastikanJumlahMinimal(input) {
  if (input.value === '' || parseInt(input.value, 10) < 1) {
    input.value = '1';
    hitungTotalCheckout();
  }
}

function sedangModeKeranjang() {
  const params = new URLSearchParams(window.location.search);
  return params.get('mode') === 'keranjang' && ambilDataKeranjang().length > 0;
}

function initCheckout() {
  const selectProduk = document.getElementById('pilih-produk');
  if (!selectProduk) return;

  const blokSatuan = document.getElementById('blok-pilih-produk-satuan');
  const ringkasanSatuan = document.getElementById('ringkasan-satuan');
  const ringkasanKeranjang = document.getElementById('ringkasan-keranjang');
  const inputJumlah = document.getElementById('jumlah-beli');

  if (sedangModeKeranjang()) {
    if (blokSatuan) blokSatuan.classList.add('d-none');
    if (ringkasanSatuan) ringkasanSatuan.classList.add('d-none');
    if (ringkasanKeranjang) ringkasanKeranjang.classList.remove('d-none');
    selectProduk.removeAttribute('required');
    if (inputJumlah) inputJumlah.removeAttribute('required');
    hitungTotalCheckout();
    return;
  }

  if (blokSatuan) blokSatuan.classList.remove('d-none');
  if (ringkasanSatuan) ringkasanSatuan.classList.remove('d-none');
  if (ringkasanKeranjang) ringkasanKeranjang.classList.add('d-none');
  selectProduk.setAttribute('required', 'required');
  if (inputJumlah) inputJumlah.setAttribute('required', 'required');

  const daftarProduk = ambilDataProduk();
  selectProduk.innerHTML = '<option value="">-- Pilih Produk --</option>';

  daftarProduk.forEach((produk) => {
    const opsi = document.createElement('option');
    const diskon = Number(produk.diskon) || 0;
    const hargaFinal = hitungHargaDiskon(produk.harga, diskon);
    const infoDiskon = diskon > 0 ? `Diskon ${diskon}%, ` : '';

    opsi.value = produk.id;
    opsi.textContent = `${produk.nama} - ${formatRupiah(hargaFinal)} (${infoDiskon}Stok: ${produk.stok})`;
    if (Number(produk.stok) <= 0) {
      opsi.disabled = true;
      opsi.textContent += ' [Habis]';
    }
    selectProduk.appendChild(opsi);
  });

  // Cek parameter ?id= dari URL
  const params = new URLSearchParams(window.location.search);
  const idDariUrl = params.get('id');
  if (idDariUrl) {
    const adaProduk = daftarProduk.some((p) => String(p.id) === String(idDariUrl) && Number(p.stok) > 0);
    if (adaProduk) {
      selectProduk.value = idDariUrl;
    }
  }

  hitungTotalCheckout();
}

function hitungTotalCheckout() {
  const selectProduk = document.getElementById('pilih-produk');
  const inputJumlah = document.getElementById('jumlah-beli');
  const previewGambar = document.getElementById('preview-gambar-checkout');
  const previewHarga = document.getElementById('preview-harga-checkout');
  const previewStok = document.getElementById('preview-stok-checkout');
  const ringkasanKeranjang = document.getElementById('ringkasan-keranjang');
  const elemenSubtotal = document.getElementById('subtotal-harga');
  const elemenDiskon = document.getElementById('diskon-harga');
  const elemenTotal = document.getElementById('total-harga');

  if (!selectProduk) return;

  const daftarProduk = ambilDataProduk();

  if (sedangModeKeranjang()) {
    const keranjang = ambilDataKeranjang();
    let subtotalSemua = 0;
    let totalAkhirSemua = 0;

    if (ringkasanKeranjang) {
      ringkasanKeranjang.innerHTML = keranjang
        .map((item) => {
          const produk = daftarProduk.find((p) => String(p.id) === String(item.produkId));
          if (!produk) return '';
          const jumlah = Number(item.jumlah) || 1;
          const diskonPersen = Number(produk.diskon) || 0;
          const hargaFinal = hitungHargaDiskon(produk.harga, diskonPersen);
          subtotalSemua += Number(produk.harga) * jumlah;
          totalAkhirSemua += hargaFinal * jumlah;

          return `
            <div class="d-flex align-items-center gap-2 py-2 border-bottom">
              <img src="${produk.gambar}" onerror="this.src='${GAMBAR_DEFAULT}'" alt="${produk.nama}" class="rounded border" style="width: 48px; height: 48px; object-fit: cover;">
              <div class="flex-grow-1 min-width-0">
                <div class="small fw-semibold text-truncate">${produk.nama}</div>
                <div class="text-secondary" style="font-size: 0.78rem;">${jumlah}x ${formatRupiah(hargaFinal)}</div>
              </div>
              <div class="small fw-bold text-dark">${formatRupiah(hargaFinal * jumlah)}</div>
            </div>
          `;
        })
        .join('');
    }

    const diskonSemua = subtotalSemua - totalAkhirSemua;
    if (elemenSubtotal) elemenSubtotal.textContent = formatRupiah(subtotalSemua);
    if (elemenDiskon) elemenDiskon.textContent = diskonSemua > 0 ? `- ${formatRupiah(diskonSemua)}` : 'Rp 0';
    if (elemenTotal) elemenTotal.textContent = formatRupiah(totalAkhirSemua);
    return;
  }

  const idDipilih = selectProduk.value;
  const produk = daftarProduk.find((p) => String(p.id) === String(idDipilih));

  if (!produk) {
    if (previewGambar) previewGambar.src = GAMBAR_DEFAULT;
    if (previewHarga) previewHarga.textContent = formatRupiah(0);
    if (previewStok) previewStok.textContent = '-';
    if (elemenSubtotal) elemenSubtotal.textContent = formatRupiah(0);
    if (elemenDiskon) elemenDiskon.textContent = 'Rp 0';
    if (elemenTotal) elemenTotal.textContent = formatRupiah(0);
    return;
  }

  const jumlah = Math.max(1, parseInt(inputJumlah ? inputJumlah.value : 1, 10) || 1);
  const diskonPersen = Number(produk.diskon) || 0;
  const subtotal = Number(produk.harga) * jumlah;
  const hargaSetelahDiskon = hitungHargaDiskon(produk.harga, diskonPersen);
  const diskonTotal = subtotal - (hargaSetelahDiskon * jumlah);
  const total = hargaSetelahDiskon * jumlah;

  if (previewGambar) {
    previewGambar.src = produk.gambar;
    previewGambar.onerror = function () {
      this.src = GAMBAR_DEFAULT;
    };
  }
  if (previewHarga) {
    if (diskonPersen > 0) {
      previewHarga.innerHTML = `<del class="text-secondary small me-1">${formatRupiah(produk.harga)}</del><span>${formatRupiah(hargaSetelahDiskon)}</span>`;
    } else {
      previewHarga.textContent = formatRupiah(produk.harga);
    }
  }
  if (previewStok) previewStok.textContent = `${produk.stok} unit`;
  if (elemenSubtotal) elemenSubtotal.textContent = formatRupiah(subtotal);
  if (elemenDiskon) {
    elemenDiskon.textContent = diskonPersen > 0
      ? `- ${formatRupiah(diskonTotal)} (${diskonPersen}%)`
      : 'Rp 0';
  }
  if (elemenTotal) elemenTotal.textContent = formatRupiah(total);
}

function prosesCheckout(event) {
  event.preventDefault();

  const selectProduk = document.getElementById('pilih-produk');
  const inputJumlah = document.getElementById('jumlah-beli');
  const inputNama = document.getElementById('nama-pembeli');
  const inputHp = document.getElementById('no-hp');
  const inputAlamat = document.getElementById('alamat-pembeli');
  const selectMetode = document.getElementById('metode-bayar');

  const namaPembeli = inputNama ? inputNama.value.trim() : '';
  const noHp = inputHp ? inputHp.value.trim() : '';
  const alamat = inputAlamat ? inputAlamat.value.trim() : '';
  const metodeBayar = selectMetode ? selectMetode.value : '';

  if (!namaPembeli || !noHp || !alamat || !metodeBayar) {
    tampilModalInfo('Data Belum Lengkap', 'Mohon lengkapi seluruh data pembeli dan metode pembayaran.', 'error');
    return;
  }
  if (!/^[0-9]{10,15}$/.test(noHp)) {
    tampilModalInfo('Nomor HP Tidak Valid', 'Nomor HP / WhatsApp harus berupa angka (10-15 digit)!', 'error');
    return;
  }

  const daftarProduk = ambilDataProduk();

  if (sedangModeKeranjang()) {
    const keranjang = ambilDataKeranjang();
    let subtotalSemua = 0;
    let totalSemua = 0;
    const ringkasanItem = [];

    for (const item of keranjang) {
      const idx = daftarProduk.findIndex((p) => String(p.id) === String(item.produkId));
      if (idx === -1) continue;
      const produk = daftarProduk[idx];
      const qty = Number(item.jumlah) || 1;
      if (qty > Number(produk.stok)) {
        tampilModalInfo('Stok Tidak Mencukupi', `Sisa stok <strong>${produk.nama}</strong> hanya ${produk.stok} unit.`, 'error');
        return;
      }
      const hargaFinal = hitungHargaDiskon(produk.harga, produk.diskon);
      subtotalSemua += Number(produk.harga) * qty;
      totalSemua += hargaFinal * qty;
      ringkasanItem.push(`${produk.nama} (${qty}x)`);
      daftarProduk[idx].stok = Number(produk.stok) - qty;
    }

    simpanDataProduk(daftarProduk);
    const diskonSemua = subtotalSemua - totalSemua;
    const pesananBaru = {
      id: 'ORD-' + Date.now(),
      tanggal: new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }),
      namaProduk: ringkasanItem.join(', '),
      jumlah: keranjang.reduce((s, i) => s + Number(i.jumlah), 0),
      subtotal: subtotalSemua,
      diskon: diskonSemua,
      totalHarga: totalSemua,
      namaPembeli: namaPembeli,
      noHp: noHp,
      alamat: alamat,
      metodeBayar: metodeBayar,
      status: 'Menunggu'
    };

    const daftarPesanan = ambilDataPesanan();
    daftarPesanan.push(pesananBaru);
    simpanDataPesanan(daftarPesanan);
    simpanDataKeranjang([]);

    tampilModalInfo(
      'Pesanan Berhasil Dibuat!',
      `
        <p class="mb-2">Terima kasih telah berbelanja di <strong>RobeTech Aksesoris</strong>.</p>
        <div class="bg-light rounded p-3 small">
          <div class="mb-1"><strong>ID Pesanan:</strong> ${pesananBaru.id}</div>
          <div class="mb-1"><strong>Produk:</strong> ${pesananBaru.namaProduk}</div>
          <div class="mb-0"><strong>Total Bayar:</strong> <span class="text-orange fw-bold">${formatRupiah(pesananBaru.totalHarga)}</span></div>
        </div>
      `,
      'sukses',
      { linkTeks: 'Lanjut Belanja', linkHref: 'produk.html' }
    );

    const kotakStruk = document.getElementById('kotak-struk');
    const isiStruk = document.getElementById('isi-struk');
    if (kotakStruk && isiStruk) {
      isiStruk.innerHTML = `
        <p class="mb-1"><strong>ID Pesanan:</strong> ${pesananBaru.id}</p>
        <p class="mb-1"><strong>Tanggal:</strong> ${pesananBaru.tanggal}</p>
        <p class="mb-1"><strong>Pembeli:</strong> ${pesananBaru.namaPembeli} (${pesananBaru.noHp})</p>
        <p class="mb-1"><strong>Alamat:</strong> ${pesananBaru.alamat}</p>
        <hr class="my-2">
        <p class="mb-1"><strong>Daftar Barang:</strong> ${pesananBaru.namaProduk}</p>
        <p class="mb-1"><strong>Metode Bayar:</strong> ${pesananBaru.metodeBayar}</p>
        <p class="mb-1"><strong>Subtotal:</strong> ${formatRupiah(pesananBaru.subtotal)}</p>
        <p class="mb-1 text-success"><strong>Diskon Produk:</strong> ${pesananBaru.diskon > 0 ? '- ' + formatRupiah(pesananBaru.diskon) : 'Rp 0'}</p>
        <p class="mb-0 fs-5 text-orange fw-bold mt-2">Total Bayar: ${formatRupiah(pesananBaru.totalHarga)}</p>
      `;
      kotakStruk.classList.remove('d-none');
    }

    const formCheckout = document.getElementById('form-checkout');
    if (formCheckout) formCheckout.reset();
    if (window.history && window.history.replaceState) {
      window.history.replaceState({}, '', 'checkout.html');
    }
    initCheckout();
    return;
  }

  const idProduk = selectProduk ? selectProduk.value : '';
  const nilaiJumlahRaw = inputJumlah ? inputJumlah.value.trim() : '';
  const jumlah = parseInt(nilaiJumlahRaw, 10);

  if (!idProduk) {
    tampilModalInfo('Perhatian', 'Silakan pilih produk terlebih dahulu.', 'error');
    return;
  }
  if (!/^[0-9]+$/.test(nilaiJumlahRaw) || isNaN(jumlah) || jumlah < 1) {
    tampilModalInfo('Jumlah Tidak Valid', 'Jumlah beli minimal 1.', 'error');
    return;
  }

  const indexProduk = daftarProduk.findIndex((p) => String(p.id) === String(idProduk));
  if (indexProduk === -1) {
    tampilModalInfo('Produk Tidak Ditemukan', 'Produk yang dipilih tidak tersedia.', 'error');
    return;
  }

  const produk = daftarProduk[indexProduk];
  if (jumlah > Number(produk.stok)) {
    tampilModalInfo('Stok Tidak Mencukupi', `Sisa stok <strong>${produk.nama}</strong> hanya ${produk.stok} unit.`, 'error');
    return;
  }

  // Kurangi stok produk
  daftarProduk[indexProduk].stok = Number(produk.stok) - jumlah;
  simpanDataProduk(daftarProduk);

  // Hitung subtotal, diskon produk, dan total bayar
  const diskonPersen = Number(produk.diskon) || 0;
  const subtotal = Number(produk.harga) * jumlah;
  const hargaSetelahDiskon = hitungHargaDiskon(produk.harga, diskonPersen);
  const diskonTotal = subtotal - (hargaSetelahDiskon * jumlah);
  const totalHarga = hargaSetelahDiskon * jumlah;

  // Simpan pesanan baru
  const pesananBaru = {
    id: 'ORD-' + Date.now(),
    tanggal: new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }),
    produkId: produk.id,
    namaProduk: produk.nama,
    hargaSatuan: Number(produk.harga),
    jumlah: jumlah,
    subtotal: subtotal,
    diskonPersen: diskonPersen,
    diskon: diskonTotal,
    totalHarga: totalHarga,
    namaPembeli: namaPembeli,
    noHp: noHp,
    alamat: alamat,
    metodeBayar: metodeBayar,
    status: 'Menunggu'
  };

  const daftarPesanan = ambilDataPesanan();
  daftarPesanan.push(pesananBaru);
  simpanDataPesanan(daftarPesanan);

  tampilModalInfo(
    'Pesanan Berhasil Dibuat!',
    `
      <p class="mb-2">Terima kasih telah berbelanja di <strong>RobeTech Aksesoris</strong>.</p>
      <div class="bg-light rounded p-3 small">
        <div class="mb-1"><strong>ID Pesanan:</strong> ${pesananBaru.id}</div>
        <div class="mb-1"><strong>Produk:</strong> ${pesananBaru.namaProduk}</div>
        <div class="mb-1"><strong>Jumlah:</strong> ${pesananBaru.jumlah} unit</div>
        <div class="mb-0"><strong>Total Bayar:</strong> <span class="text-orange fw-bold">${formatRupiah(pesananBaru.totalHarga)}</span></div>
      </div>
    `,
    'sukses',
    { linkTeks: 'Lanjut Belanja', linkHref: 'produk.html' }
  );

  // Tampilkan struk ringkasan pesanan
  const kotakStruk = document.getElementById('kotak-struk');
  const isiStruk = document.getElementById('isi-struk');
  if (kotakStruk && isiStruk) {
    const teksDiskon = pesananBaru.diskonPersen > 0
      ? `- ${formatRupiah(pesananBaru.diskon)} (${pesananBaru.diskonPersen}%)`
      : 'Rp 0';

    isiStruk.innerHTML = `
      <p class="mb-1"><strong>ID Pesanan:</strong> ${pesananBaru.id}</p>
      <p class="mb-1"><strong>Tanggal:</strong> ${pesananBaru.tanggal}</p>
      <p class="mb-1"><strong>Pembeli:</strong> ${pesananBaru.namaPembeli} (${pesananBaru.noHp})</p>
      <p class="mb-1"><strong>Alamat:</strong> ${pesananBaru.alamat}</p>
      <hr class="my-2">
      <p class="mb-1"><strong>Produk:</strong> ${pesananBaru.namaProduk}</p>
      <p class="mb-1"><strong>Jumlah:</strong> ${pesananBaru.jumlah} x ${formatRupiah(pesananBaru.hargaSatuan)}</p>
      <p class="mb-1"><strong>Metode Bayar:</strong> ${pesananBaru.metodeBayar}</p>
      <p class="mb-1"><strong>Subtotal:</strong> ${formatRupiah(pesananBaru.subtotal)}</p>
      <p class="mb-1 text-success"><strong>Diskon Produk:</strong> ${teksDiskon}</p>
      <p class="mb-0 fs-5 text-orange fw-bold mt-2">Total Bayar: ${formatRupiah(pesananBaru.totalHarga)}</p>
    `;
    kotakStruk.classList.remove('d-none');
  }

  // Reset form & perbarui opsi stok
  const formCheckout = document.getElementById('form-checkout');
  if (formCheckout) formCheckout.reset();
  initCheckout();
}

/* ==========================================================================
   Halaman Kontak
   ========================================================================== */

function kirimPesanKontak(event) {
  event.preventDefault();

  const nama = document.getElementById('kontak-nama')?.value.trim() || '';
  const email = document.getElementById('kontak-email')?.value.trim() || '';
  const wa = document.getElementById('kontak-wa')?.value.trim() || '';
  const pesan = document.getElementById('kontak-pesan')?.value.trim() || '';

  if (!nama || !email || !pesan) {
    tampilModalInfo('Data Belum Lengkap', 'Mohon lengkapi nama, email, dan pesan Anda.', 'error');
    return;
  }

  if (wa !== '' && !/^[0-9]{10,15}$/.test(wa)) {
    tampilModalInfo('Nomor WhatsApp Tidak Valid', 'Nomor WhatsApp harus berupa angka (10-15 digit)!', 'error');
    return;
  }

  let daftarPesan = [];
  try {
    const tersimpan = localStorage.getItem(KEY_PESAN_KONTAK);
    const parsed = tersimpan ? JSON.parse(tersimpan) : [];
    daftarPesan = Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    daftarPesan = [];
  }

  const pesanBaru = {
    id: 'MSG-' + Date.now(),
    nama: nama,
    email: email,
    wa: wa,
    pesan: pesan,
    tanggal: new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  };

  daftarPesan.push(pesanBaru);
  localStorage.setItem(KEY_PESAN_KONTAK, JSON.stringify(daftarPesan));

  tampilModalInfo('Pesan Terkirim', `Terima kasih, <strong>${nama}</strong>! Pesan Anda berhasil dikirim.`, 'sukses');

  const infoTerkirim = document.getElementById('info-kontak-terkirim');
  if (infoTerkirim) {
    infoTerkirim.classList.remove('d-none');
  }

  const formKontak = document.getElementById('form-kontak');
  if (formKontak) {
    formKontak.reset();
  }
}

/* ==========================================================================
   Inisialisasi Otomatis per Halaman
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  perbaruiBadgeKeranjang();
  if (document.getElementById('produk-unggulan')) {
    tampilProdukUnggulan();
  }
  if (document.getElementById('produk-promo')) {
    tampilProdukPromo();
  }
  if (document.getElementById('daftar-produk')) {
    const params = new URLSearchParams(window.location.search);
    const kategoriParam = params.get('kategori');
    const filterEl = document.getElementById('filter-kategori');
    if (kategoriParam && filterEl) {
      const adaOpsi = Array.from(filterEl.options).some((opt) => opt.value === kategoriParam);
      if (adaOpsi) {
        filterEl.value = kategoriParam;
      }
    }
    tampilSemuaProduk();
  }
  if (document.getElementById('detail-produk-container')) {
    initDetailProduk();
  }
  if (document.getElementById('form-checkout')) {
    initCheckout();
  }
});
