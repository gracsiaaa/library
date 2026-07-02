# Mini Library Sederhana

Project belajar **React, JavaScript, Express, dan PostgreSQL**. Struktur sengaja dibuat ringkas agar mudah dipahami.

## Fitur

- Menampilkan buku dari PostgreSQL.
- Mencari buku berdasarkan judul atau penulis.
- Menambah buku.
- Mengubah buku.
- Menghapus buku.
- Menampilkan gambar sampul melalui URL gambar.

> Tidak ada login, Docker, upload file, folder controller, middleware, atau konfigurasi rumit. Semua endpoint backend berada di satu file: `server.js`.

## Struktur project

```text
simple-library-react-express/
├── server.js          # Seluruh backend Express + query PostgreSQL
├── database.sql       # Tabel books dan data contoh
├── package.json
└── client/
    └── src/
        ├── App.jsx    # Seluruh tampilan dan logika React
        ├── main.jsx
        └── style.css
```

## 1. Siapkan database PostgreSQL

Buat database bernama `simple_library` melalui pgAdmin atau terminal:

```sql
CREATE DATABASE simple_library;
```

Setelah itu, pilih database `simple_library`, lalu jalankan isi file `database.sql`.

Jika password PostgreSQL Anda bukan `postgres`, ubah bagian ini di `server.js`:

```js
password: process.env.DB_PASSWORD || "postgres",
```

## 2. Jalankan backend

Di folder utama project:

```bash
npm install
npm run dev
```

Backend aktif di:

```text
http://localhost:3000
```

## 3. Jalankan frontend

Buka terminal baru, lalu masuk ke folder `client`:

```bash
cd client
npm install
npm run dev
```

Buka alamat yang muncul di terminal. Biasanya:

```text
http://localhost:5173
```

## Endpoint API

| Method | Endpoint | Keterangan |
| --- | --- | --- |
| GET | `/api/books` | Ambil semua buku |
| GET | `/api/books?search=bumi` | Cari judul atau penulis |
| POST | `/api/books` | Tambah buku |
| PUT | `/api/books/:id` | Edit buku |
| DELETE | `/api/books/:id` | Hapus buku |

## Konsep yang dapat dipelajari

- `useState` untuk menyimpan data form, daftar buku, dan halaman aktif.
- `useEffect` untuk mengambil data saat React pertama kali dibuka.
- `fetch()` untuk komunikasi React dengan Express.
- CRUD dasar dengan PostgreSQL: `SELECT`, `INSERT`, `UPDATE`, dan `DELETE`.
- React form menggunakan `value`, `name`, dan `onChange`.

## Catatan

Karena ini proyek pembelajaran, halaman admin tidak menggunakan login. Jangan gunakan bentuk ini untuk aplikasi publik tanpa menambahkan autentikasi dan validasi yang lebih kuat.
