const express = require('express');
const router = express.Router();
const { books, details, recommendation } = require('../controllers/bookControllers');

router.get('/books', books);
router.post('/details', details);
router.post('/recommendation', recommendation);

module.exports = router;
