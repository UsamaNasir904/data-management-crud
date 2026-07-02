// ===============================
// Import Mongoose
// ===============================

const mongoose = require("mongoose");



// ===============================
// Create User Schema
// ===============================

const userSchema = new mongoose.Schema({

    name:{

        type:String,

        required:true

    },


    email:{

        type:String,

        required:true

    },


    phone:{

        type:String,

        required:true

    },


    address:{

        type:String,

        required:true

    },


    city:{

        type:String,

        required:true

    },


    gender:{

        type:String,

        required:true

    }


});



// ===============================
// Create User Model
// ===============================

const User = mongoose.model("User", userSchema);



// ===============================
// Export User Model
// ===============================

module.exports = User;