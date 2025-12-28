const db = require('../db/db');

exports.getallitemsBycategory = async (req, res) => {
  try {
    const categoryId = req.params.categoryId;

    const itemResult = await db.query(
      'SELECT * FROM items WHERE category_id = $1',
      [categoryId]
    );

    const categoryResult = await db.query(
      'SELECT name FROM category WHERE id = $1',
      [categoryId]
    );

    const categoryName =
      categoryResult.rows.length > 0
        ? categoryResult.rows[0].name
        : 'Unknown Category';

    res.render('items/index', {
      items: itemResult.rows,
      categoryName: categoryName
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
};
exports.showCreateForm = async (req, res) => {
    try {
      const categories = await db.query('SELECT * FROM category');
      res.render('items/create', { categories: categories.rows });
    } catch (err) {
      console.error(err);
      res.status(500).send('Internal Server Error');
    }
  };

exports.createItem = async (req, res) => {
  try {
    const { itemName, quantity, price, categoryId } = req.body;

    await db.query(
      'INSERT INTO items(name, quantity, price, category_id) VALUES($1,$2,$3,$4)',
      [itemName, quantity, price, categoryId]
    );

    res.redirect(`/items/${categoryId}`);
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
};

exports.showEditForm = async (req, res) => {
    const id = req.params.id;
  
    const item = await db.query(
      'SELECT * FROM items WHERE id=$1',
      [id]
    );
  
    const categories = await db.query('SELECT * FROM category');
  
    res.render('items/edit', {
      item: item.rows[0],
      categories: categories.rows
    });
  };
  exports.updateItem = async (req, res) => {
    const id = req.params.id;
    const { name, quantity, price, category_id } = req.body;
  
    await db.query(
      'UPDATE items SET name=$1, quantity=$2, price=$3, category_id=$4 WHERE id=$5',
      [name, quantity, price, category_id, id]
    );
  
    res.redirect(`/items/${category_id}`);
  };
  exports.deleteItem = async (req, res) => {
    const id = req.params.id;
  
    const item = await db.query(
      'SELECT category_id FROM items WHERE id=$1',
      [id]
    );
  
    await db.query('DELETE FROM items WHERE id=$1', [id]);
  
    res.redirect(`/items/${item.rows[0].category_id}`);
  };
      