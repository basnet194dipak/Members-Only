import getAllMessages from "../database/getAllMessage.js";
async function HomeController(req, res) {
  // returns all the messages available in the database
  const messages = await getAllMessages();
  res.render("home", { messages });
}

export default HomeController;
