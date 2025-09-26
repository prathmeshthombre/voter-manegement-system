const multer = require('multer');
const path = require('path');
const fs = require('fs');


const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext); 
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, 
}).fields([
  { name: "id_photo", maxCount: 1 },
  { name: "kyc_video", maxCount: 1 },
  { name: "kyc_file_1", maxCount: 1 },
  { name: "kyc_file_2", maxCount: 1 },
 
]);

module.exports = upload;



