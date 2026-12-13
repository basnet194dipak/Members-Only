import { pool } from "./pool.js"

async function CreatePost(user_id, title, text) {
        try {
        const result = await pool.query(
            `INSERT INTO posts (user_id, title, text)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [user_id, title, text]
        );

        return result.rows[0];

    } catch (error) {
        console.error("Error creating Post:", error);
        throw error;
    }
}

export {CreatePost}