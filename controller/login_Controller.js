async function DisplayLoginController(req, res) {
    res.render("login", {
        message: req.session.messages?.pop() || false
    });
}

export { DisplayLoginController };