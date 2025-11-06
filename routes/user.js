const express= require('express');
const router= express.Router();

//import model
const {User}=require("../models");

//routes
//add new User
router.post("/new",async (req, res)=> {
    try {
      //add new User
      const user=req.body;
      await User.create(user);
      res.status(200).send ({
        message:"Succesfully created",

      });
          
    } catch (error) {
        res.status(200).send({
            message: "An error occured during adding new user",
            error,
        });
    }
});
//get all categories
router.get("/", async(req,res)=> {
    try{
        const listOfUser=await User.findAll();
        res.status(200).json(listOfUser);
    }  catch (error) {
        res.status(500).send({
            message: "An error occured while retrieving user data.",
            error,
        });
    }
    });
    router.put("/", async(req, res)=> {
        try {
            const id = req.params.id;
            const { start_time, end_time, status}= req.body;
            const updateUser = await User.update(
                {
                    start_time: start_time,
                    end_time: end_time,
                    status: status,
                },
                { where: {id:id}}
        );
        res.status(200).send({
            message: "Succesfully update",
            data: updateUser,
        });

        } catch (error) {
            res. status (500).send({
                message:"An error occured when updating user record.",
                error,

            });
        }
    });
module.exports=router;