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

// Return the row with the matching username.
async function getSpecificUser(username) {
    const result = await pool.query(
        'SELECT * FROM usernames WHERE user_name = $1',
        [username]
    );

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


async function UpdateMembershipStatus(username) {
     // sql command to change the membership status for given username 

    try {
        const result = await pool.query(
            `UPDATE usernames
             SET membership_status = NOT membership_status
             WHERE user_name = $1
             RETURNING *`,
            [username]
        );

        return result.rows[0];

    } catch (error) {
        console.error("Error updating membership status:", error);
        throw error;
    }


}
export {CreateUsers, getAllusers, getSpecificUser,getUserById, UpdateMembershipStatus}