const express = require("express");
const router = express.Router();

//import model
const { Reminder } = "../models";

//routes
//add new Reminder
router.post("/new", async (req, res) => {
  try {
    //add new Reminder
    const Reminder = req.body;
    await Tag.create(noteTag);
    res.status(200).send({
      message: "Succesfully created",
    });
  } catch (error) {
    res.status(200).send({
      message: "An error occured during adding new reminder",
      error,
    });
  }
});
//get all categories
router.get("/", async (req, res) => {
  try {
    const listOfnoteTag = await Reminder.findAll();
    res.status(200).json(listOfTag);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving reminder data.",
      error,
    });
  }
});
router.delete("/:id", async (req, res)=>{
  try {
    const id = req.params.id;
    const delReminder = await Reminder.destroy({

    });
    res.status(200).send({
      message:"Deleted Succesfully",
      Reminder:delRemimnder,

    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while deleting reminder data.",
      error,
    });
  }
});
module.exports = router;
