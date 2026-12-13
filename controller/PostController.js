import { CreatePost, DeletePost } from "../database/message_db.js";
async function DisplayPostFourm(req, res) {
  let message;
  if (req.user) {
    if (Boolean(req.user?.membership_status)) {
      res.render("create_posts", { user: req.user });
    } else {
      message = "Join the club to create a post";
      res.render("404", { messages: message });
    }
  } else {
    message = "First Login and then join club to create";
    res.render("404", { messages: message });
  }
}

async function CreatePostController(req, res) {
  // create posts
  const { title, text } = req.body;
  if (req.user) {
    const user_id = req.user?.id;
    try {
      await CreatePost(user_id, title, text);
    } catch (error) {
      console.error(error);
    }
  } else {
    console.log("User not logged in");
  }
}

async function DeletePostController(req, res) {
  if (req.user?.user_name == process.env.ADMIN_USERNAME) {
    try {
      const { post_id } = req.params;
      if (post_id) {
        await DeletePost(post_id);
        res.redirect("/home/");
      } else {
        next(new Error("Post ID is required"));
      }
    } catch (error) {
      console.error(error);
    }
  } else {
    res.render("404", { messages: "Only admin can delete the post" });
  }
}
export { DisplayPostFourm, CreatePostController, DeletePostController };
