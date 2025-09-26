const { Pool } = require('pg');


const pool = new Pool({
  user: "postgres",
  host: "localhost",
  password: "prathmesh",
  port: 5432,
  database: "voterdb",
});


const createdatabase = async () => {
  const client = await pool.connect();
  try {
    const dbExistsQuery = "SELECT 1 FROM pg_database WHERE datname='voterdb'";
    const res = await client.query(dbExistsQuery);

    if (res.rows.length === 0) {
      await client.query("CREATE DATABASE voterdb");
      console.log("Database created.");
    } else {
      console.log("Database already exists.");
    } 
  } catch (err) {
    console.error("Error during database creation:", err);
  } finally {
    client.release();
  }
};


const createtables = async () => {
  const client = await pool.connect();
  try {
    const registerTable = `
      CREATE TABLE IF NOT EXISTS Reg_Table (
        id SERIAL PRIMARY KEY,
        first_name VARCHAR(100),
        last_name VARCHAR(100),
        date_of_birth DATE,
        email VARCHAR(100) UNIQUE,
        mobileno VARCHAR(12),
        alt_mobile VARCHAR(12),
        address TEXT,
        gender VARCHAR(6),
        city VARCHAR(100),
        taluka VARCHAR(100),
        district VARCHAR(100),
        pin_code VARCHAR(6),
        state VARCHAR(100),
        knownLanguages TEXT[],  -- Array of languages
        termsaccepted BOOLEAN,
        username VARCHAR(50) UNIQUE,
        password TEXT
      );
    `;

    const filesTable = `
      CREATE TABLE IF NOT EXISTS Files_Table (
        id SERIAL PRIMARY KEY,
        reg_id INT REFERENCES Reg_Table(id) ON DELETE CASCADE,
        id_photo VARCHAR(255),
        kyc_video VARCHAR(255),
        kyc_file_1 VARCHAR(255),
        kyc_file_2 VARCHAR(255),
        uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;


    const userDetailsTable = `
    CREATE TABLE IF NOT EXISTS user_details (
      id SERIAL PRIMARY KEY,
     user_id INT REFERENCES Reg_Table(id) ON DELETE CASCADE,
      employment_status VARCHAR(100),
      job_role VARCHAR(100),
      industry VARCHAR(100),
      years_of_experience VARCHAR(100),
      spouse_name VARCHAR(100),
      no_of_dependent_family_members VARCHAR(100),
      highest_level_of_education VARCHAR(100),
      institute_name VARCHAR(255),
      certification VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

    await client.query(registerTable);
    await client.query(filesTable);
    await client.query(userDetailsTable);
    console.log("Tables created.");
  } catch (err) {
    console.error("Error during table creation:", err);
  } finally {
    client.release();
  }
};


const setupDatabase = async () => {
  await createdatabase();
  await createtables();
};

setupDatabase();




//user_id INT REFERENCES Reg_Table(id) ON DELETE CASCADE,