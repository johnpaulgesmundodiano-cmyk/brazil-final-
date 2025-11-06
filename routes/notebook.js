const express= require('express');
const router= express.Router();

//import model
const {Notebook}=("../models");

//routes
//add new Notebook
router.post("/new",async (req, res)=> {
    try {
      //add new Notebook
      const Notebook= req.body;
      await Tag.create(notebook);
      res.status(200).send ({
        message:"Succesfully created",

      });
          
    } catch (error) {
        res.status(200).send({
            message: "An error occured during adding new notebook",
            error,
        });
    }
});
//get all categories
router.get("/", async(req,res)=> {
    try{
        const listOfNotebook=await Notebook.findAll();
        res.status(200).json(listOfTag);
    }  catch (error) {
        res.status(500).send({
            message: "An error occured while retrieving notebook data.",
            error,
        });
    }
    });
    router.put("/", async(req, res)=> {
        try {
            const id = req.params.id;
            const { start_time, end_time, status}= req.body;
            const updateNotebook = await Notebook.update(
                {
                    start_time: start_time,
                    end_time: end_time,
                    status: status,
                },
                { where: {id:id}}
        );
        res.status(200).send({
            message: "Succesfully update",
            data: updateNotebook,
        });

        } catch (error) {
            res. status (500).send({
                message:"An error occured when updating notebook record.",
                error,

            });
        }
    });
module.exports=router;
