const { Pool } = require('pg');
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  password: "prathmesh",
  database: "voterdb",
  port: 5432,
});

const checkUserIdExists = async (user_id) => {
  const client = await pool.connect();
  try {
    const query = 'SELECT id FROM Reg_Table WHERE id = $1';
    const result = await client.query(query, [user_id]);

    return result.rows.length > 0;
  } catch (error) {
    console.error('Error checking user_id:', error);
    throw error;
  } finally {
    client.release();
  }
};

const createUserDetails = async (userDetails) => {
  const client = await pool.connect();
  try {
    const userDetailsQuery = `
      INSERT INTO user_details 
        (user_id, employment_status, job_role, industry, years_of_experience, spouse_name, 
         no_of_dependent_family_members, highest_level_of_education, institute_name, certification) 
      VALUES 
        ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *;
    `;
    
    const userDetailsValues = [
      userDetails.user_id, 
      userDetails.employment_status, 
      userDetails.job_role, 
      userDetails.industry, 
      userDetails.years_of_experience, 
      userDetails.spouse_name, 
      userDetails.no_of_dependent_family_members, 
      userDetails.highest_level_of_education, 
      userDetails.institute_name, 
      userDetails.certification
    ];

    const result = await client.query(userDetailsQuery, userDetailsValues);
    return { message: "User details saved successfully", userDetailsId: result.rows[0].id };
  } catch (error) {
    console.error("Error inserting user details:", error);
    throw error;
  } finally {
    client.release();
  }
  
};

module.exports = { createUserDetails, checkUserIdExists };






