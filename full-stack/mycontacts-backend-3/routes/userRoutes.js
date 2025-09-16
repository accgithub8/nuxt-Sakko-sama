//! this after CRUD Two
//* after server.js and create this code.

const express = require("express"); //? import this one first
const jwt = require("jsonwebtoken");
const router = express.Router(); //? Second one

const { registerUser, loginUser, logoutUser, currentUser } = require("../controller/userController");
const validateToken = require('../middleware/validateTokenHandler');
const Userschem = require("../models/userModel");

// TODO: write this one first 
// router.post("/register", (req, res) => { //? Third one
//     res.json({ message: "Register the user" });
// });
// router.post("/login", (req, res) => { //? Third
//     res.json({ message: "Login the user" });
// });
// router.get("/current", (req, res) => { //? Third
//     res.json({ message: "Current user information" });
// });

// TODO: move the inner part into userController.js
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser); //! For Logout
// router.post('/logout', (req, res) => {
//     // const token = req.headers['authorization'];
//     console.log("### in router.post('/logout'");
//     let token;
//     let authHeader = req.headers.Authorization || req.headers.authorization
//     if (authHeader && authHeader.startsWith("Bearer")) {
//         console.log("### Inside if (authHeader && authHeader.startsWith('Bearer'))");
//         token = authHeader.split(" ")[1];
//         if (!token) {
//             return res.status(400).json({ message: 'Token not provided' });
//         }

//         // Add the token to the blacklist (revokedTokens collection in MongoDB)
//         const db = req.app.locals.db;
//         db.collection('revokedTokens').insertOne({ token }, (err) => {
//             if (err) {
//                 console.error('Failed to revoke token:', err);
//                 return res.status(500).json({ message: 'Failed to revoke token' });
//             }

//             res.json({ message: 'Logged out successfully' });
//         });
//     }
// });
// const expiredTokens = {}; // Store expired tokens with their expiration time

// router.post('/logout', (req, res) => {
//     // const token = req.headers.authorization.split(' ')[1]; // Extract the token from the request
//     // const expirationTime = Date.now() + 3600000; // Set expiration time to one hour from now
//     // expiredTokens[token] = expirationTime; // Store the token and its expiration time
//     // res.json({ message: 'Logged out successfully' });
//     let token;
//     let authHeader = req.headers.Authorization || req.headers.authorization
//     if (authHeader && authHeader.startsWith("Bearer")) {
//         token = authHeader.split(" ")[1];
//         const expirationTime = Date.now() + 3600000; // Set expiration time to one hour from now

//         expiredTokens[token] = expirationTime; // Store the token and its expiration time

//         res.json({ message: 'Logged out successfully' });
//     }
// });
// Apply the authentication middleware to the /logout route
// Logout route
// router.post('/logout', validateToken, async (req, res) => {
//     const user = req.userJwtSign;

//     if (!user) {
//         return res.status(401).json({ message: 'User not authenticated' });
//     }
//     console.log("### user.id = ", user.id);
//     console.log("### username /logout = ", user.username);
//     console.log("### user = ", user);
//     try {
//         // Perform any necessary logout actions
//         await Userschem.findByIdAndUpdate(user.id, { token: null });
//         console.log("### token = ", token);
//         // Clear the token from the request header to enforce logout
//         res.set('Authorization', '');

//         res.json({ message: 'Logout successful' });
//     } catch (error) {
//         console.error('Logout error:', error);
//         res.status(500).json({ message: 'An error occurred during logout' });
//     }
// });



// router.get("/current", currentUser);
router.get("/current", validateToken, currentUser); //! Used "validateToken" here after that goto "const currentUser" in userController.js

module.exports = router;