import GetAllPosts from "../database/getAllMessage.js";
async function HomeController(req, res) {
  // returns all the messages available in the database
  const messages = await GetAllPosts();
  console.log(messages)
  res.render("home", {
        isLoggedIn: Boolean(req.user),
        user: req.user,
        membership_status:req.user?.membership_status,
        is_admin:(req.user?.user_name == process.env.ADMIN_USERNAME),
        messages,
    });
}

export default HomeController;
