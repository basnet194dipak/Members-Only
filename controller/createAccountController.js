import { CreateUsers } from "../database/user_db.js";
import bcrypt from "bcryptjs"


async function DisplaySignUp(req, res) {
    res.render("sign_up")
}

async function CreateAccountController(req, res) {
    console.log("Reached here")
    // console.log(req.body)
    const {first_name, last_name, user_name, password} = req.body;
    const hashed_password = await bcrypt.hash(password, 10)
    console.log(password, hashed_password)
    try{
        const row = await CreateUsers(first_name, last_name, user_name, hashed_password)
        // console.log(first_name, last_name, user_name, password)
        console.log(row)
        res.redirect("/home")
    }
    catch(error)
    {
        console.error(error)
    }
}

export {DisplaySignUp, CreateAccountController}