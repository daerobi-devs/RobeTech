/* ==========================================================================
   RobeTech Aksesoris - Logika Login & cPanel Admin
   Membutuhkan: js/data-produk.js dan js/app.js
   ========================================================================== */

const KEY_ADMIN_LOGIN = 'robetech_admin_login';

/* ==========================================================================
   Autentikasi & Navigasi Sidebar Admin
   ========================================================================== */

function prosesLogin(event) {
  event.preventDefault();

  const username = document.getElementById('username')?.value.trim();
  const password = document.getElementById('password')?.value.trim();

  if (username === 'admin' && password === '1234') {
    localStorage.setItem(KEY_ADMIN_LOGIN, 'true');
    tampilModalInfo(
      'Login Berhasil',
      'Selamat datang di cPanel Admin RobeTech Aksesoris!',
      'sukses',
      {
        onTutup: function () {
          window.location.href = 'admin.html';
        }
      }
    );
  } else {
    tampilModalInfo('Login Gagal', 'Username atau password salah! Gunakan <code>admin</code> / <code>1234</code>.', 'error');
  }
}

function cekLoginAdmin() {
  const sudahLogin = localStorage.getItem(KEY_ADMIN_LOGIN) === 'true';
  if (!sudahLogin) {
    tampilModalInfo(
      'Akses Dibatasi',
      'Silakan login terlebih dahulu untuk mengakses cPanel Admin.',
      'error',
      {
        onTutup: function () {
          window.location.href = 'login.html';
        }
      }
    );
    return false;
  }
  return true;
}

function logoutAdmin() {
  tampilModalKonfirmasi('Konfirmasi Logout', 'Yakin ingin keluar dari cPanel Admin?', function () {
    localStorage.removeItem(KEY_ADMIN_LOGIN);
    window.location.href = 'login.html';
  });
}

function bukaMenuAdmin(menu) {
  const daftarSection = {
    dashboard: document.getElementById('section-dashboard'),
    produk: document.getElementById('section-produk'),
    pesanan: document.getElementById('section-pesanan'),
    pesan: document.getElementById('section-pesan')
  };

  Object.keys(daftarSection).forEach((kunci) => {
    const el = daftarSection[kunci];
    if (el) {
      if (kunci === menu) {
        el.classList.remove('d-none');
      } else {
        el.classList.add('d-none');
      }
    }
  });

  const semuaNav = document.querySelectorAll('.sidebar-admin .nav-link');
  semuaNav.forEach((link) => {
    const attrOnclick = link.getAttribute('onclick') || '';
    if (attrOnclick.includes(`'${menu}'`) || attrOnclick.includes(`"${menu}"`)) {
      link.classList.add('active');
    } else if (attrOnclick.includes('bukaMenuAdmin')) {
      link.classList.remove('active');
    }
  });

  if (menu === 'dashboard') muatDashboardAdmin();
  if (menu === 'produk') tampilTabelProdukAdmin();
  if (menu === 'pesanan') tampilTabelPesananAdmin();
  if (menu === 'pesan') tampilTabelPesanAdmin();
}

/* ==========================================================================
   Dashboard, CRUD Produk, Pesanan & Pesan Kontak
   ========================================================================== */

function muatDashboardAdmin() {
  const daftarProduk = ambilDataProduk();
  const daftarPesanan = ambilDataPesanan();

  const elTotalProduk = document.getElementById('stat-total-produk');
  const elTotalPesanan = document.getElementById('stat-total-pesanan');
  const elTotalOmzet = document.getElementById('stat-total-omzet');
  const tabelTerbaru = document.getElementById('tabel-pesanan-terbaru');

  const totalOmzet = daftarPesanan.reduce((total, p) => total + (Number(p.totalHarga) || 0), 0);

  if (elTotalProduk) elTotalProduk.textContent = daftarProduk.length;
  if (elTotalPesanan) elTotalPesanan.textContent = daftarPesanan.length;
  if (elTotalOmzet) elTotalOmzet.textContent = formatRupiah(totalOmzet);

  if (!tabelTerbaru) return;

  const pesananTerbaru = [...daftarPesanan].reverse().slice(0, 5);
  if (pesananTerbaru.length === 0) {
    tabelTerbaru.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-3">Belum ada pesanan masuk.</td></tr>';
    return;
  }

  tabelTerbaru.innerHTML = pesananTerbaru
    .map((p) => {
      const badgeStatus = p.status === 'Selesai'
        ? '<span class="badge bg-success">Selesai</span>'
        : '<span class="badge bg-warning text-dark">Menunggu</span>';

      return `
        <tr>
          <td><small class="fw-semibold">${p.id}</small></td>
          <td>${p.namaPembeli}</td>
          <td>${p.namaProduk} (${p.jumlah}x)</td>
          <td>${formatRupiah(p.totalHarga)}</td>
          <td>${p.metodeBayar}</td>
          <td>${badgeStatus}</td>
        </tr>
      `;
    })
    .join('');
}

