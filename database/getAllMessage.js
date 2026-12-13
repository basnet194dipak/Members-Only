import {pool} from "./pool.js"
async function GetAllPosts() {
    try {
        const result = await pool.query(
            `SELECT
                posts.id AS post_id,
                posts.title,
                posts.text AS message,
                posts.created_at,
                usernames.id AS user_id,
                usernames.first_name,
                usernames.last_name,
                usernames.user_name
             FROM posts
             INNER JOIN usernames
                ON posts.user_id = usernames.id
             ORDER BY posts.created_at DESC`
        );

        return result.rows;

    } catch (error) {
        console.error("Error retrieving Posts:", error);
        throw error;
    }
}

export default GetAllPosts;
