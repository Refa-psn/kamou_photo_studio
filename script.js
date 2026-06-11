// ====== DATA ======
const slotWaktu = [
  "08:30 - 09:00",
  "09:00 - 09:30",
  "09:30 - 10:00",
  "10:00 - 10:30",
  "10:30 - 11:00",
  "11:00 - 11:30",
  "11:30 - 12:00",
  "12:00 - 12:30",
  "13:00 - 13:30",
  "13:30 - 14:00",
  "14:00 - 14:30",
  "14:30 - 15:00",
  "15:00 - 15:30",
  "15:30 - 16:00",
  "16:00 - 16:30",
  "16:30 - 17:00",
  "18:00 - 18:30",
  "18:30 - 19:00",
  "19:00 - 19:30",
  "19:30 - 20:00",
  "20:00 - 20:30",
  "20:30 - 21:00",
];

const namaSesi = {
  1: "Selfphoto",
  2: "Family",
  3: "Birthday",
  4: "Prewedding",
  5: "Maternity",
  6: "Graduation",
  7: "Photobox Cream",
  8: "Lift Photobox",
};

let dataBooking = JSON.parse(localStorage.getItem("dataBooking")) || [];

// ====== NAVIGATION ======
function goTo(pageId) {
  document
    .querySelectorAll(".page")
    .forEach((p) => p.classList.remove("active"));
  document
    .querySelectorAll(".nav-btn")
    .forEach((b) => b.classList.remove("active"));

  document.getElementById(pageId).classList.add("active");
  document
    .querySelector(`.nav-btn[data-page="${pageId}"]`)
    .classList.add("active");
}

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => goTo(btn.dataset.page));
});

// ====== BOOKING LOGIC ======
const tanggalInput = document.getElementById("tanggal");
const sesiSelect = document.getElementById("sesi");
const slotSelect = document.getElementById("slot");

function tentukanResource(sesi) {
  return sesi >= 1 && sesi <= 6 ? "A" : "B";
}

function slotTersedia(tanggal, slot, resource) {
  return !dataBooking.some(
    (b) => b.tanggal === tanggal && b.slot === slot && b.resource === resource,
  );
}

function perbaruiSlot() {
  const tanggal = tanggalInput.value;
  const sesi = parseInt(sesiSelect.value);

  slotSelect.innerHTML = "";

  if (!tanggal || !sesi) {
    slotSelect.innerHTML = `<option value="">-- Pilih Tanggal & Sesi Dahulu --</option>`;
    return;
  }

  const resource = tentukanResource(sesi);
  const tersedia = slotWaktu.filter((s) => slotTersedia(tanggal, s, resource));

  if (tersedia.length === 0) {
    slotSelect.innerHTML = `<option value="">-- Slot Penuh --</option>`;
    return;
  }

  slotSelect.innerHTML =
    `<option value="">-- Pilih Slot Waktu --</option>` +
    tersedia.map((s) => `<option value="${s}">${s}</option>`).join("");
}

tanggalInput.addEventListener("change", perbaruiSlot);
sesiSelect.addEventListener("change", perbaruiSlot);

document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const tanggal = tanggalInput.value;
  const sesi = parseInt(sesiSelect.value);
  const slot = slotSelect.value;
  const nama = document.getElementById("nama").value;
  const hp = document.getElementById("hp").value;
  const instagram = document.getElementById("instagram").value;
  const email = document.getElementById("email").value;

  if (!tanggal || !sesi || !slot) {
    alert("Mohon lengkapi tanggal, sesi, dan slot waktu.");
    return;
  }

  const resource = tentukanResource(sesi);

  if (!slotTersedia(tanggal, slot, resource)) {
    alert("Maaf, slot sudah penuh untuk sesi ini. Silakan pilih slot lain.");
    perbaruiSlot();
    return;
  }

  const booking = {
    tanggal,
    slot,
    jenisSesi: namaSesi[sesi],
    resource,
    nama,
    hp,
    instagram,
    email,
  };

  dataBooking.push(booking);
  localStorage.setItem("dataBooking", JSON.stringify(dataBooking));

  tampilkanHasilBooking(booking);
  this.reset();
  perbaruiSlot();
});

function tampilkanHasilBooking(b) {
  const hasil = document.getElementById("hasilBooking");
  hasil.classList.remove("hidden");
  hasil.innerHTML = `
    <h3>Booking Berhasil</h3>
    <p><span>Nama Pemesan</span><span>${b.nama}</span></p>
    <p><span>No. HP</span><span>${b.hp}</span></p>
    <p><span>Instagram</span><span>${b.instagram || "-"}</span></p>
    <p><span>Email</span><span>${b.email || "-"}</span></p>
    <p><span>Tanggal</span><span>${b.tanggal}</span></p>
    <p><span>Waktu</span><span>${b.slot}</span></p>
    <p><span>Jenis Sesi</span><span>${b.jenisSesi}</span></p>
    <span class="note">Terima kasih sudah booking di Kamou Photo Studio.<br>
    Kami tunggu kedatangannya, diharapkan untuk tepat waktu :)</span>
  `;
}

