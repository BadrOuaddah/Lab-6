USE lab_product;

INSERT IGNORE INTO categories (name)
VALUES ('Électronique'), ('Livres'), ('Vêtements');

INSERT INTO products (name, price, category_id)
SELECT 'Smartphone', 699.99, c.id FROM categories c
WHERE c.name = 'Électronique'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Smartphone');

INSERT INTO products (name, price, category_id)
SELECT 'Roman', 14.99, c.id FROM categories c
WHERE c.name = 'Livres'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'Roman');

INSERT INTO products (name, price, category_id)
SELECT 'T-shirt', 19.99, c.id FROM categories c
WHERE c.name = 'Vêtements'
AND NOT EXISTS (SELECT 1 FROM products WHERE name = 'T-shirt');
