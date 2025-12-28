const express = require('express');
const itemController = require('../controller/itemController');
const router = express.Router();

router.get('/create', itemController.showCreateForm);
router.get('/:categoryId', itemController.getallitemsBycategory);
router.post('/create', itemController.createItem);

router.get('/:id/edit', itemController.showEditForm);
router.post('/:id/edit', itemController.updateItem);
router.post('/:id/delete', itemController.deleteItem);

module.exports = router;
