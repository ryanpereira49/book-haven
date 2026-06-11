const express = require('express');
const router = express.Router();
const { helloworld, login, register, logout, getProfile } = require('../controllers/authControllers');

router.get('/helloworld', helloworld);
router.post('/login', login);
router.post('/register', register);
router.get('/profile', getProfile);
router.get('/logout', logout);

module.exports = router;
