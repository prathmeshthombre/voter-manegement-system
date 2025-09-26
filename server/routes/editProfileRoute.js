const express = require('express');
const upload = require('../config/multerConfig'); 
const { updateProfile, getProfile } = require('../controllers/editProfileController');  
const authenticateJWT = require('../middleware/authMiddleware');

const router = express.Router();
router.put('/api/users/edit-profile', authenticateJWT, upload, updateProfile);
router.get('/api/users/profile', authenticateJWT, getProfile); 
module.exports = router;
