const express = require("express");
const router = express.Router();

//import model
const { Tag } = require("../models");

//routes
//add new Tag
router.post("/new", async (req, res) => {
  try {
    //add new Tag
    const tag = req.body;
    await Tag.create(tag);
    res.status(200).send({
      message: "Succesfully created",
    });
  } catch (error) {
    res.status(200).send({
      message: "An error occured during adding new tag",
      error,
    });
  }
});
//get all categories
router.get("/", async (req, res) => {
  try {
    const listOfTag = await Tag.findAll();
    res.status(200).json(listOfTag);
  } catch (error) {
    res.status(500).send({
      message: "An error occured while retrieving tag data.",
      error,
    });
  }
});
router.put("/", async(req, res)=> {
        try {
            const id = req.params.id;
            const { start_time, end_time, status}= req.body;
            const updateTag = await Tag.update(
                {
                    start_time: start_time,
                    end_time: end_time,
                    status: status,
                },
                { where: {id:id}}
        );
        res.status(200).send({
            message: "Succesfully update",
            data: updateTag,
        });

        } catch (error) {
            res. status (500).send({
                message:"An error occured when updating tag record.",
                error,

            });
        }
    });
module.exports = router;
