# Praktikum Web Desain — Pendaftaran Workshop

Panitia kampus membutuhkan satu halaman untuk simulasi pendaftaran Workshop Web Desain. Pengunjung mengisi nama, email, memilih sesi, dan menyetujui ketentuan. Jika data valid, halaman menampilkan konfirmasi tanpa berpindah halaman. Data digunakan selama simulasi dan tidak disimpan.

## 1. Jalankan kode awal

1. Ekstrak ZIP lalu buka folder `Praktikum_Bootstrap_Offline` di editor. File `index.html` berisi markup, `app.js` berisi event handler, dan `assets/bootstrap/` berisi Bootstrap 5.3.8 lokal.
2. Buka `index.html` langsung di browser. Pastikan form tampil dalam Card dengan tombol Bootstrap. Kamu bisa memutus koneksi internet untuk pengujian.
3. Coba kirim form kosong dan form dengan nama serta email valid. Perhatikan perbedaan validasi bawaan browser dan pesan sukses dari JavaScript. Pada kode awal, tombol Reset baru mengosongkan input.

## 2. Lengkapi form di index.html

**TODO 1 — Pilihan sesi.** Buat label dengan `for="sesi"` dan sebuah `select` dengan `id="sesi"`, `name="sesi"`, class `form-select`, serta atribut `required`. Opsi awal harus bernilai kosong dan bertuliskan “Pilih sesi”. Tambahkan “Pagi (09.00)” dan “Siang (13.00)”. Gunakan teks tersebut sebagai nilai opsi agar bisa langsung ditampilkan di ringkasan.

**TODO 2 — Persetujuan.** Tambahkan checkbox wajib dengan pembungkus `form-check mb-3`. Gunakan class `form-check-input` dan `form-check-label`. Pasangkan `id="setuju"` pada input dengan `for="setuju"` pada label “Saya menyetujui ketentuan workshop”.

## 3. Lengkapi handler submit di app.js

**TODO 3 — Ringkasan pendaftaran.** Gunakan `data.get("email")` dan `data.get("sesi")`. Ubah pesan sukses agar memuat nama, email, dan sesi. Contoh hasil:

> Pendaftaran berhasil untuk Rani. Email rani@example.com. Sesi Pagi (09.00).

Gunakan `textContent` untuk memasukkan data pengguna ke halaman. Event `submit` menangani pengiriman lewat tombol Daftar maupun keyboard. `event.preventDefault()` menahan perpindahan halaman setelah browser menerima input yang valid.

## 4. Tambahkan komponen Modal

**TODO 4 — Konfirmasi.** Sisipkan kerangka berikut di lokasi TODO 4 pada `index.html`, lalu lengkapi judul, isi, dan tombolnya.

```html
<div class="modal fade" id="modal-konfirmasi" tabindex="-1"
     aria-labelledby="judul-modal" aria-hidden="true">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h2 id="judul-modal" class="modal-title fs-5"><!-- Isi judul --></h2>
      </div>
      <div class="modal-body">
        <p id="ringkasan-modal"></p>
      </div>
      <div class="modal-footer">
        <!-- Tambahkan tombol Tutup dengan data-bs-dismiss="modal". -->
      </div>
    </div>
  </div>
</div>
```

Di bagian TODO 4 pada `app.js`, salin pesan sukses ke `#ringkasan-modal` menggunakan `textContent`. Ambil elemen `#modal-konfirmasi` dan tampilkan dengan `bootstrap.Modal.getOrCreateInstance(elemenModal).show()`, dengan `elemenModal` sebagai variabel yang berisi elemen tersebut. Gunakan `type="button"` dan class `btn btn-secondary` pada tombol Tutup. Uji kembali dengan internet terputus untuk memastikan bundle lokal dapat membuka dan menutup modal.

## 5. Lengkapi handler reset di app.js

**TODO 5 — Bersihkan pesan.** Pada event `reset`, kosongkan `statusDaftar.textContent` dan atur kembali `statusDaftar.className` menjadi `"mt-3"`. Browser mengembalikan input, pilihan sesi, dan checkbox ke nilai awal melalui tombol `type="reset"`.

## 6. Uji dan kumpulkan

| Skenario | Hasil yang diharapkan |
| --- | --- |
| Kirim form kosong atau isi email dengan `rani@` | Browser menahan pengiriman. Modal tidak terbuka. |
| Nama, email, dan persetujuan valid, tetapi sesi belum dipilih | Browser meminta sesi. |
| Nama, email, dan sesi valid, tetapi persetujuan belum dicentang | Browser meminta persetujuan. |
| Isi nama hanya dengan spasi dan lengkapi isian lain | Alert peringatan muncul. Modal tidak terbuka. |
| Kirim data lengkap dan valid saat offline | Alert sukses dan modal menampilkan nama, email, dan sesi. |
| Tutup modal, lalu klik Reset | Form kembali ke kondisi awal dan pesan hilang. |
| Ubah sesi lalu daftar lagi | Alert dan modal menampilkan sesi terbaru. |

Kumpulkan folder proyek sebagai ZIP beserta dua tangkapan layar, yaitu form dengan satu kesalahan validasi dan modal pendaftaran berhasil.

[Rujukan Bootstrap 5.3](https://getbootstrap.com/docs/5.3/getting-started/download/)
