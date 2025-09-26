const jwt = require("jsonwebtoken");
const JWT_SECRET = "your_jwt_secret_key";  

const authenticateJWT = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
 
  console.log('Token received:', token);
  if (!token) {
    return res.status(403).json({ error: "No token provided" });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: "Invalid or expired token" });
    }

    req.userId = user.userId;  
    next();
  });
};

module.exports = authenticateJWT;
