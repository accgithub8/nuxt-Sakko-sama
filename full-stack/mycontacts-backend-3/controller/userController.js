//! this after CRUD Three
//* after writing code in userRoutes.js have to create this one "userController.js" and write this code

const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const session = require("express-session"); //? This is for Logout
const { MongoClient } = require('mongodb');

const Userschem = require("../models/userModel");
const connectDb = require("../config/dbConnection");

// @desc Register a user
// @route POST /api/users/register
// @access public
const registerUser = asyncHandler(async (req, res) => {
    //? Have to write this code after writing code from userModels.js from here to
    const { username, email, phone, password } = req.body;
    if (!username || !email || !phone || !password) {
        // return next(new ErrorResponse(`Please provide all required fields`, 400)); //
        res.status(400);
        throw new Error("All fields are mandatory");
    }
    const usernameAvailable = await Userschem.findOne({ username });
    const emailAvailable = await Userschem.findOne({ email });
    if (usernameAvailable) {
        res.status(400);
        throw new Error("Username already register!!");
    }
    if (emailAvailable) {
        res.status(400);
        throw new Error("Email already register!!");
    }
    //* Create Hash Password
    // const saltRounds = process.env.SALT_ROUNDS || 12
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Hashed Password: ", hashedPassword);
    console.log("#### Top of Userschem.create ");
    const createUser = await Userschem.create({
        username, email, phone, password: hashedPassword,
    });
    console.log(`User created ${createUser}`);
    if (createUser) {
        res.status(201).json({ _id: createUser.id, username: createUser.username, email: createUser.email, phone: createUser.phone });
    } else {
        res.status(400);
        throw new Error('User data is not valid');
    } //? here after this we have to write loginUser
    res.json({ message: "Register the user" });
});

// @desc Login a user
// @route POST /api/users/login
// @access public
const loginUser = asyncHandler(async (req, res) => {
    console.log("### In const loginUser");
    console.log("### req = ", req.body);
    //? start here
    const { username, password } = req.body;
    if (!username || !password) {
        res.status(400);
        throw new Error("All fields are mandatory!");
    }
    const userFindOne = await Userschem.findOne({ username });
    const passwordMatch = await Userschem.findOne({ password });
    //compare password with hashedpassword
    if (userFindOne && (await bcrypt.compare(password, userFindOne.password))) {
        console.log("### req.session.iUserIDd before equal = ", req.session.UserID);
        console.log("### userFindOne.UserID = ", userFindOne.id);
        req.session.UserID = userFindOne.id; //! For Logout
        console.log("### req.session.id after equal = ", req.session.UserID);
        const auth_jwt = jwt.sign(
            // const accessToken = jwt.sign(
            {
                // userFindOne: {
                userJwtSign: {
                    username: userFindOne.username,
                    email: userFindOne.email,
                    phone: userFindOne.phone,
                    password: userFindOne.password,
                    UserID: userFindOne.id,
                    // id: userFindOne.id,
                }
            },
            process.env.ACCESS_TOKEN_SECRET,
            // { expiresIn: "1h" } //? This is one 1millisecond
            { expiresIn: 30 } //? This is one 1millisecond
            // { expiresIn: "1m" }
        );
        // console.log("### accessToken = ", accessToken);
        // const accessTokenString = JSON.stringify(accessToken);
        // const mongoURI = "mongodb+srv://mycontacts-3:mycontacts-3@cluster-mycontacts-back.jjcwnwh.mongodb.net/Cluster-mycontacts-backend-3?retryWrites=true&w=majority";
        // const dbName = 'Cluster-mycontacts-backend-3';
        // const client = await MongoClient.connect(mongoURI);
        // const db = client.db(dbName);// Replace 'mycollection' with your actual collection name
        // // Insert the accessToken into MongoDB
        // try {
        //     console.log("### username loginUser = ", username);
        //     // const collection = db.collection('userschems'); // Replace 'accessTokens' with your desired collection name
        //     // await collection.insertOne({ token: accessToken });
        //     // Update the document in MongoDB with the accessToken
        //     await Userschem.updateOne(
        //         { username: username },
        //         { $set: { token: accessToken } }
        //     );
        //     res.status(200).json({ accessToken });

        // } catch (error) {
        //     res.status(401);
        //     throw new Error("User is not authorized or token is missing");
        // }
        // res.status(200).json({ accessToken, userFindOne });
        // res.status(200).json({ accessToken, userFindOne: { username, password} });
        // res.send({ userFindOne: { ...userFindOne.toObject(), auth_jwt } });
        res.json({ userFindOne: { ...userFindOne.toObject(), auth_jwt } });
    }
    else if (!userFindOne) {
        res.status(401);
        throw new Error("username is not valid");
    } else if (!passwordMatch) {
        res.status(401);
        throw new Error("Password is not valid");
    }
    // else {
    //     res.status(401);
    //     throw new Error("Username is not valid");
    //     // throw new Error("username or password is not valid");
    // } //? end here
    // res.json({ message: "Login the user" });
});
//! after write code for "const loginUser" we have to write the validateTokenHandler.js to get access into "current" in the route

