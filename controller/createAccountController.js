import { CreateUsers } from "../database/user_db.js";

async function DisplaySignUp(req, res) {
    res.render("sign_up")
}

async function CreateAccountController(req, res) {
    console.log("Reached here")
    // console.log(req.body)
    const {first_name, last_name, user_name, password} = req.body;
    const row = await CreateUsers(first_name, last_name, user_name, password)
    console.log(first_name, last_name, user_name, password)
    res.redirect("/home")


}

export {DisplaySignUp, CreateAccountController}