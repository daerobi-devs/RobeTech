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
