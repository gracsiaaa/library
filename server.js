import express from "express";
import cors from "cors";
import pg from "pg";

const { Pool } = pg;
const app = express();
const PORT = 3000;

const pool = new Pool({
  user: process.env.DB_USER || "postgres",
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "library",
  password: process.env.DB_PASSWORD || "110706ga",
  port: Number(process.env.DB_PORT || 5432),
});

app.use(cors());
app.use(express.json());

// Mengambil semua buku. Parameter ?search= dapat mencari judul atau penulis.
app.get("/api/books", async (req, res) => {
  try {
    const search = req.query.search || "";
    const result = await pool.query(
      `SELECT * FROM books
       WHERE title ILIKE $1 OR author ILIKE $1
       ORDER BY id DESC`,
      [`%${search}%`],
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengambil data buku." });
  }
});

// Menambah buku baru.
app.post("/api/books", async (req, res) => {
  const { title, author, synopsis, imageUrl } = req.body;

  if (!title || !author || !synopsis) {
    return res.status(400).json({ message: "Judul, penulis, dan sinopsis wajib diisi." });
  }

  try {
    const result = await pool.query(
      `INSERT INTO books (title, author, synopsis, image_url)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [title, author, synopsis, imageUrl || ""],
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Gagal menambah buku." });
  }
});

// Mengubah buku berdasarkan id.
app.put("/api/books/:id", async (req, res) => {
  const { title, author, synopsis, imageUrl } = req.body;

  if (!title || !author || !synopsis) {
    return res.status(400).json({ message: "Judul, penulis, dan sinopsis wajib diisi." });
  }

  try {
    const result = await pool.query(
      `UPDATE books
       SET title = $1, author = $2, synopsis = $3, image_url = $4
       WHERE id = $5
       RETURNING *`,
      [title, author, synopsis, imageUrl || "", req.params.id],
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Buku tidak ditemukan." });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Gagal mengubah buku." });
  }
});

// Menghapus buku berdasarkan id.
app.delete("/api/books/:id", async (req, res) => {
  try {
    const result = await pool.query("DELETE FROM books WHERE id = $1 RETURNING *", [req.params.id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Buku tidak ditemukan." });
    }

    res.json({ message: "Buku berhasil dihapus." });
  } catch (error) {
    res.status(500).json({ message: "Gagal menghapus buku." });
  }
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
