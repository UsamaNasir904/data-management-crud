// ===============================
// Import Express Router
// ===============================

const express = require("express");

const router = express.Router();


// ===============================
// Import User Model
// ===============================

const User = require("../models/User");



// ===============================
// Create User API (POST)
// ===============================

router.post("/", async function(req,res){

    try{


        const user = new User({

            name:req.body.name,

            email:req.body.email,

            phone:req.body.phone,

            address:req.body.address,

            city:req.body.city,

            gender:req.body.gender

        });



        const savedUser = await user.save();



        res.status(201).json(savedUser);



    }

    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});






// ===============================
// Get All Users API (GET)
// ===============================


router.get("/", async function(req,res){


    try{


        const users = await User.find();



        res.status(200).json(users);



    }


    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});







// ===============================
// Update User API (PUT)
// ===============================


router.put("/:id", async function(req,res){


    try{


        const updatedUser = await User.findByIdAndUpdate(


            req.params.id,


            {


                name:req.body.name,

                email:req.body.email,

                phone:req.body.phone,

                address:req.body.address,

                city:req.body.city,

                gender:req.body.gender


            },


            {


                new:true


            }


        );



        res.status(200).json(updatedUser);



    }


    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});







// ===============================
// Delete User API (DELETE)
// ===============================


router.delete("/:id", async function(req,res){


    console.log("DELETE API HIT");

    console.log("DELETE ID:", req.params.id);



    try{


        const deletedUser = await User.findByIdAndDelete(

            req.params.id

        );



        if(!deletedUser){


            return res.status(404).json({

                message:"User Not Found"

            });


        }



        res.status(200).json({


            message:"User Deleted Successfully",


            data:deletedUser


        });



    }


    catch(error){


        res.status(500).json({

            message:error.message

        });


    }


});






// ===============================
// Export Router
// ===============================

module.exports = router;