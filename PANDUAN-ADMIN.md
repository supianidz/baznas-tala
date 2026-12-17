# Panduan Admin Website BAZNAS Kabupaten Tanah Laut

Panduan ini untuk admin BAZNAS yang mengelola berita, program, rekening, QRIS, data lembaga, dan kalkulator zakat.
Semua perubahan dilakukan di halaman admin, tanpa perlu mengubah kode.

Halaman admin: **https://baznastanahlaut.or.id/admin**

> Tampilan halaman admin berbahasa Inggris. Arti tombol yang sering dipakai:
>
> | Tombol      | Artinya                         |
> | ----------- | ------------------------------- |
> | New         | Buat baru                       |
> | Save        | Simpan dan terbitkan            |
> | Delete      | Hapus                           |
> | Upload      | Unggah file                     |
> | Sign In     | Masuk                           |
> | Authorize   | Izinkan                         |

## 1. Masuk ke halaman admin

### Akun yang dipakai

Admin memakai **satu akun GitHub atas nama BAZNAS Kabupaten Tanah Laut**, dibuat dengan email resmi lembaga,
bukan email pribadi. Akun ini diundang oleh pengelola teknis sebagai collaborator di repo website
`baznas-tala` saja. Undangan masuk ke email resmi lembaga dan perlu diterima sekali.

- Simpan kata sandi akun ini di tempat aman milik lembaga, dan ganti bila ada admin yang tidak bertugas lagi.
- Nyalakan verifikasi dua langkah (two-factor authentication) di pengaturan akun GitHub.
- Jangan pakai akun ini untuk keperluan lain.

### Cara masuk

1. Buka **https://baznastanahlaut.or.id/admin**.
2. Tekan **Sign In with GitHub** (Masuk dengan GitHub).
3. Jendela GitHub terbuka. Masuk dengan akun GitHub BAZNAS.
4. Saat pertama kali, GitHub menanyakan izin untuk **Admin Website BAZNAS Tanah Laut**. Tekan **Authorize**.
5. Setelah masuk, menu di sebelah kiri berisi **Berita**, **Program**, dan **Pengaturan website**.

Bila jendela GitHub tidak muncul, izinkan pop-up untuk alamat website ini di browser, lalu ulangi.

Jangan bagikan kata sandi kepada siapa pun. Keluar dari halaman admin bila memakai komputer bersama.

## 2. Menambah berita

1. Pilih menu **Berita**, lalu tekan **New**.
2. Isi kolom berikut:
   - **Judul**: judul berita, 5 sampai 120 karakter.
   - **Slug (alamat halaman)**: alamat berita, hanya huruf kecil, angka, dan tanda hubung.
     Contoh: `penyaluran-zakat-desember-2026`. Alamatnya menjadi `/berita/penyaluran-zakat-desember-2026`.
     Jangan ubah slug setelah berita terbit, karena tautan lama akan rusak.
   - **Tanggal**: tanggal kegiatan atau tanggal terbit.
   - **Kategori**: Kegiatan, Penyaluran, Pengumuman, atau Artikel.
   - **Gambar utama**: foto mendatar (landscape). Lihat bagian 4.
   - **Keterangan gambar**: satu kalimat yang menjelaskan isi foto.
   - **Ringkasan**: satu sampai dua kalimat, tampil di daftar berita dan Google.
   - **Isi berita**: tulisan lengkap. Gunakan tombol di atas kotak isi untuk judul kecil, huruf tebal, daftar, atau tautan.
   - **Terbitkan**: nyalakan agar tampil di website. Matikan bila masih draf.
   - **Konten contoh**: biarkan mati.
3. Tekan **Save**. Berita akan tampil di website dalam beberapa menit (lihat bagian 7).

Berita terbaru otomatis tampil di beranda. Kolom yang wajib diisi ditandai, dan halaman admin tidak bisa
menyimpan bila ada kolom wajib yang kosong atau salah format.

## 3. Menambah program

1. Pilih menu **Program**, lalu tekan **New**.
2. Isi **Nama program**, **Slug**, **Kategori** (Pendidikan, Kesehatan, Ekonomi, Kemanusiaan, Dakwah),
   **Gambar utama**, **Keterangan gambar**, **Ringkasan**, dan **Isi program**.
3. Isi **Urutan tampil** dengan angka. Angka lebih kecil tampil lebih dulu, dan tiga program teratas
   tampil di beranda.
4. Nyalakan **Terbitkan**, lalu tekan **Save**.

Untuk menyembunyikan program tanpa menghapusnya, buka program itu, matikan **Terbitkan**, lalu **Save**.

## 4. Mengganti gambar

1. Buka berita, program, atau pengaturan yang gambarnya ingin diganti.
2. Pada kolom gambar, pilih gambar baru dari komputer atau HP Anda, atau pilih gambar yang sudah pernah diunggah.
3. Tekan **Save**.

### Kecilkan foto sebelum diunggah

Foto dari HP biasanya berukuran 3 sampai 8 MB, terlalu besar untuk website. Sebelum mengunggah:

- **Lebar maksimal 1600 piksel.** Untuk foto berita dan program, ukuran ideal 1600 x 900 piksel.
- **Ukuran file di bawah 1 MB.** Halaman admin menolak file di atas 5 MB.
- **Format JPG atau PNG.** Halaman admin otomatis mengubahnya ke format WebP saat diunggah.

