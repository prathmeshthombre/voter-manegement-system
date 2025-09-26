const { Pool } = require('pg');
const bcrypt = require("bcrypt");
const saltRounds = 10;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  password: "prathmesh",
  database: "voterdb",
  port: 5432,
});


const createUser = async (userData, files) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const hashedPassword = await bcrypt.hash(userData.password, saltRounds);

    const userQuery = `
      INSERT INTO Reg_Table 
        (first_name, last_name, date_of_birth, email, mobileno, alt_mobile, address, gender, city, taluka, district, pin_code, state, knownLanguages, termsaccepted, username, password) 
      VALUES 
        ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17) 
      RETURNING id;
    `;
    const userValues = [
      userData.first_name, userData.last_name, userData.date_of_birth, userData.email, userData.mobileno, userData.alt_mobile,
      userData.address, userData.gender, userData.city, userData.taluka, userData.district, userData.pin_code, userData.state,
      userData.knownLanguages, userData.termsaccepted, userData.username, hashedPassword,
    ];
    const userResult = await client.query(userQuery, userValues);
    const regId = userResult.rows[0].id;

    
    const filesQuery = `
      INSERT INTO Files_Table 
        (reg_id, id_photo, kyc_video, kyc_file_1, kyc_file_2) 
      VALUES 
        ($1, $2, $3, $4,$5);
    `;
    const fileValues = [
      regId, files.id_photo?.[0]?.filename || null, files.kyc_video?.[0]?.filename || null,
      files.kyc_file_1?.[0]?.filename || null, files.kyc_file_2?.[0]?.filename || null,
      
    ];
    await client.query(filesQuery, fileValues);

    await client.query('COMMIT');

     

    return { message: 'User registered successfully', regId };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally { 
  
    client.release();
  }
};

module.exports = createUser;


