import { CreatePost } from "../database/message_db.js"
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

async function CreatePostController(req, res) {
    // create posts
    const {title, text} = req.body
    if (req.user)
    {
        const user_id = req.user?.id
        try
        {
            await CreatePost(user_id, title, text)
        }
        catch (error)
        {
            console.error(error)
        }
    }
    else{
        console.log("User not logged in")
    }


    
}
export {DisplayPostFourm, CreatePostController}