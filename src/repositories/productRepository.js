const pool = require('../config/db');

async function getAll() {
  const [rows] = await pool.query(
    `SELECT p.*, c.name AS category_name
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     ORDER BY p.id`
  );
  return rows;
}

async function getById(id) {
  const [rows] = await pool.execute(
    `SELECT p.*, c.name AS category_name
     FROM products p
     LEFT JOIN categories c ON c.id = p.category_id
     WHERE p.id = ?`,
    [id]
  );
  return rows[0];
}

async function create(product) {
  const { name, price, category_id = null } = product;
  const [result] = await pool.execute(
    'INSERT INTO products (name, price, category_id) VALUES (?, ?, ?)',
    [name, price, category_id]
  );
  return getById(result.insertId);
}

async function update(id, product) {
  const { name, price, category_id = null } = product;
  await pool.execute(
    'UPDATE products SET name = ?, price = ?, category_id = ? WHERE id = ?',
    [name, price, category_id, id]
  );
  return getById(id);
}

async function remove(id) {
  const [result] = await pool.execute('DELETE FROM products WHERE id = ?', [id]);
  return result.affectedRows > 0;
}

async function search({
  name,
  minPrice,
  maxPrice,
  categoryId,
  limit = 10,
  offset = 0,
  sort = 'name'
}) {
  let sql = `SELECT p.*, c.name AS category_name
             FROM products p
             LEFT JOIN categories c ON c.id = p.category_id
             WHERE 1 = 1`;
  const params = [];

  if (name) {
    sql += ' AND p.name LIKE ?';
    params.push(`%${name}%`);
  }
  if (minPrice !== undefined) {
    sql += ' AND p.price >= ?';
    params.push(Number(minPrice));
  }
  if (maxPrice !== undefined) {
    sql += ' AND p.price <= ?';
    params.push(Number(maxPrice));
  }
  if (categoryId !== undefined) {
    sql += ' AND p.category_id = ?';
    params.push(Number(categoryId));
  }

  // SQL identifiers cannot be passed as ? parameters: whitelist sort columns.
  const allowedSortColumns = { name: 'p.name', price: 'p.price', id: 'p.id' };
  sql += ` ORDER BY ${allowedSortColumns[sort] || 'p.name'} LIMIT ? OFFSET ?`;
  params.push(Number.parseInt(limit, 10), Number.parseInt(offset, 10));

  const [rows] = await pool.execute(sql, params);
  return rows;
}

async function createWithCategory(product, categoryName) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    let categoryId = product.category_id ?? null;

    if (categoryName && categoryName.trim()) {
      const [catRows] = await connection.execute(
        'SELECT id FROM categories WHERE name = ?',
        [categoryName.trim()]
      );

      if (catRows.length > 0) {
        categoryId = catRows[0].id;
      } else {
        const [catResult] = await connection.execute(
          'INSERT INTO categories (name) VALUES (?)',
          [categoryName.trim()]
        );
        categoryId = catResult.insertId;
      }
    }

    const [result] = await connection.execute(
      'INSERT INTO products (name, price, category_id) VALUES (?, ?, ?)',
      [product.name, product.price, categoryId]
    );

    await connection.commit();
    const [rows] = await connection.execute(
      `SELECT p.*, c.name AS category_name
       FROM products p LEFT JOIN categories c ON c.id = p.category_id
       WHERE p.id = ?`,
      [result.insertId]
    );
    return rows[0];
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

module.exports = { getAll, getById, create, update, remove, search, createWithCategory };
