-- À exécuter sur votre base PostgreSQL (Neon, Supabase, etc.)

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(100),
  prenom VARCHAR(100),
  email VARCHAR(150),
  adresse TEXT,
  codepostal VARCHAR(20),
  infos TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER REFERENCES orders(id),
  product_id INTEGER,
  quantite INTEGER,
  price NUMERIC(10,2)
);
