const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        const mongoConnect = await mongoose.connect(process.env.dbCONNECTION_STRING);
        // return mongoConnect;
        console.log(`MongoDB connected: ${mongoConnect.connection.name}, ${mongoConnect.connection.host}`);
    } catch (error) {
        console.log("### In connectDb catch (error) = ", error);
        process.exit(1);
    }
};

module.exports = connectDb;