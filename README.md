# OrthoApsol (v5, lengkap: Bab 1–32): ringkasan Apley & Solomon's System of Orthopaedics and Trauma (Apsol = Apley & Solomon)

Web app statis (PWA), tanpa server dan tanpa akun, dengan struktur yang sama seperti OrthoSalt: daftar bab → daftar subbab → ringkasan, plus kartu hafalan (Leitner), latihan soal, simulasi berwaktu, dan pencarian di semua bab. Setelah dibuka sekali dengan internet, semua bab tersimpan di HP dan bisa dipakai offline.

Versi ini memuat **seluruh 32 bab**: bagian *General orthopaedics* (Bab 1, hlm. 3, sampai Bab 12 operasi ortopedi, hlm. 317–347), seluruh bagian *Regional orthopaedics* (Bab 13 bahu dan pectoral girdle, hlm. 351, sampai Bab 21 ankle dan kaki, hlm. 647), dan seluruh bagian *Trauma* (Bab 22, hlm. 651, sampai Bab 32, hlm. 963). Total **2090 subbab** (2223 bagian ringkasan), **15283 kartu**, **160 soal pilihan ganda** dan **96 soal isian** (5 + 3 per bab), serta **470 skema gambar buatan sendiri** (SVG; tiap bab punya 9–39 skema).

Nama “OrthoApsol” (Apsol = Apley & Solomon) bisa diganti di `index.html`, `manifest.webmanifest`, dan `sw.js`. Warna aplikasi + ikon biru dengan huruf “A” patah (beda dari OrthoSalt yang amber “S”).

## Isi folder
- `index.html` — aplikasi (tampilan + daftar bab)
- `b01.json` … `b32.json` — isi tiap bab (dimuat saat bab dibuka dan disimpan untuk offline). Bab berikutnya = file `bNN.json` baru di folder yang sama, tanpa subfolder.
- `manifest.webmanifest`, `sw.js`, `icon-*.png`, `apple-touch-icon.png` — agar bisa dipasang di layar utama dan jalan offline
- `404.html` (salinan `index.html`) dan `.nojekyll` — untuk GitHub Pages

## Coba di komputer
`python3 -m http.server 8000` di dalam folder ini, lalu buka http://localhost:8000 (jangan buka `index.html` langsung dari folder: data bab dimuat lewat alamat web).

## Pasang di GitHub Pages
1. Buat **repo baru** (mis. `orthoapsol`), unggah semua isi folder ini ke root repo.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. Buka `https://<username>.github.io/orthoapsol/` di Safari/Chrome HP, lalu “Tambahkan ke Layar Utama” (atau tombol “Pasang” di pojok kanan atas).

Catatan: OrthoSalt dan OrthoApsol berada di domain `github.io` yang sama. Progres kartu/latihan Apley memakai awalan penyimpanan `ap_` (OrthoSalt memakai `sp_`), jadi keduanya tidak saling menimpa. Cache offline juga terpisah (`orthoapsol-v5`). Halaman diberi tag `noindex`; hapus baris `<meta name="robots" ...>` bila ingin bisa dicari di Google.

## Setelah mengubah isi
Naikkan nama cache di `sw.js` (`orthoapsol-v5` → `orthoapsol-v6`) supaya HP mengambil versi baru. Karena cache-first, setelah mengunggah perlu buka ulang aplikasi dua kali untuk melihat versi baru.

## Memperbarui dari v4
Bila v4 sudah terpasang di repo: unggah ulang **semua** isi folder ini ke repo yang sama dan timpa file lama (`index.html`, `sw.js`, dan seluruh `b01.json` … `b32.json`, karena skema baru ada di semua bab). Cache lama `orthoapsol-v4` diganti otomatis oleh `orthoapsol-v5`; buka aplikasi dua kali setelah deploy. Progres kartu dan latihan tetap tersimpan (awalan `ap_`).

## Profil publik (penting bila repo/halamannya publik)
- Tanpa gambar buku dan tanpa foto klinis. 470 skema bergambar digambar sendiri sebagai SVG (alur, perbandingan, tangga klasifikasi, dan sejenisnya), berlabel “Skema buatan sendiri (bukan gambar dari buku)” dengan keterangan bab dan halaman teks sumber; label di dalamnya hanya istilah dan fakta dari teks bab (tanpa orang, wajah, atau foto). Skema ditaruh di bawah tabel subbab yang bersangkutan.
- Tidak ada kutipan Inggris panjang dari buku: yang ≥ 5 kata diparafrase ke bahasa Indonesia atau dibuang. Istilah, nama klasifikasi, eponim, dan singkatan tetap dalam bahasa aslinya.
- Teks tosca bertanda [Di luar teks] = tambahan penyusun (mnemonik dan sejenisnya), bukan isi buku.
- Aplikasi gratis dan tanpa iklan, sumber lengkap di menu Info (edisi ke-10, CRC Press, 2018). Ada tautan dukungan sukarela (Saweria) di beranda dan menu Info. Catatan: menerima uang atas materi turunan dari buku ber-hak-cipta bisa melemahkan posisi “edukasi, nonkomersial”; pertimbangkan konsultasi hak cipta sebelum dibagikan luas (bukan nasihat hukum). Untuk menghapus tautannya, cari fungsi `supportCard` di `index.html`.

## Catatan teknis
- Semua bab dibangun dari lapisan teks asli PDF (1.037 hlm; nomor halaman cetak = halaman PDF − 25), setiap butir bertanda hlm.
- Hasil uji: tampilan HP gelap/terang, pencarian, kartu, kuis, simulasi, dan mode offline (38 berkas ter-cache) lolos tanpa galat.
- Bank soal masih kecil (5 pilihan ganda + 3 isian per bab; kunci tersebar di semua huruf dan bukan selalu opsi terpanjang); strukturnya siap diperbanyak.
