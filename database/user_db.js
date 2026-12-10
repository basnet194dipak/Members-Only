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


  
export {CreateUsers}