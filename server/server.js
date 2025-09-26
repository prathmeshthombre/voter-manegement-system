const express = require("express");
const cors = require("cors");  
const bodyParser = require("body-parser");
const loginRoutes = require("./routes/login"); 
const registerRoutes = require("./routes/register");
const userDetailsRoutes = require("./routes/userDetails"); 
const editprofileRoutes = require("./routes/editProfileRoute");


const app = express();



const corsOptions = {
  origin: 'http://localhost:3000',  
  methods: ['GET', 'POST', 'PUT'],  
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


app.use(loginRoutes);
app.use(registerRoutes);
app.use(userDetailsRoutes);
app.use(editprofileRoutes);



const port = 5000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