// Token blacklist
const blacklistedTokens = new Set();

// Create a logout route
// app.post('/logout', (req, res) => {
//     // Destroy the session
//     req.session.destroy((error) => {
//       if (error) {
//         console.error('Error while logging out:', error);
//         res.status(500).send('Internal Server Error');
//       } else {
//         // Blacklist the current token
//         const authHeader = req.headers['authorization'];
//         const token = authHeader && authHeader.split(' ')[1];
//         if (token) {
//           blacklistedTokens.add(token);
//         }
//         // Redirect to the home page or send a success message
//         res.send('Logout successful');
//       }
//     });
//   });

const logoutUser = asyncHandler(async (req, res) => {
    // Destroy the session
    // req.session.destroy((error) => {
    //     if (error) {
    //         console.error('Error while logging out:', error);
    //         res.status(500).send('Internal Server Error');
    //     } else {
    //         // Redirect to the home page or send a success message
    //         res.send('Logout successful');
    //     }
    // });
    req.session.destroy((error) => {
        if (error) {
            console.error('Error while logging out:', error);
            res.status(500).send('Internal Server Error');
        } else {
            // Blacklist the current token
            const authHeader = req.headers['authorization'];
            const token = authHeader && authHeader.split(' ')[1];
            if (token) {
                blacklistedTokens.add(token);
            }
            // Redirect to the home page or send a success message
            res.send('Logout successful');
        }
    });

    // res.status(200).json({ message: "User logged out" });
});

// const logoutUser = asyncHandler(async (req, res) => {
//     console.log("### In const logoutUser");
//     // Retrieve the token from the client-side (e.g., from a cookie or local storage)
//     const { token } = req.body;
//     if (!token) {
//         res.status(400);
//         throw new Error("Token is required for logout");
//     }
//     const mongoURI = "mongodb+srv://mycontacts-3:mycontacts-3@cluster-mycontacts-back.jjcwnwh.mongodb.net/Cluster-mycontacts-backend-3?retryWrites=true&w=majority";
//     const dbName = 'Cluster-mycontacts-backend-3';
//     const client = await MongoClient.connect(mongoURI);
//     const db = client.db(dbName);
//     // Update the corresponding document in MongoDB to set the expiration time to the current time
//     const collection = db.collection('userschems');
//     const currentTime = new Date().getTime();
//     console.log("#### currentTime = ", currentTime);
//     console.log("#### toke = ", token);
//     const expiresIn = 1;
//     await collection.updateOne(
//         { token: token },
//         // { $set: { expiresAt: currentTime } }
//         { $set: { expiresAt: expiresIn } }
//     );

//     res.status(200).json({ message: "User logged out" });
// });

// @desc Current user info
// @route POST /api/users/current
// @access private
const currentUser = asyncHandler(async (req, res) => {
    // Check if the session exists
    // if (!req.session.UserID) { //! For Logout
    //     console.log("### in if (!req.session.UserID)");
    //     return res.sendStatus(401);
    // }
    res.json({ user: req.userJwtSign }); //! after using validateTokenHandler in "router.get("/current", validateToken, currentUser);" have to go to "dataModels.js" add this "user_id:"
    // res.json({ user: req.userJwtSign }); //! after using validateTokenHandler in "router.get("/current", validateToken, currentUser);" have to go to "dataModels.js" add this "user_id:"
    // res.json(req.userJwtSign); //! after using validateTokenHandler in "router.get("/current", validateToken, currentUser);" have to go to "dataModels.js" add this "user_id:"
    // res.json({ message: "Current user information" });
});

module.exports = { registerUser, loginUser, logoutUser, currentUser, blacklistedTokens };
//! After create this code have to exports this "registerUser, loginUser, currentUser" into userRoutes.js
//! after this finish have to create file userModel.js in models folder