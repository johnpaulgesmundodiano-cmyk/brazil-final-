const express= require('express');
const router= express.Router();

//import model
const {Note}=("../models");

//routes
//add new Note
router.post("/new",async (req, res)=> {
    try {
      //add new Note
      const note= req.body;
      await Note.create(note);
      res.status(200).send ({
        message:"Succesfully created",

      });
          
    } catch (error) {
        res.status(200).send({
            message: "An error occured during adding new note",
            error,
        });
    }
});
//get all categories
router.get("/", async(req,res)=> {
    try{
        const listOfNote=await Note.findAll();
        res.status(200).json(listOfNote);
    }  catch (error) {
        res.status(500).send({
            message: "An error occured while retrieving note data.",
            error,
        });
    }
    });
    router.put("/", async(req, res)=> {
        try {
            const id = req.params.id;
            const { start_time, end_time, status}= req.body;
            const updateNote = await Note.update(
                {
                    start_time: start_time,
                    end_time: end_time,
                    status: status,
                },
                { where: {id:id}}
        );
        res.status(200).send({
            message: "Succesfully update",
            data: updateNote,
        });

        } catch (error) {
            res. status (500).send({
                message:"An error occured when updating note record.",
                error,

            });
        }
    });
module.exports=router;
