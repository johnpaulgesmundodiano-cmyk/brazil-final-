const express= require('express');
const Attachment = require('../models/Attachment');
const router= express.Router();

//import model
const {Note}=("../models");

//routes
//add new Attachment
router.post("/new",async (req, res)=> {
    try {
      //add new Attachment
      const Attachment= req.body;
      await Attachment.create(attachment);
      res.status(200).send ({
        message:"Succesfully created",

      });
          
    } catch (error) {
        res.status(200).send({
            message: "An error occured during adding new attachment",
            error,
        });
    }
});
//get all categories
router.get("/", async(req,res)=> {
    try{
        const listOfAttachment=await Attachment.findAll();
        res.status(200).json(listOfAttachment);
    }  catch (error) {
        res.status(500).send({
            message: "An error occured while retrieving attachment data.",
            error,
        });
    }
    });
    router.delete("/:id", async (req, res)=>{
  try {
    const id = req.params.id;
    const delAttachment = await Attachment.destroy({

    });
    res.status(200).send({
      message:"Deleted Succesfully",
      Reminder:delAttachment,

    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while deleting attachment data.",
      error,
    });
  }
});
module.exports=router;
