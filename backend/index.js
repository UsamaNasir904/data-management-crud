// ===============================
// Import Packages
// ===============================

const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

require("dotenv").config();


// ===============================
// Create Express App
// ===============================

const app = express();


// ===============================
// Middleware
// ===============================

app.use(cors());

app.use(express.json());


// ===============================
// User Routes
// ===============================

const userRoutes = require("./routes/userRoutes");


app.use("/api/users", userRoutes);



// ===============================
// MongoDB Connection
// ===============================

mongoose.connect(process.env.MONGO_URL)

.then(function(){

    console.log("MongoDB Connected Successfully");

})

.catch(function(error){

    console.log("MongoDB Connection Error:", error);

});



// ===============================
// Test API
// ===============================

app.get("/", function(req,res){

    res.send("Backend Server Running");

});



// ===============================
// Server Port
// ===============================

const PORT = 5000;


app.listen(PORT, function(){

    console.log(`Server Running On Port ${PORT}`);

});