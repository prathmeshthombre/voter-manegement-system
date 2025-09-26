const { Pool } = require('pg');
const upload = require('../config/multerConfig');

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  password: "prathmesh",
  port: 5432,
  database: "voterdb",
});

const getProfile = async (req, res) => {
  const userId = req.userId;
  const client = await pool.connect();

  try {
    const result = await client.query(`
      SELECT 
        r.first_name, r.last_name, r.date_of_birth, r.email, r.mobileno, r.alt_mobile, r.address, r.gender, 
        r.city, r.taluka, r.district, r.pin_code, r.state, f.id_photo,
        u.employment_status, u.job_role, u.industry, u.years_of_experience, u.spouse_name, 
        u.no_of_dependent_family_members, u.highest_level_of_education, u.institute_name, u.certification
      FROM Reg_Table r
      LEFT JOIN Files_Table f ON r.id = f.reg_id
      LEFT JOIN UserDetails u ON r.id = u.user_id
      WHERE r.id = $1`, [userId]);

    if (result.rows.length > 0) {
      res.status(200).json(result.rows[0]);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  } finally {
    client.release();
  }
};

const updateProfile = async (req, res) => {
  const userData = req.body;
  const files = req.files;
  const userId = req.userId;
  const client = await pool.connect();

  try {

    await client.query('BEGIN');

    const updateUserQuery = `
      UPDATE Reg_Table SET
        first_name = $1,
        last_name = $2,
        date_of_birth = $3,
        email = $4,
        mobileno = $5,
        alt_mobile = $6,
        address = $7,
        gender = $8,
        city = $9,
        taluka = $10,
        district = $11,
        pin_code = $12,
        state = $13
      WHERE id = $14
      RETURNING id;
    `;

    const userValues = [
      userData.first_name, userData.last_name, userData.date_of_birth, userData.email, userData.mobileno,
      userData.alt_mobile, userData.address, userData.gender, userData.city, userData.taluka, userData.district,
      userData.pin_code, userData.state, userId
    ];

    await client.query(updateUserQuery, userValues);

    if (files?.id_photo?.[0]) {
      const updateFilesQuery = `
        UPDATE Files_Table SET
          id_photo = $2
        WHERE reg_id = $1;
      `;

      const fileValues = [
        userId,
        files?.id_photo?.[0]?.filename || null,
      ];

      await client.query(updateFilesQuery, fileValues);
    }

    const updateUserDetailsQuery = `
      UPDATE UserDetails SET
        employment_status = $1,
        job_role = $2,
        industry = $3,
        years_of_experience = $4,
        spouse_name = $5,
        no_of_dependent_family_members = $6,
        highest_level_of_education = $7,
        institute_name = $8
      WHERE user_id = $9;
    `;

    const userDetailsValues = [
      userData.employment_status, userData.job_role, userData.industry, userData.years_of_experience,
      userData.spouse_name, userData.no_of_dependent_family_members, userData.highest_level_of_education,
      userData.institute_name, userId
    ];

    await client.query(updateUserDetailsQuery, userDetailsValues);

    if (files?.id_photo?.[0]) {
      const updateFilesQuery = `
        UPDATE UserDetails SET
          certification = $2
        WHERE user_id = $1;
      `;

      const fileValues = [
        userId,
        files?.certification?.[0]?.filename || null,
      ];

      await client.query(updateFilesQuery, fileValues);
    }

    await client.query('COMMIT');
    res.status(200).json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Error during profile update:', error);
    await client.query('ROLLBACK');
    res.status(500).json({ error: 'Internal Server Error' });
  } finally {
    client.release();
  }
};

module.exports = { updateProfile, getProfile };






/*const { Pool } = require('pg');
const upload = require('../config/multerConfig');

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  password: "prathmesh",
  port: 5432,
  database: "voterdb",
});

const updateProfile = async (req, res) => {
  const userData = req.body;
  const files = req.files;
  const userId = req.userId;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const updateUserQuery = `
      UPDATE Reg_Table  SET
        first_name = $1,
        last_name = $2,
        date_of_birth = $3,
        email = $4,
        mobileno = $5,
        alt_mobile = $6,
        address = $7,
        gender = $8,
        city = $9,
        taluka = $10,
        district = $11,
        pin_code = $12,
        state = $13
       WHERE id = $14 
       RETURNING id;
    `;

    const userValues = [
      userData.first_name, userData.last_name, userData.date_of_birth, userData.email, userData.mobileno, userData.alt_mobile,
      userData.address, userData.gender, userData.city, userData.taluka, userData.district, userData.pin_code, userData.state,
       userId
    ];


   
    await client.query(updateUserQuery, userValues);
   

    if (files?.id_photo?.[0]) {
      const updateFilesQuery = `
        UPDATE Files_Table SET
        id_photo = $2,
        WHERE reg_id = $1;
      `;

      const fileValues = [
        userId,
        files?.id_photo?.[0]?.filename || null,
        
      ];

      await client.query(updateFilesQuery, fileValues);
    }
   

    await client.query('COMMIT');
    res.status(200).json({ message: 'Profile updated successfully' });

  } catch (error) {
    console.error('Error during profile update:', error);
    await client.query('ROLLBACK');
    res.status(500).json({ error: 'Internal Server Error' });
  } finally {
    client.release();
  }
};

const getProfile = async (req, res) => {
  const userId = req.userId;
  const client = await pool.connect();

  try {
    const result = await client.query('SELECT * FROM Reg_Table WHERE id = $1', [userId]);
    if (result.rows.length > 0) {
      res.status(200).json(result.rows[0]);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  } finally {
    client.release();
  }
};

module.exports = { updateProfile, getProfile };*/