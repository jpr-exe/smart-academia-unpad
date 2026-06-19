# Panduan Menjalankan Smart Academic Policy Assistant (SAPA)

Selamat datang di repositori Smart Academic Policy Assistant (SAPA). Dokumen ini dibuat untuk membantu Anda memahami, mempersiapkan, dan menjalankan aplikasi ini di komputer lokal Anda dengan langkah-langkah yang sederhana dan mudah diikuti.

SAPA adalah sistem asisten akademik berbasis Semantic Web yang dirancang khusus untuk lingkungan Universitas Padjadjaran (UNPAD). Aplikasi ini membantu mahasiswa mencari jawaban terkait kebijakan akademik menggunakan pendekatan graf pengetahuan (Knowledge Graph), data RDF, serta kueri SPARQL dengan antarmuka yang modern dan responsif.

---

## Persiapan Awal

Sebelum menjalankan aplikasi, pastikan komputer Anda telah memenuhi beberapa persyaratan perangkat lunak berikut ini:

1. Runtime Engine:
   Kami sangat menyarankan menggunakan Bun (versi 1.0.0 atau yang lebih baru) karena proyek ini menggunakan file pengunci bun.lock. Namun, jika Anda lebih terbiasa dengan Node.js (versi 18.0.0 atau yang lebih baru), Anda tetap dapat menggunakannya bersama dengan NPM.

2. Perangkat Lunak Tambahan:
   - Git: Dibutuhkan jika Anda memilih untuk mengunduh kode menggunakan perintah klon (Metode A).
   - Aplikasi Pengekstrak ZIP (seperti WinRAR, 7-Zip, atau pengekstrak bawaan sistem operasi): Dibutuhkan jika Anda memilih mengunduh atau menggunakan file ZIP (Metode B).

---

## Langkah-Langkah Menjalankan Aplikasi

Berikut adalah urutan langkah yang perlu Anda lakukan untuk menyiapkan dan menjalankan aplikasi di lingkungan pengembangan lokal Anda:

### 1. Menyiapkan Kode Sumber Aplikasi

Anda dapat memilih salah satu dari dua metode di bawah ini untuk mendapatkan folder proyek di komputer Anda:

#### Metode A: Menggunakan Git (Kloning Repositori)
Pilihlah metode ini jika komputer Anda sudah terpasang Git dan Anda ingin terhubung langsung dengan repositori GitHub.

1. Buka aplikasi terminal (Command Prompt, PowerShell, atau Git Bash) di komputer Anda.
2. Jalankan perintah berikut untuk menyalin kode proyek ke komputer Anda:
   ```bash
   git clone <url-repositori-anda>
   ```
3. Masuk ke dalam folder proyek yang baru saja disalin dengan menjalankan perintah:
   ```bash
   cd smart-academia-unpad
   ```

#### Metode B: Menggunakan File ZIP (Unduhan GitHub atau File Lokal)
Pilihlah metode ini jika Anda mendownload proyek sebagai arsip ZIP dari GitHub atau jika file ZIP aplikasi sudah tersimpan di penyimpanan komputer/laptop Anda.

1. Cari file ZIP proyek di komputer Anda (misalnya di folder Downloads). Jika mendownload dari GitHub, Anda bisa menekan tombol hijau bertuliskan "Code" di halaman repositori lalu pilih "Download ZIP".
2. Ekstrak isi file ZIP tersebut menggunakan aplikasi pengekstrak (seperti WinRAR, 7-Zip, atau klik kanan lalu pilih Extract All pada Windows).
3. Setelah diekstrak, buka aplikasi terminal (Command Prompt atau PowerShell).
4. Arahkan terminal masuk ke dalam folder hasil ekstrak tersebut menggunakan perintah `cd`. Sebagai contoh:
   ```bash
   cd C:\Jalur\Ke\Folder\Hasil\Ekstrak\smart-academia-unpad
   ```
   Pastikan terminal Anda saat ini aktif berada di dalam direktori yang memiliki file package.json.

### 2. Memasang Dependensi
Untuk memasang seluruh pustaka (library) yang dibutuhkan oleh aplikasi, jalankan salah satu perintah di bawah ini sesuai dengan runtime yang Anda gunakan.

Jika menggunakan Bun (Disarankan):
```bash
bun install
```

Jika menggunakan Node.js / NPM:
```bash
npm install
```

Tunggu hingga proses instalasi selesai. Proses ini akan membaca konfigurasi dari file package.json dan mengunduh pustaka ke dalam folder node_modules.

### 3. Menjalankan Server Pengembangan
Setelah dependensi terpasang, Anda bisa menyalakan server lokal untuk melihat aplikasi secara langsung.

Jika menggunakan Bun (Disarankan):
```bash
bun run dev
```

Jika menggunakan Node.js / NPM:
```bash
npm run dev
```

Setelah menjalankan perintah tersebut, terminal akan menampilkan alamat URL lokal, biasanya http://localhost:3000 atau http://localhost:5173. Buka alamat tersebut di peramban (browser) pilihan Anda untuk mulai menjelajahi aplikasi.

---

## Build untuk Produksi

Jika Anda ingin mengompilasi aplikasi ini ke dalam bentuk kode produksi yang optimal dan siap dideploy, Anda dapat mengikuti langkah-langkah berikut:

1. Jalankan perintah kompilasi:
   Jika menggunakan Bun:
   ```bash
   bun run build
   ```
   
   Jika menggunakan NPM:
   ```bash
   npm run build
   ```

2. Setelah proses kompilasi selesai, hasil build akan berada di direktori dist. Anda dapat mengujinya secara lokal dengan perintah preview:
   Jika menggunakan Bun:
   ```bash
   bun run preview
   ```
   
   Jika menggunakan NPM:
   ```bash
   npm run preview
   ```

---

## Struktur Folder Utama

Untuk membantu Anda memahami navigasi kode di dalam proyek ini, berikut adalah ringkasan struktur folder yang ada:

- src/routes: Berisi halaman-halaman aplikasi yang diatur menggunakan sistem file-based routing dari TanStack Router. Halaman utama berada di index.tsx, halaman pencarian di search.tsx, dan visualisasi graf di graph.tsx.
- src/components: Kumpulan komponen antarmuka (UI) yang digunakan kembali di berbagai halaman.
- src/lib: Menyimpan modul utilitas, data simulasi (mock-data.ts), serta fungsi logika pendukung lainnya.
- src/styles.css: File utama yang mendefinisikan sistem desain, variabel warna, gradasi warna, dan gaya visual aplikasi.

---

## Mengatasi Masalah (Troubleshooting)

Apabila Anda menemui kendala saat menjalankan aplikasi, beberapa langkah berikut dapat membantu menyelesaikannya:

1. Bersihkan Folder Node Modules:
   Terkadang terjadi ketidakcocokan paket saat instalasi pertama kali. Anda bisa menghapus folder node_modules dan file bun.lock atau package-lock.json, lalu jalankan instalasi ulang dengan perintah bun install atau npm install.
   
2. Pastikan Versi Node.js/Bun Sesuai:
   Jika terjadi error saat menjalankan server pengembangan, pastikan versi Node.js Anda minimal versi 18 atau Bun minimal versi 1.0.

Jika Anda memiliki pertanyaan lebih lanjut atau memerlukan bantuan, jangan ragu untuk berdiskusi dengan tim pengembang atau dosen pengampu mata kuliah terkait. Selamat mencoba dan semoga proyek ini bermanfaat bagi Anda.
