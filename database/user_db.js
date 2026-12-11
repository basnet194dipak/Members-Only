import { query } from "express-validator"
import { pool } from "./pool.js"

// create users 

async function CreateUsers(first_name, last_name, user_name, password) {

    try {
        const result = await pool.query(
            `INSERT INTO usernames (first_name, last_name, user_name, password)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [first_name, last_name, user_name, password]
        );

        return result.rows[0];

    } catch (error) {
        console.error("Error creating user:", error);
        throw error;
    }
    
}

// return all existing users 
async function getAllusers(params) {
    
}

// return specific users 
    // returns the row with specific username
async function getSpecificUser(username) {
    console.log("I reached here");
    console.log("Searching for:", username);

    const result = await pool.query(
        'SELECT * FROM usernames WHERE user_name = $1',
        [username]
    );

    console.log("Database result:", result.rows[0]);

    return result.rows[0];
}


// Return a specific user using their ID
async function getUserById(id) {
    const result = await pool.query(
        "SELECT * FROM usernames WHERE id = $1",
        [id]
    );

    return result.rows[0];
}
  
export {CreateUsers, getAllusers, getSpecificUser,getUserById}