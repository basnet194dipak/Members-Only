async function DisplayPostFourm(req, res) {
    res.render("create_posts",{user: req.user})
}

async function CreatePostController(params) {

    // create posts
    
}
export {DisplayPostFourm, CreatePostController}