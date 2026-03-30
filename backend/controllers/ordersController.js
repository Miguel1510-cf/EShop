import pool from '../db.js';

export const createOrder = async (req, res) => {
  const { user_id, items, total } = req.body;

  if (!user_id || !Array.isArray(items) || typeof total !== 'number') {
    return res.status(400).json({ message: 'Datos de orden incompletos' });
  }

  const order = await pool.query(
    'INSERT INTO orders(user_id,total) VALUES($1,$2) RETURNING id',
    [user_id, total]
  );

  const orderId = order.rows[0].id;

  for (const item of items) {
    await pool.query(
      'INSERT INTO order_items(order_id,product_id,quantity,price) VALUES($1,$2,$3,$4)',
      [orderId, item.id, item.qty, item.price]
    );
  }

  res.json({ ok: true, orderId });
};
