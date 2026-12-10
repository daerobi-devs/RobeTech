/* ==========================================================================
   RobeTech Aksesoris - Logika Keranjang Belanja (Bootstrap 5 Offcanvas)
   ========================================================================== */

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
