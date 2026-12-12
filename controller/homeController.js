import getAllMessages from "../database/getAllMessage.js";
async function HomeController(req, res) {
  // returns all the messages available in the database
  const messages = await getAllMessages();
  res.render("home", {
        isLoggedIn: Boolean(req.user),
        user: req.user,
        membership_status:req.user?.membership_status,
        messages,
    });
}

export default HomeController;
