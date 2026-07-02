CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  author VARCHAR(120) NOT NULL,
  synopsis TEXT NOT NULL,
  image_url TEXT DEFAULT ''
);

INSERT INTO books (title, author, synopsis, image_url) VALUES
(
  'Laut Bercerita',
  'Leila S. Chudori',
  'Novel tentang keluarga, aktivisme, dan jejak kehilangan pada masa politik yang keras.',
  'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80'
),
(
  'Filosofi Teras',
  'Henry Manampiring',
  'Pengantar populer mengenai cara berpikir Stoik untuk menghadapi hal yang berada di luar kendali.',
  'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80'
),
(
  'Bumi Manusia',
  'Pramoedya Ananta Toer',
  'Kisah Minke, seorang pribumi terdidik, yang menghadapi ketimpangan sosial pada masa kolonial.',
  'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=600&q=80'
);
