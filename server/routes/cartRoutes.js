const express = require('express');
const router = express.Router();
const { fetch, loadCart, add, remove, increment, decrement } = require('../controllers/cartControllers');
const { authenticate } = require('../middleware/auth');

router.post('/fetch', authenticate, fetch);
router.post('/load', authenticate, loadCart);
router.post('/add', authenticate, add);
router.post('/remove', authenticate, remove);
router.post('/increment', authenticate, increment);
router.post('/decrement', authenticate, decrement);

module.exports = router;
