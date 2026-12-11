import { CreateUsers } from "../database/user_db.js";
import bcrypt from "bcryptjs"


async function DisplaySignUp(req, res) {
    res.render("sign_up")
}

async function CreateAccountController(req, res, next) {
    const {first_name, last_name, user_name, password} = req.body;
    if (!first_name || !last_name || !user_name || !password) {
        return res.status(400).send("All fields are required.");
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await CreateUsers(first_name, last_name, user_name, hashedPassword);

        req.login(user, (error) => {
            if (error) {
                return next(error);
            }

            res.redirect("/home");
        });
    } catch (error) {
        return next(error);
    }
}

export {DisplaySignUp, CreateAccountController}