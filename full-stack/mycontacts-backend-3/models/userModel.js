//! this after CRUD Four
//* after writing code in the userController.js and have write code below

const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
    {
        username: {
            type: String,
            require: [true, "Please add the user name"],
            unique: [true, "Username address already taken"],
        },
        email: {
            type: String,
            require: [true, "Please add the user email address"],
            unique: [true, "Email address already taken"],
        },
        phone: {
            type: String,
            required: [true, "Please add the user password"],
        },
        password: {
            type: String,
            required: [true, "Please add the user password"],
        },
        token: {
            type: String,
        }
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Userschem", userSchema);
//! after write this code have to exports "Userschem" into userController.js