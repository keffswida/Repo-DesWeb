const form = document.querySelector("#form-daftar");
const statusDaftar = document.querySelector("#status");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const data = new FormData(form);
  const nama = data.get("nama").trim();

  if (nama === "") {
    statusDaftar.className = "alert alert-warning mt-3";
    statusDaftar.textContent = "Nama tidak boleh hanya berisi spasi.";
    form.elements.nama.focus();
    return;
  }

  // TODO 3: Baca email dan sesi dari data, lalu tampilkan ringkasannya.
  const email = data.get("email");
  const sesi = data.get("sesi");
  const pesan = "Pendaftaran berhasil untuk " + nama + ". Email " + email + ". Sesi " + sesi + ".";
  statusDaftar.className = "alert alert-success mt-3";
  statusDaftar.textContent = pesan;

  // TODO 4: Isi ringkasan modal dan tampilkan modal.
  const ringkasanModal = document.querySelector("#ringkasan-modal");
  ringkasanModal.textContent = pesan;
  const elemenModal = document.querySelector("#modal-konfirmasi");
  bootstrap.Modal.getOrCreateInstance(elemenModal).show();

  form.reset();
  statusDaftar.className = "alert alert-success mt-3";
  statusDaftar.textContent = pesan;
});

form.addEventListener("reset", function () {
  // TODO 5: Kosongkan pesan dan kembalikan class status menjadi mt-3.
  statusDaftar.textContent = "";
  statusDaftar.className = "mt-3";
});
