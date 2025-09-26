const express = require('express');
const loginUser = require('../controllers/loginController');  

const router = express.Router();


router.post('/api/users/login', loginUser);

module.exports = router;
