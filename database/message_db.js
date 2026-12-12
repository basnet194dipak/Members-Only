import { pool } from "./pool.js"

async function CreatePost(user_id, title, created_at, post) {
        try {
        const result = await pool.query(
            `INSERT INTO usernames (user_id, title, created_at, post)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [user_id, title, created_at, post]
        );

        return result.rows[0];

    } catch (error) {
        console.error("Error creating Post:", error);
        throw error;
    }
}

export {CreatePost}