function tampilTabelProdukAdmin() {
  const tbody = document.getElementById('tabel-produk-admin');
  if (!tbody) return;

  const daftarProduk = ambilDataProduk();
  if (daftarProduk.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-3">Belum ada data produk.</td></tr>';
    return;
  }

  tbody.innerHTML = daftarProduk
    .map((p, index) => {
      const diskon = Number(p.diskon) || 0;
      const hargaAkhir = hitungHargaDiskon(p.harga, diskon);
      const tampilanHarga = diskon > 0
        ? `<div>
             <del class="text-muted small d-block">${formatRupiah(p.harga)}</del>
             <span class="fw-semibold text-orange">${formatRupiah(hargaAkhir)}</span>
             <span class="badge bg-danger ms-1">-${diskon}%</span>
           </div>`
        : formatRupiah(p.harga);

      return `
        <tr>
          <td>${index + 1}</td>
          <td>
            <div class="d-flex align-items-center gap-2">
              <img src="${p.gambar}" alt="${p.nama}" class="admin-thumb-img" onerror="this.src='${GAMBAR_DEFAULT}'">
              <div>
                <div class="fw-semibold">${p.nama}</div>
                <small class="text-muted">${p.deskripsi || ''}</small>
              </div>
            </div>
          </td>
          <td><span class="badge bg-orange-soft text-orange">${p.kategori}</span></td>
          <td>${tampilanHarga}</td>
          <td>${p.stok}</td>
          <td>
            <div class="d-flex gap-1">
              <button type="button" class="btn btn-sm btn-outline-primary" onclick="editProduk(${p.id})">Edit</button>
              <button type="button" class="btn btn-sm btn-outline-danger" onclick="hapusProduk(${p.id})">Hapus</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
}

function simpanProduk(event) {
  event.preventDefault();

  const idInput = document.getElementById('produk-id')?.value.trim();
  const nama = document.getElementById('produk-nama')?.value.trim();
  const kategori = document.getElementById('produk-kategori')?.value;
  const harga = parseInt(document.getElementById('produk-harga')?.value || '0', 10);
  const diskonRaw = parseInt(document.getElementById('produk-diskon')?.value || '0', 10);
  const diskon = isNaN(diskonRaw) ? 0 : Math.min(90, Math.max(0, diskonRaw));
  const stok = parseInt(document.getElementById('produk-stok')?.value || '0', 10);
  const gambarUrl = document.getElementById('produk-gambar-url')?.value.trim();
  const inputFile = document.getElementById('produk-gambar-file');
  const deskripsi = document.getElementById('produk-deskripsi')?.value.trim() || '';

  if (!nama || !kategori || isNaN(harga) || harga < 0 || isNaN(stok) || stok < 0) {
    tampilModalInfo('Input Tidak Valid', 'Mohon lengkapi nama, kategori, harga, dan stok produk dengan benar.', 'error');
    return;
  }

  const prosesSimpanFinal = (gambarFinal) => {
    const daftarProduk = ambilDataProduk();

    if (idInput) {
      const idx = daftarProduk.findIndex((p) => String(p.id) === String(idInput));
      if (idx !== -1) {
        daftarProduk[idx] = {
          ...daftarProduk[idx],
          nama,
          kategori,
          harga,
          diskon,
          stok,
          gambar: gambarFinal || daftarProduk[idx].gambar || GAMBAR_DEFAULT,
          deskripsi
        };
        simpanDataProduk(daftarProduk);
        tampilModalInfo('Berhasil', 'Data produk berhasil diperbarui!', 'sukses');
      }
    } else {
      const produkBaru = {
        id: Date.now(),
        nama,
        kategori,
        harga,
        diskon,
        stok,
        gambar: gambarFinal || GAMBAR_DEFAULT,
        deskripsi,
        spesifikasi: {
          'Kategori': kategori,
          'Kondisi': 'Baru (Original)',
          'Garansi': 'Garansi Toko 6 Bulan',
          'Pengemasan': 'Bubble Wrap & Dus Aman'
        }
      };
      daftarProduk.push(produkBaru);
      simpanDataProduk(daftarProduk);
      tampilModalInfo('Berhasil', 'Produk baru berhasil ditambahkan!', 'sukses');
    }

    resetFormProduk();
    tampilTabelProdukAdmin();
    muatDashboardAdmin();
  };

  if (inputFile && inputFile.files && inputFile.files[0]) {
    const reader = new FileReader();
    reader.onload = function (e) {
      prosesSimpanFinal(e.target.result);
    };
    reader.readAsDataURL(inputFile.files[0]);
  } else {
    prosesSimpanFinal(gambarUrl);
  }
}

function editProduk(id) {
  const daftarProduk = ambilDataProduk();
  const produk = daftarProduk.find((p) => String(p.id) === String(id));
  if (!produk) return;

  const elId = document.getElementById('produk-id');
  const elNama = document.getElementById('produk-nama');
  const elKategori = document.getElementById('produk-kategori');
  const elHarga = document.getElementById('produk-harga');
  const elDiskon = document.getElementById('produk-diskon');
  const elStok = document.getElementById('produk-stok');
  const elGambarUrl = document.getElementById('produk-gambar-url');
  const elGambarFile = document.getElementById('produk-gambar-file');
  const elDeskripsi = document.getElementById('produk-deskripsi');
  const btnSimpan = document.getElementById('btn-simpan-produk');
  const btnBatal = document.getElementById('btn-batal-edit');

  if (elId) elId.value = produk.id;
  if (elNama) elNama.value = produk.nama;
  if (elKategori) elKategori.value = produk.kategori;
  if (elHarga) elHarga.value = produk.harga;
  if (elDiskon) elDiskon.value = Number(produk.diskon) || 0;
  if (elStok) elStok.value = produk.stok;
  if (elGambarUrl) elGambarUrl.value = produk.gambar || '';
  if (elGambarFile) elGambarFile.value = '';
  if (elDeskripsi) elDeskripsi.value = produk.deskripsi || '';
  if (btnSimpan) btnSimpan.textContent = 'Update Produk';
  if (btnBatal) btnBatal.classList.remove('d-none');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetFormProduk() {
  const form = document.getElementById('form-produk');
  const elId = document.getElementById('produk-id');
  const elDiskon = document.getElementById('produk-diskon');
  const btnSimpan = document.getElementById('btn-simpan-produk');
  const btnBatal = document.getElementById('btn-batal-edit');

  if (form) form.reset();
  if (elId) elId.value = '';
  if (elDiskon) elDiskon.value = '0';
  if (btnSimpan) btnSimpan.textContent = 'Simpan Produk';
  if (btnBatal) btnBatal.classList.add('d-none');
}

function hapusProduk(id) {
  tampilModalKonfirmasi('Hapus Produk', 'Yakin ingin menghapus produk ini?', function () {
    const daftarProduk = ambilDataProduk().filter((p) => String(p.id) !== String(id));
    simpanDataProduk(daftarProduk);
    tampilTabelProdukAdmin();
    muatDashboardAdmin();
  });
}

function tampilTabelPesananAdmin() {
  const tbody = document.getElementById('tabel-pesanan-admin');
  if (!tbody) return;

  const daftarPesanan = [...ambilDataPesanan()].reverse();
  if (daftarPesanan.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-3">Belum ada pesanan masuk.</td></tr>';
    return;
  }

  tbody.innerHTML = daftarPesanan
    .map((p) => {
      const sudahSelesai = p.status === 'Selesai';
      const badgeStatus = sudahSelesai
        ? '<span class="badge bg-success">Selesai</span>'
        : '<span class="badge bg-warning text-dark">Menunggu</span>';

      const tombolStatus = sudahSelesai
        ? ''
        : `<button type="button" class="btn btn-sm btn-outline-success" onclick="ubahStatusPesanan('${p.id}')">Selesaikan</button>`;

      return `
        <tr>
          <td>
            <div class="fw-semibold">${p.id}</div>
            <small class="text-muted">${p.tanggal}</small>
          </td>
          <td>
            <div class="fw-semibold">${p.namaPembeli}</div>
            <small class="text-muted">${p.noHp} - ${p.alamat}</small>
          </td>
          <td>${p.namaProduk} (${p.jumlah}x)</td>
          <td>${formatRupiah(p.totalHarga)}</td>
          <td>${p.metodeBayar}</td>
          <td>${badgeStatus}</td>
          <td>
            <div class="d-flex gap-1">
              ${tombolStatus}
              <button type="button" class="btn btn-sm btn-outline-danger" onclick="hapusPesanan('${p.id}')">Hapus</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
}

function ubahStatusPesanan(id) {
  const daftarPesanan = ambilDataPesanan();
  const idx = daftarPesanan.findIndex((p) => String(p.id) === String(id));
  if (idx === -1) return;

  daftarPesanan[idx].status = 'Selesai';
  simpanDataPesanan(daftarPesanan);
  tampilTabelPesananAdmin();
  muatDashboardAdmin();
  tampilModalInfo('Status Diperbarui', `Pesanan <strong>${daftarPesanan[idx].id}</strong> ditandai Selesai.`, 'sukses');
}

function hapusPesanan(id) {
  tampilModalKonfirmasi('Hapus Pesanan', 'Yakin ingin menghapus data pesanan ini?', function () {
    const daftarPesanan = ambilDataPesanan().filter((p) => String(p.id) !== String(id));
    simpanDataPesanan(daftarPesanan);
    tampilTabelPesananAdmin();
    muatDashboardAdmin();
  });
}

function tampilTabelPesanAdmin() {
  const tbody = document.getElementById('tabel-pesan-admin');
  if (!tbody) return;

  let daftarPesan = [];
  try {
    const tersimpan = localStorage.getItem(KEY_PESAN_KONTAK);
    const parsed = tersimpan ? JSON.parse(tersimpan) : [];
    daftarPesan = Array.isArray(parsed) ? [...parsed].reverse() : [];
  } catch (e) {
    daftarPesan = [];
  }

  if (daftarPesan.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-3">Belum ada pesan kontak masuk.</td></tr>';
    return;
  }

  tbody.innerHTML = daftarPesan
    .map((m) => `
      <tr>
        <td><small class="text-muted">${m.tanggal || '-'}</small></td>
        <td><div class="fw-semibold">${m.nama}</div></td>
        <td>
          <div class="small">${m.email}</div>
          <small class="text-muted">${m.wa || '-'}</small>
        </td>
        <td>${m.pesan}</td>
        <td>
          <button type="button" class="btn btn-sm btn-outline-danger" onclick="hapusPesanKontak('${m.id}')">Hapus</button>
        </td>
      </tr>
    `)
    .join('');
}

function hapusPesanKontak(id) {
  tampilModalKonfirmasi('Hapus Pesan', 'Yakin ingin menghapus pesan kontak ini?', function () {
    let daftarPesan = [];
    try {
      const tersimpan = localStorage.getItem(KEY_PESAN_KONTAK);
      const parsed = tersimpan ? JSON.parse(tersimpan) : [];
      daftarPesan = Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      daftarPesan = [];
    }
    const baru = daftarPesan.filter((m) => String(m.id) !== String(id));
    localStorage.setItem(KEY_PESAN_KONTAK, JSON.stringify(baru));
    tampilTabelPesanAdmin();
  });
}

/* ==========================================================================
   Inisialisasi Halaman Admin
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  if (document.getElementById('section-dashboard')) {
    if (cekLoginAdmin()) {
      muatDashboardAdmin();
      tampilTabelProdukAdmin();
      tampilTabelPesananAdmin();
      tampilTabelPesanAdmin();
    }
  }
});
