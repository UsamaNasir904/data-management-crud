// ===============================
// Import Packages
// ===============================

const mongoose = require("mongoose");
require("dotenv").config();

// ===============================
// Import User Model
// ===============================

const User = require("./models/User");

// ===============================
// MongoDB Connect
// ===============================

mongoose.connect(process.env.MONGO_URL)
.then(function(){

    console.log("MongoDB Connected");

    insertUsers();

})
.catch(function(error){

    console.log(error);

});

// ===============================
// Dummy Users
// ===============================

const users = [

    {
        name:"Muhammad Ali",
        email:"muhammad.ali01@gmail.com",
        phone:"03001234501",
        address:"Satellite Town",
        city:"Rawalpindi",
        gender:"Male"
    },
    {
    name: "Muhammad Ali",
    email: "muhammad.ali01@gmail.com",
    phone: "03001234501",
    address: "Satellite Town",
    city: "Rawalpindi",
    gender: "Male",
    name: "Zain Ali",
    email: "zain.ali08@gmail.com",
    phone: "03071234508",
    address: "University Road",
    city: "Peshawar",
    gender: "Male"
},
{
    name: "Hamza Tariq",
    email: "hamza.tariq09@gmail.com",
    phone: "03081234509",
    address: "Hayatabad",
    city: "Peshawar",
    gender: "Male"
},
{
    name: "Sara Ahmed",
    email: "sara.ahmed10@gmail.com",
    phone: "03091234510",
    address: "Clifton",
    city: "Karachi",
    gender: "Female"
}

];

// ===============================
// Insert Function
// ===============================

async function insertUsers(){

    try{

        await User.deleteMany();

        await User.insertMany(users);

        console.log("Users Inserted Successfully");

        process.exit();

    }

    catch(error){

        console.log(error);

        process.exit();

    }

}