// ====== ESTIMASI BIAYA ======
document
  .getElementById("estimasiForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const kategori = parseInt(
      document.getElementById("kategoriEstimasi").value,
    );
    const orang = parseInt(document.getElementById("jumlahOrang").value);
    const hasil = document.getElementById("hasilEstimasi");
    hasil.classList.remove("hidden");

    let paket = "",
      hargaPaket = 0,
      extra = 0,
      hargaExtra = 0;

    if (kategori === 2) {
      hasil.innerHTML = `
      <h3>Estimasi Biaya</h3>
      <p><span>Paket</span><span>Family / Birthday / Maternity</span></p>
      <p><span>Harga</span><span>Rp 200.000 - Rp 350.000</span></p>
      <span class="note">Total menyesuaikan paket. Paket dipilih saat booking.</span>
    `;
      return;
    }

    if (kategori === 3) {
      hasil.innerHTML = `
      <h3>Estimasi Biaya</h3>
      <p><span>Paket</span><span>Prewedding / Graduation</span></p>
      <p><span>Harga</span><span>Rp 300.000 - Rp 600.000</span></p>
      <span class="note">Total menyesuaikan paket. Paket dipilih saat booking.</span>
    `;
      return;
    }

    if (kategori === 1) {
      if (orang === 1) {
        paket = "Selfphoto (1 Orang / 10 Menit)";
        hargaPaket = 35000;
      } else if (orang === 2) {
        paket = "Selfphoto (2 Orang / 15 Menit)";
        hargaPaket = 50000;
      } else if (orang >= 3 && orang <= 4) {
        paket = "Selfphoto (3-4 Orang / 20 Menit)";
        hargaPaket = 85000;
      } else {
        paket = "Selfphoto (3-4 Orang / 20 Menit)";
        hargaPaket = 85000;
        extra = orang - 4;
        hargaExtra = extra * 20000;
      }
    } else if (kategori === 4) {
      if (orang === 1) {
        paket = "Photobox (1 Orang / 8 Menit)";
        hargaPaket = 30000;
      } else if (orang === 2) {
        paket = "Photobox (2 Orang / 10 Menit)";
        hargaPaket = 45000;
      } else if (orang >= 3 && orang <= 4) {
        paket = "Photobox (3-4 Orang / 15 Menit)";
        hargaPaket = 80000;
      } else {
        paket = "Photobox (3-4 Orang / 15 Menit)";
        hargaPaket = 80000;
        extra = orang - 4;
        hargaExtra = extra * 15000;
      }
    } else {
      hasil.innerHTML = `<p>Pilih kategori terlebih dahulu.</p>`;
      return;
    }

    const total = hargaPaket + hargaExtra;

    hasil.innerHTML = `
    <h3>Estimasi Biaya</h3>
    <p><span>Paket</span><span>${paket}</span></p>
    <p><span>Harga Paket</span><span>Rp ${hargaPaket.toLocaleString("id-ID")}</span></p>
    ${extra > 0 ? `<p><span>Extra Orang</span><span>${extra} x Rp ${(hargaExtra / extra).toLocaleString("id-ID")}</span></p>` : ""}
    <p><span><strong>TOTAL</strong></span><span><strong>Rp ${total.toLocaleString("id-ID")}</strong></span></p>
    <span class="note">Harga dapat berubah tergantung extra setelah sesi foto.</span>
  `;
  });

// ====== ADMIN ======
document.getElementById("adminForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const kode = document.getElementById("kodeAdmin").value;
  const content = document.getElementById("adminContent");

  if (kode === "12345") {
    content.classList.remove("hidden");
    tampilkanDaftarBooking();
  } else {
    alert("Akses ditolak. Kode admin salah.");
    content.classList.add("hidden");
  }
});

function tampilkanDaftarBooking() {
  const tbody = document.querySelector("#tabelBooking tbody");
  const kosong = document.getElementById("kosongBooking");
  tbody.innerHTML = "";

  if (dataBooking.length === 0) {
    kosong.classList.remove("hidden");
    return;
  }
  kosong.classList.add("hidden");

  dataBooking.forEach((b, i) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${i + 1}</td>
      <td>${b.tanggal}</td>
      <td>${b.slot}</td>
      <td>${b.jenisSesi}</td>
      <td>${b.resource === "A" ? "Selfphoto" : "Photobox"}</td>
      <td>${b.nama}</td>
    `;
    tbody.appendChild(row);
  });
}
