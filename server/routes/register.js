const express = require('express');
const upload = require('../config/multerConfig');
const registerUser = require('../controllers/registercontroller');

const router = express.Router();

router.post('/api/users/register', upload, registerUser);

module.exports = router;







