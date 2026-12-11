import { getSpecificUser } from "../database/user_db.js";
import bcrypt from "bcryptjs";

async function DisplayLoginController(req, res) {
    res.render("login", {message:false})
}



async function LoginController(req, res) {

    const { user_names, passwords } = req.body;

    try {
        // Find user by username
        const user_data = await getSpecificUser(user_names);

        // Check whether username exists
        if (!user_data) {
            return res.redirect("/login");
        }

        const {
            first_name,
            last_name,
            user_name,
            password,
            membership_status
        } = user_data;

        // Compare entered password with stored hash
        const isPasswordCorrect = await bcrypt.compare(
            passwords,
            password
        );

        if (!isPasswordCorrect) {
            return res.redirect("/login");
        }

        console.log("Login Successful");

        return res.redirect("/home/");

    } catch (error) {
        console.error(error);
        return res.redirect("/login");
    }
}

export { DisplayLoginController, LoginController }