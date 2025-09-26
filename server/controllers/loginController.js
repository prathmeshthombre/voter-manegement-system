const { Pool } = require('pg');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  password: "prathmesh",
  database: "voterdb",
  port: 5432,
});

const JWT_SECRET = "your_jwt_secret_key";

const loginUser = async (req, res) => {
  const { username, password } = req.body;  

  try {
    const userQuery = 'SELECT * FROM reg_Table WHERE username = $1';
    const userResult = await pool.query(userQuery, [username]);

    console.log('User Query Result:', userResult.rows);

    if (userResult.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = userResult.rows[0];

    const match = await bcrypt.compare(password, user.password);
    if (match) {


      // Generate token
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "5hr" });
      console.log(" Token Generated sucessfully :", token);

     
      return res.status(200).json({
        message: "Login Successful",
        userId: user.id,
        username: user.username,
        token: token 
      });


    } else {
      return res.status(400).json({ error: "Invalid username and password" });
    }

  } catch (error) {
    console.error('Error during login:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = loginUser;












/*const { Pool } = require('pg');
const bcrypt = require('bcrypt'); 
const jwt = require("jsonwebtoken") 

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  password: "prathmesh",
  database: "voterdb",
  port: 5432,
});

const JWT_SECRET = "your_jwt_secret_key";
const loginUser = async (req, res) => {
  const { username, password } = req.body;

  try {
   
    const userQuery = 'SELECT * FROM reg_Table WHERE username = $1';
    const userResult = await pool.query(userQuery, [username]);

    
    console.log('User Query Result:', userResult.rows);

    if (userResult.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const user = userResult.rows[0];

    
    const match = await bcrypt.compare(password, user.password);
    if (match) {
      console.error('Password mismatch for user:', username);  
      return res.status(200).json({ message: "Login Sucessfully" , userId:user.id, username:user.username  });
    }
    else{
      return res.status(400).json({ error: "invalid username and password" });

    }
   
  } 
  
  catch (error) {
    console.error('Error during login:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

//generated token
const token = jwt.sign({userId } , JWT_SECRET, {expiresIn:"5000hr"});
console.log("Genrated Token:", token);

module.exports = loginUser;*/