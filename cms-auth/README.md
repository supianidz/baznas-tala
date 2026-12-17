# Login GitHub untuk halaman admin

Halaman admin (`/admin`) memakai [Sveltia CMS](https://github.com/sveltia/sveltia-cms). Agar admin cukup
menekan **Sign In with GitHub** tanpa token, dibutuhkan
[Sveltia CMS Authenticator](https://github.com/sveltia/sveltia-cms-auth) (lisensi MIT): sebuah Cloudflare
Worker kecil yang menjadi perantara login GitHub. Paket gratis Cloudflare Workers sudah cukup.

Folder ini hanya berisi `wrangler.toml` untuk BAZNAS. Kode worker diambil langsung dari repo resminya,
sehingga pembaruan keamanan dari pembuatnya bisa diikuti dengan `git pull`.

Semua langkah di bawah dilakukan oleh pengelola teknis, dengan akun Cloudflare dan GitHub milik sendiri.

> **Jangan pernah menempel Client Secret di chat, email, issue, commit, atau `config.yml`.**
> Client Secret hanya diketik di prompt terminal `wrangler secret put` (langkah 3).
> Bila secret sempat bocor, buka OAuth App di GitHub, tekan **Generate a new client secret**,
> hapus secret lama, lalu ulangi langkah 3.

## 1. Deploy worker

Butuh Node.js dan Git. Jalankan dari folder di luar repo ini:

```sh
git clone https://github.com/sveltia/sveltia-cms-auth.git baznas-cms-auth
cd baznas-cms-auth
cp ../baznas-tala/cms-auth/wrangler.toml ./wrangler.toml   # sesuaikan path ke repo baznas-tala
npx wrangler login                                          # masuk ke akun Cloudflare yang dipakai
npx wrangler deploy
```

Di akhir, Wrangler menampilkan alamat worker, contohnya:

```
https://baznas-cms-auth.<subdomain-akun>.workers.dev
```

Catat alamat ini. Selanjutnya disebut **URL worker**.

## 2. Buat GitHub OAuth App

Sebaiknya dibuat dari akun GitHub yang memegang repo `supianidz/baznas-tala`.

1. Buka <https://github.com/settings/applications/new>.
2. Isi:
   - **Application name**: `Admin Website BAZNAS Tanah Laut`
   - **Homepage URL**: `https://baznastanahlaut.or.id`
   - **Application description**: boleh kosong
   - **Authorization callback URL**: `<URL worker>/callback`
     Contoh: `https://baznas-cms-auth.<subdomain-akun>.workers.dev/callback`
3. Tekan **Register application**.
4. Salin **Client ID**.
5. Tekan **Generate a new client secret**. Secret hanya tampil sekali, jadi biarkan halaman tetap terbuka
   sampai langkah 3 selesai.

## 3. Simpan Client ID dan Client Secret di worker

Masih di folder `baznas-cms-auth`:

```sh
npx wrangler secret put GITHUB_CLIENT_ID       # tempel Client ID saat diminta
npx wrangler secret put GITHUB_CLIENT_SECRET   # tempel Client Secret saat diminta
```

`ALLOWED_DOMAINS` sudah diatur di `wrangler.toml`:

```
baznastanahlaut.or.id, *.baznastanahlaut.or.id, baznas-tala.pages.dev, *.baznas-tala.pages.dev, baznas.octopy.dev
```

Artinya login hanya bisa dipakai dari domain resmi, dari Cloudflare Pages project `baznas-tala`
(termasuk preview cabang), dan dari `baznas.octopy.dev`. Bila nama project Pages berbeda, ubah nilai itu lalu jalankan `npx wrangler deploy`
lagi. Ubah nilai ini lewat `wrangler.toml`, bukan dashboard, karena setiap deploy menimpa pengaturan di dashboard.

## 4. Sambungkan CMS ke worker

Di repo `baznas-tala`, buka `public/admin/config.yml`. Ganti `ganti-subdomain` pada `base_url` dengan
subdomain dari URL worker:

```yaml
backend:
  name: github
  repo: supianidz/baznas-tala
  branch: main
  base_url: https://baznas-cms-auth.ganti-subdomain.workers.dev   # ganti dengan URL worker
```

Commit dan push ke `main`. Setelah Cloudflare Pages selesai membangun ulang, buka `/admin` di
`baznas-tala.pages.dev` atau domain resmi, lalu tekan **Sign In with GitHub**.

## 5. Beri akses admin

Admin BAZNAS memakai satu akun GitHub atas nama lembaga, dibuat dengan email resmi BAZNAS.

1. Buka repo `supianidz/baznas-tala` > **Settings** > **Collaborators** > **Add people**.
2. Undang akun GitHub BAZNAS. Hanya repo ini, bukan repo atau organisasi lain.
3. Admin menerima undangan lewat email resmi, lalu bisa masuk ke `/admin`.

Saat pertama kali masuk, GitHub meminta izin untuk aplikasi **Admin Website BAZNAS Tanah Laut**.
Admin cukup menekan **Authorize**.

## Catatan

- Login lewat worker tidak berlaku di `localhost`. Untuk mencoba CMS secara lokal, pakai
  **Sign In Using Access Token** dengan fine-grained token yang hanya punya akses ke repo ini, atau
  **Work with Local Repository** di browser Chrome atau Edge.
- Bila admin dicabut aksesnya dari repo, login lewat worker otomatis tidak bisa menyimpan perubahan lagi.
- Untuk memperbarui worker: `git pull` di folder `baznas-cms-auth`, lalu `npx wrangler deploy`.
