const mongoose = require("mongoose");

const dataSchema = mongoose.Schema(
    {  
        user_id: { //! after change this "res.json(req.userJwtSign);" in const currentUser. Go to dataRoutes.js in routes
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Userschem' // this is the reference of Users collection in mongoDB database
            // ref: 'Users' // this is the reference of Users collection in mongoDB database
        },
        name: {
            type: String,
            unique: true,
            required: [true, "Have to put name, Can't be empty"],
        },
        email: {
            type: String,
            unique: true,
            lowercase: true,
            required: [true, "Have to put email, Can't be empty"]
        },
        phone: {
            type: Number, //! can't user like this "phone": 01
            required: [true, "Have to put phone number, Can't be empty"],
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Dataschem", dataSchema);
// module.exports = mongoose.model("Datas", dataSchema);