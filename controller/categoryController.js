const db= require('../db/db')


exports.getallcategories= async(req,res)=>{
    try {
        const result = await db.query('SELECT * FROM category');
        res.render('categories/index', { categories: result.rows });
      } catch (err) {
        console.error(err);
        res.status(500).send('Internal Server Error');
      }
}

// displaying form
exports.showCreateForm = (req, res) => {
    res.render('categories/create');
  };

// creating categories on the form
exports.createCategories= async(req, res)=>{
  try{
    const {categoryName, description}= req.body;
    'INSERT INTO category(name, description) VALUES($1, $2)',
    [categoryName, description]

    res.redirect('/')
}
catch(err){
    console.log(err);
    res.status(500).send('Internal Server Error')
}

        
}
// EDITING OF THE CATEGORY FROM
exports.showEditForm = async (req, res) => {
    const id = req.params.id;
    const result = await db.query(
      'SELECT * FROM category WHERE id = $1',
      [id]
    );
    res.render('categories/edit', { category: result.rows[0] });
  };
//UPDATE
  exports.updateCategory = async (req, res) => {
    const id = req.params.id;
    const { name, description } = req.body;
  
    await db.query(
      'UPDATE category SET name=$1, description=$2 WHERE id=$3',
      [name, description, id]
    );
  
    res.redirect('/');
  };
    // DELETE
  exports.deleteCategory = async (req, res) => {
    const id = req.params.id;
  
    const items = await db.query(
      'SELECT * FROM items WHERE category_id = $1',
      [id]
    );
  
    if (items.rows.length > 0) {
      return res.send('Cannot delete category with items inside');
    }
  
    await db.query('DELETE FROM category WHERE id=$1', [id]);
    res.redirect('/');
  };
  