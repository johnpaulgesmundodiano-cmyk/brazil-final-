const express= require('express');
const router= express.Router();

//import model
const {NoteTag}=("../models");

//routes
//add new NoteTag
router.post("/new",async (req, res)=> {
    try {
      //add new NoteTag
      const NoteTag= req.body;
      await Tag.create(noteTag);
      res.status(200).send ({
        message:"Succesfully created",

      });
          
    } catch (error) {
        res.status(200).send({
            message: "An error occured during adding new noteTag",
            error,
        });
    }
});
//get all categories
router.get("/", async(req,res)=> {
    try{
        const listOfNoteTag=await NoteTag.findAll();
        res.status(200).json(listOfTag);
    }  catch (error) {
        res.status(500).send({
            message: "An error occured while retrieving noteTag data.",
            error,
        });
    }
    });
    router.delete("/:id", async (req, res)=>{
  try {
    const id = req.params.id;
    const delNoteTag = await NoteTag.destroy({

    });
    res.status(200).send({
      message:"Deleted Succesfully",
      Reminder:delNoteTag,

    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured while deleting noteTag data.",
      error,
    });
  }
});
module.exports=router;
