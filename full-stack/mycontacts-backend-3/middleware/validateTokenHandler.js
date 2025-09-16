const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const { blacklistedTokens } = require('../controller/userController');
// const blacklistedTokens = require('../controller/userController');

const validateToken = asyncHandler(async (req, res, next) => {
    console.log("### In const validateToken");
    console.log("### blacklistedTokens = ", blacklistedTokens)

    const authHeader = req.headers['auth-token'];
    // const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    // if (token == null || blacklistedTokens.has(token)) {
    if (token == null) {
        // return res.sendStatus(401);
        res.status(401);
        throw new Error("Bearer Token is mandatory!!");
    } else if (blacklistedTokens.has(token)) {
        res.status(401);
        throw new Error("New Bearer Token is mandatory!! because Your Token is blacklistedTokens");
    }

    // if (token == null) {
    //     // return res.sendStatus(401);
    //     res.status(401);
    //     throw new Error("Bearer Token is mandatory!!");
    // }

    // if (!req.session.UserID) { //! START For Logout
    //     console.log("### IN validateToken and In if (!req.session.UserID)");
    //     // return res.sendStatus(401);
    //     res.status(401);
    //     throw new Error("You have been logout");
    // } //! END

    jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
        if (err) {
            res.status(401);
            throw new Error("User is not authorized in jwt.verify");
        }
        req.userJwtSign = decoded.userJwtSign;
        next();
    });

    console.log("### Outside const validateToken");
});

module.exports = validateToken;



// //! this after CRUD Four
// //* after write "const loginUser" have to write this code below

// const asyncHandler = require("express-async-handler");
// const jwt = require("jsonwebtoken");

// const validateToken = asyncHandler(async (req, res, next) => {
//     // if (!req.session.UserID) { //! START For Logout
//     //     console.log("### IN validateToken and In if (!req.session.UserID)");
//     //     return res.sendStatus(401);
//     // } //! END
//     console.log("### In const validateToken");
//     let token;
//     let authHeader = req.headers.Authorization || req.headers.authorization
//     if (authHeader && authHeader.startsWith("Bearer")) {
//         token = authHeader.split(" ")[1];
//         console.log("### In authHeader && authHeader.startsWith('Bearer')");
//         // if (!req.session.UserID) { //! START For Logout
//         //     console.log("### IN validateToken and In if (!req.session.UserID)");
//         //     res.status(401);
//         // } //! END
//         jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
//             if (err) {
//                 res.status(401);
//                 throw new Error("User is not authorized in jwt.verify");
//             }
//             // console.log(decoded);
//             // req.token = token;
//             req.userJwtSign = decoded.userJwtSign;
//             next();
//         });
//         if (!token) {
//             res.status(401);
//             throw new Error("User is not authorized or token is missing");
//         }
//     } else {
//         res.sendStatus(401);
//         throw new Error("Bearer token is mandatory!!");
//     }
//     console.log("### Outside const validateToken");
// });

// module.exports = validateToken;
// //! exports "validateToken" into userRoutes.js