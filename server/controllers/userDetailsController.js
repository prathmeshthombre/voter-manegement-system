const multer = require('multer');
const path = require('path');
const { createUserDetails, checkUserIdExists } = require('../models/userDetailsModel');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now()
     + path.extname(file.originalname)); 
  }
});

const upload = multer({ storage: storage });

const addUserDetails = async (req, res) => {
  try {
    const userDetails = req.body;
    

    if (req.file) {
      userDetails.certification = req.file.filename;
    }

    if (!userDetails.user_id || !userDetails.employment_status || !userDetails.job_role || !userDetails.industry) {
      return res.status(400).json({ error: "Missing required fields for user details" });
    }

    const userExists = await checkUserIdExists(userDetails.user_id);
    if (!userExists) {
      return res.status(400).json({ error: "User ID does not exist in Reg_Table" });
    }

    if (userDetails.years_of_experience === "0-1") {
      userDetails.years_of_experience = 0; 
    } else {
      userDetails.years_of_experience = parseInt(userDetails.years_of_experience, 10);
    }

       const result = await createUserDetails(userDetails);
    res.status(201).json(result);
  } catch (error) {
    console.error("Error adding user details:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { addUserDetails, upload };