Cara mengecilkan:

- **Di komputer:** buka **squoosh.app** di browser, seret foto ke halaman, nyalakan **Resize**
  lalu isi lebar `1600`, pilih format **MozJPEG** dengan kualitas sekitar `75`, lalu unduh hasilnya.
- **Di HP:** gunakan fitur **Ubah ukuran** atau **Resize** di aplikasi galeri, atau aplikasi pengecil foto,
  dengan lebar 1600 piksel.

Periksa ukuran file sebelum mengunggah. Bila masih di atas 1 MB, turunkan kualitasnya sedikit.

### Tips lain

- Gunakan foto resmi milik BAZNAS atau foto yang sudah mendapat izin.
- Untuk berita dan program, gunakan foto mendatar.
- Untuk foto pengurus, gunakan foto persegi (1:1), lebar 800 piksel sudah cukup.
- Hindari foto wajah penerima bantuan tanpa izin, terutama anak-anak.

## 5. Mengubah rekening dan QRIS

1. Pilih menu **Pengaturan website**, lalu **Rekening dan QRIS**.
2. Pada **Rekening donasi**, ubah **Nama bank**, **Nomor rekening**, **Atas nama**, dan **Peruntukan**.
   Tekan tombol tambah untuk menambah rekening, atau ikon hapus untuk menghapus rekening.
3. Pada **Gambar QRIS**, unggah gambar QRIS resmi (sebaiknya PNG agar kode tetap tajam).
4. Isi **Nama merchant QRIS** sesuai yang tertera pada QRIS.
5. Tekan **Save**.

Periksa ulang nomor rekening sebelum menyimpan, karena donatur akan mentransfer ke nomor ini.
Setelah website terbit ulang, buka halaman **/donasi** dan coba pindai QRIS dengan HP untuk memastikan
nama merchant-nya benar.

## 6. Mengubah data lembaga dan profil

Di menu **Pengaturan website**:

- **Identitas dan kontak**: nama lembaga, logo, alamat, tautan Google Maps, telepon, nomor WhatsApp admin,
  email, jam layanan, dan akun media sosial.
  Nomor WhatsApp ditulis dengan awalan 62 tanpa tanda +, misalnya `6281234567890`.
  Kosongkan akun media sosial yang tidak dipakai.
- **Peta di halaman Kontak**: buka lokasi kantor di Google Maps, pilih **Bagikan**, lalu **Sematkan peta**
  (Embed a map). Salin HTML-nya dan tempel di isian ini. Kosongkan untuk menyembunyikan peta.
- **Profil lembaga**: paragraf tentang lembaga, visi, misi, dan daftar pengurus (nama, jabatan, foto).

Setelah semua data resmi terisi, matikan **Tampilkan banner versi pratinjau** agar tulisan kuning di
bagian atas website hilang.

## 7. Menerbitkan perubahan

Setiap kali Anda menekan **Save**, perubahan langsung tersimpan dan website dibangun ulang secara otomatis.
Biasanya perubahan sudah tampil dalam **1 sampai 3 menit**.

Bila perubahan belum tampil:

1. Tunggu beberapa menit, lalu muat ulang halaman website (tarik ke bawah di HP, atau tekan Ctrl+F5 di komputer).
2. Pastikan kolom **Terbitkan** dalam keadaan menyala.
3. Bila tetap tidak tampil, hubungi pengelola teknis. Biasanya ada isian yang tidak sesuai format,
   misalnya slug yang sama dengan berita lain.

## 8. Menghapus berita atau program contoh

Website awal berisi beberapa berita dan program bertanda **Contoh**. Hapus semuanya sebelum peluncuran:

1. Buka berita atau program contoh.
2. Tekan **Delete** (bila tidak terlihat, buka menu tombol titik tiga di bagian atas), lalu konfirmasi.

Sebaiknya terbitkan dulu minimal satu program dan satu berita resmi sebelum menghapus semua contoh,
agar beranda tidak kosong.

## 9. Mengatur kalkulator zakat

Halaman **/kalkulator-zakat** membantu pengunjung menghitung perkiraan zakat penghasilan, zakat maal, dan
zakat emas. Hasilnya selalu ditandai sebagai perkiraan.

1. Pilih menu **Pengaturan website**, lalu **Kalkulator zakat**.
2. Isi **Tarif zakat (persen)** dan **Nisab dalam gram emas** sesuai ketetapan BAZNAS.
   Bila salah satu dikosongkan, kalkulator memberi tahu pengunjung bahwa angkanya belum diisi.
3. Isi **Harga emas per gram (Rp)** dan **Tanggal harga emas**, lalu perbarui secara berkala.
   Bila dikosongkan, pengunjung diminta mengisi harga emas sendiri.
4. Setelah semua angka dicek, matikan **Angka masih contoh** agar pemberitahuan kuning di halaman hilang.
5. Tekan **Save**.

Untuk menyembunyikan kalkulator, matikan **Tampilkan kalkulator zakat**, lalu tekan **Save**.
Halaman kalkulator dan tautannya di menu, footer, dan halaman donasi ikut hilang.
