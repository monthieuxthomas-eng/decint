// Exemple d'API serverless Vercel pour enregistrer une commande
// Utilise PostgreSQL (compatible Neon, Supabase, PlanetScale)

import { Client } from 'pg';

export default async function handler(req, res) {
  const client = new Client({
    connectionString: process.env.PG_CONNECTION_STRING,
    ssl: { rejectUnauthorized: false }
  });

  if (req.method === 'POST') {
    const { nom, prenom, email, adresse, codepostal, infos, cart } = req.body;
    if (!cart || !Array.isArray(cart) || cart.length === 0) {
      res.status(400).json({ error: 'Panier vide' });
      return;
    }
    try {
      await client.connect();
      // Création de la commande
      const result = await client.query(
        `INSERT INTO orders (nom, prenom, email, adresse, codepostal, infos, created_at)
         VALUES ($1, $2, $3, $4, $5, $6, NOW()) RETURNING id`,
        [nom, prenom, email, adresse, codepostal, infos]
      );
      const orderId = result.rows[0].id;
      // Insertion des produits du panier
      for (const item of cart) {
        await client.query(
          `INSERT INTO order_items (order_id, product_id, quantite, price)
           VALUES ($1, $2, $3, $4)`,
          [orderId, item.id, item.quantite || 1, item.price]
        );
      }
      res.status(200).json({ success: true, orderId });
    } catch (err) {
      res.status(500).json({ error: 'Erreur serveur', details: err.message });
    } finally {
      await client.end();
    }
  } else if (req.method === 'GET') {
    try {
      await client.connect();
      // Récupérer toutes les commandes avec leurs items
      const ordersRes = await client.query('SELECT * FROM orders ORDER BY created_at DESC');
      const orders = ordersRes.rows;
      for (const order of orders) {
        const itemsRes = await client.query('SELECT * FROM order_items WHERE order_id = $1', [order.id]);
        order.cart = itemsRes.rows;
      }
      res.status(200).json(orders);
    } catch (err) {
      res.status(500).json({ error: 'Erreur serveur', details: err.message });
    } finally {
      await client.end();
    }
  } else {
    res.status(405).json({ error: 'Méthode non autorisée' });
  }
}
