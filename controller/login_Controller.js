async function DisplayLoginController(req, res) {
    res.render("login")
}


async function LoginController(req, res) {
    
    const {user_name, password} = req.body;

    console.log(user_name, password)
}

export { DisplayLoginController, LoginController }