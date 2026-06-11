const express = require('express');
const router = express.Router();
const { add, remove, load } = require('../controllers/wishlistControllers');
const { authenticate } = require('../middleware/auth');

router.post('/add', authenticate, add);
router.post('/remove', authenticate, remove);
router.post('/load', authenticate, load);

module.exports = router;
