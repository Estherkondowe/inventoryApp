const express= require('express');
const categoryControl= require('../controller/categoryController')
const router = express.Router();

router.get('/', categoryControl.getallcategories);
router.get('/categories/create', categoryControl.showCreateForm);
router.post('/categories', categoryControl.createCategories)

router.get('/categories/:id/edit', categoryControl.showEditForm);
router.post('/categories/:id/edit', categoryControl.updateCategory);
router.post('/categories/:id/delete', categoryControl.deleteCategory);


module.exports= router;