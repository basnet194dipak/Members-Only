async function DisplayPostFourm(req, res) {
    let message
    if (req.user)
    {
            if (Boolean(req.user?.membership_status))
        {
            res.render("create_posts",{user: req.user})
        }

        else
        {
            message = "Join the club to create a post"
            res.render("404",{messages:message})
        }
    }

    else{
        
        message = "First Login and then join club to create"
        res.render("404",{messages:message})
    }
    
}

async function CreatePostController(params) {

    // create posts
    
}
export {DisplayPostFourm, CreatePostController}