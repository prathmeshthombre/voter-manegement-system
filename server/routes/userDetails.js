const express = require('express');
const userDetailsController = require('../controllers/userDetailsController');

const router = express.Router();

router.post('/api/users/details', userDetailsController.upload.single('certification'), userDetailsController.addUserDetails);

module.exports = router;

