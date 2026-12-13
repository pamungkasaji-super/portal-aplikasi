# Portal Operasional

Satu pintu untuk semua aplikasi. Situs statis (HTML, CSS, JavaScript) tanpa build.

## Mengubah daftar aplikasi
Buka `app.js`, ubah bagian `APPS` di bagian atas (nama, deskripsi, link, badge, pintasan).
Warna per aplikasi diatur lewat `data-app` di `style.css` (clean, asset, atk, uniform).

## Deploy: GitHub lalu Vercel
1. Buat repo baru di GitHub (misal `portal-aplikasi`), lalu unggah semua file di folder ini ke root repo.
2. Di Vercel: Add New, Project, pilih repo tersebut.
3. Pengaturan: Framework Preset = **Other**. Build Command dan Output Directory dikosongkan. Root Directory = `./`.
4. Klik Deploy. Setiap push ke GitHub akan otomatis deploy ulang.
