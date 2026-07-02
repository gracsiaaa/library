import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000/api/books";

const emptyForm = {
  title: "",
  author: "",
  synopsis: "",
  imageUrl: "",
};

export default function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState("catalog");
  const [selectedBook, setSelectedBook] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getBooks();
  }, []);

  async function getBooks(keyword = "") {
    try {
      const response = await fetch(`${API_URL}?search=${encodeURIComponent(keyword)}`);
      const data = await response.json();
      setBooks(data);
    } catch {
      setMessage("Server belum terhubung. Pastikan backend sudah berjalan.");
    }
  }

  function handleSearch(event) {
    const keyword = event.target.value;
    setSearch(keyword);
    getBooks(keyword);
  }

  function openAddForm() {
    setSelectedBook(null);
    setForm(emptyForm);
    setPage("admin");
    setMessage("");
  }

  function openEditForm(book) {
    setSelectedBook(book);
    setForm({
      title: book.title,
      author: book.author,
      synopsis: book.synopsis,
      imageUrl: book.image_url,
    });
    setPage("admin");
    setMessage("");
  }

  function handleInput(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const method = selectedBook ? "PUT" : "POST";
    const url = selectedBook ? `${API_URL}/${selectedBook.id}` : API_URL;

    try {
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      setMessage(selectedBook ? "Buku berhasil diubah." : "Buku berhasil ditambahkan.");
      setSelectedBook(null);
      setForm(emptyForm);
      getBooks();
    } catch {
      setMessage("Gagal menyimpan data. Cek backend dan database.");
    }
  }

  async function deleteBook(id) {
    const isConfirmed = window.confirm("Hapus buku ini?");
    if (!isConfirmed) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      const data = await response.json();
      setMessage(data.message);
      getBooks();
    } catch {
      setMessage("Gagal menghapus buku.");
    }
  }

  return (
    <div className="app">
      <header>
        <div>
          <h1>Mini Library</h1>
        </div>
        <nav>
          <button className={page === "catalog" ? "active" : ""} onClick={() => setPage("catalog")}>
            Katalog
          </button>
          <button className={page === "admin" ? "active" : ""} onClick={openAddForm}>
            Admin
          </button>
        </nav>
      </header>

      <main>
        {page === "catalog" ? (
          <>
            <section className="intro">
              <div>
                <p className="label">KOLEKSI BUKU</p>
                <h2>Temukan buku untuk dibaca.</h2>
              </div>
              <button className="primary-button" onClick={openAddForm}>+ Tambah buku</button>
            </section>

            <input
              className="search"
              value={search}
              onChange={handleSearch}
              placeholder="Cari judul atau penulis..."
            />

            <p className="count">{books.length} buku ditemukan</p>

            <section className="book-grid">
              {books.map((book) => (
                <article className="book-card" key={book.id}>
                  {book.image_url ? (
                    <img src={book.image_url} alt={`Sampul ${book.title}`} />
                  ) : (
                    <div className="no-image">{book.title.charAt(0)}</div>
                  )}
                  <div className="book-content">
                    <h3>{book.title}</h3>
                    <p className="author">{book.author}</p>
                    <p>{book.synopsis}</p>
                    <button className="edit-link" onClick={() => openEditForm(book)}>Edit buku</button>
                  </div>
                </article>
              ))}
            </section>

            {books.length === 0 && <p className="empty">Buku tidak ditemukan.</p>}
          </>
        ) : (
          <section className="admin-page">
            <div className="admin-title">
              <div>
                <p className="label">ADMIN</p>
                <h2>{selectedBook ? "Edit buku" : "Tambah buku baru"}</h2>
              </div>
              <button className="secondary-button" onClick={() => setPage("catalog")}>Kembali ke katalog</button>
            </div>

            <form onSubmit={handleSubmit} className="book-form">
              <label>
                Judul buku
                <input name="title" value={form.title} onChange={handleInput} placeholder="Contoh: Bumi Manusia" />
              </label>

              <label>
                Nama penulis
                <input name="author" value={form.author} onChange={handleInput} placeholder="Contoh: Pramoedya Ananta Toer" />
              </label>

              <label>
                URL gambar sampul
                <input name="imageUrl" value={form.imageUrl} onChange={handleInput} placeholder="https://..." />
              </label>

              <label>
                Sinopsis
                <textarea name="synopsis" value={form.synopsis} onChange={handleInput} rows="6" placeholder="Tulis sinopsis singkat..." />
              </label>

              <div className="form-buttons">
                <button className="primary-button" type="submit">
                  {selectedBook ? "Simpan perubahan" : "Tambah buku"}
                </button>
                {selectedBook && (
                  <>
                    <button type="button" className="secondary-button" onClick={openAddForm}>Batal edit</button>
                    <button type="button" className="danger-button" onClick={() => deleteBook(selectedBook.id)}>Hapus buku</button>
                  </>
                )}
              </div>
            </form>
          </section>
        )}

        {message && <p className="message">{message}</p>}
      </main>
    </div>
  );
}
