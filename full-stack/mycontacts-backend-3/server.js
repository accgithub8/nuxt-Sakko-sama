const express = require("express");
const dotenv = require("dotenv").config();
const session = require("express-session"); //! For Logout

const connectDb = require("./config/dbConnection");
const errorHandler = require("./middleware/errorHandler");

connectDb();
const cors = require('cors');
const app = express()
app.use(express.json());
app.use(cors());
// Configure session middleware //! START This for checking Logout. To use this you have to "npm install express-session" and declare it from above
app.use(session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: true,
})); //! END

app.use("/api/datas", require("./routes/dataRoutes"));
//! this after CRUD One
app.use("/api/users", require("./routes/userRoutes")); //? have to create this one first and go routes folder and create userRoutes.js file
app.use(errorHandler);

const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
}) //! REAL

// Connect to MongoDB
// mongoose
//     .connect(process.env.dbCONNECTION_STRING, {
//         useNewUrlParser: true,
//         useUnifiedTopology: true
//     })
//     .then(() => console.log('Connected to MongoDB'))
//     .catch(error => console.error('MongoDB connection error:', error));

// // User model
// const User = mongoose.model(
//     'Use',
//     new mongoose.Schema({
//         email: { type: String, unique: true },
//         password: String
//     })
// );


// const express = require('express');
// const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');
// const cors = require('cors');
// const dotenv = require("dotenv").config();
// const jwt = require('jsonwebtoken');
// const secretKey = 'your_secret_key';

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Connect to MongoDB
// mongoose.connect(process.env.dbCONNECTION_STRING, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// });
// const db = mongoose.connection;
// db.on('error', console.error.bind(console, 'MongoDB connection error:'));
// db.once('open', () => {
//     console.log('Connected to MongoDB');
// });

// // Define a user schema and model
// const userSchema = new mongoose.Schema({
//     email: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
// });
// const User = mongoose.model('User', userSchema);

// app.use(cors());
// app.use(express.json());

// // Register a new user
// app.post('/api/register', async (req, res) => {
//     try {
//         const { email, password } = req.body;
//         const hashedPassword = await bcrypt.hash(password, 10);

//         const user = new User({
//             email,
//             password: hashedPassword,
//         });

//         await user.save();
//         res.status(201).json({ message: 'User registered successfully' });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: 'An error occurred while registering user' });
//     }
// });

// // Login a user
// app.post('/api/login', async (req, res) => {
//     try {
//         const { email, password } = req.body;

//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(401).json({ error: 'Invalid credentials' });
//         }

//         const passwordMatch = await bcrypt.compare(password, user.password);
//         if (!passwordMatch) {
//             return res.status(401).json({ error: 'Invalid credentials' });
//         }

//         // Create a JWT token with the user's ID and email as payload
//         const payload = {
//             userId: user._id,
//             userEmail: user.email,
//         };

//         // Sign the token with the secret key and set expiration time (e.g., 1 hour)
//         const token = jwt.sign(payload, secretKey, { expiresIn: '1h' });

//         res.status(200).json({ token });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: 'An error occurred while logging in' });
//     }
// });

// // Middleware for token validation
// const verifyToken = (req, res, next) => {
//     const authToken = req.header('Authorization');

//     if (!authToken) {
//         return res.status(401).json({ error: 'Access denied. No token provided.' });
//     }

//     const token = authToken.split(' ')[1];

//     jwt.verify(token, secretKey, (err, decoded) => {
//         if (err) {
//             return res.status(401).json({ error: 'Invalid token.' });
//         }

//         req.userId = decoded.userId;
//         next();
//     });
// };

// // Apply the middleware to the protected route
// app.get('/api/user', verifyToken, async (req, res) => {
//     try {
//         const userId = req.userId;
//         const user = await User.findById(userId);

//         if (!user) {
//             return res.status(404).json({ error: 'User not found' });
//         }

//         res.status(200).json({ user });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: 'An error occurred while fetching user data' });
//     }
// });

// // Logout route (not required for JWT-based authentication)
// app.post('/api/logout', async (req, res) => {
//     res.status(200).json({ message: 'Logout successful' });
// });

// app.listen(PORT, () => {
//     console.log(`Server listening on port ${PORT}`);
// });


// const express = require('express');
// const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const bodyParser = require('body-parser');
// const dotenv = require("dotenv").config();
// const cors = require('cors');

// const app = express();
// app.use(express.json());
// app.use(cors());
// const port = 3000;

// // Connect to MongoDB using Mongoose
// mongoose.connect(process.env.dbCONNECTION_STRING, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// });
// const db = mongoose.connection;
// db.once('open', () => {
//     console.log('Connected to MongoDB');
// });

// // Define the user schema and model
// const userSchema = new mongoose.Schema({
//     email: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
// });
// const User = mongoose.model('User', userSchema);

// // Middleware
// app.use(bodyParser.urlencoded({ extended: false }));
// app.use(bodyParser.json());

// // Register endpoint
// app.post('/api/register', async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         // Check if user already exists
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ error: 'User already exists' });
//         }

//         // Hash the password
//         const hashedPassword = await bcrypt.hash(password, 10);

//         // Create a new user
//         const newUser = new User({ email, password: hashedPassword });
//         await newUser.save();

//         res.status(200).json({ message: 'User registered successfully' });
//     } catch (error) {
//         res.status(500).json({ error: 'Internal Server Error' });
//     }
// });

// // Login endpoint
// app.post('/api/login', async (req, res) => {
//     // const { email, password } = req.body;
//     const { email, password } = req.body.user;

//     try {
//         // Find the user by email
//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(401).json({ error: 'Invalid credentials' });
//         }

//         // Check if the password is correct
//         const isPasswordValid = await bcrypt.compare(password, user.password);
//         if (!isPasswordValid) {
//             return res.status(401).json({ error: 'Invalid credentials' });
//         }

//         // Generate a JWT token
//         // const token = jwt.sign({ userId: user._id }, 'secret_key');

//         // return res.send({ token: token });
//         // res.status(200).json({ token: token });
//         const auth_jwt = jwt.sign({ userId: user._id }, 'secret-key');
//         //         // Return the user object with the token
//         res.json({ user: { ...user.toObject(), auth_jwt } });
//     } catch (error) {
//         res.status(500).json({ error: 'Internal Server Error' });
//     }
// });

// // User details endpoint
// app.get('/api/user', async (req, res) => {
//     const authToken = req.headers['auth-token'];

//     try {
//         if (!authToken) {
//             return res.status(401).json({ message: 'Invalid token' });
//         }
//         const token = authToken.split(' ')[1];
//         // try {
//         //     const token = req.headers.authorization.split(' ')[1];
//         const decoded = jwt.verify(token, 'secret-key'); // Replace with your own secret key
//         const user = await User.findById(decoded.userId);
//         // const user = await User.findById(decoded.userId).select('-password');
//         if (!user) {
//             res.sendStatus(404);
//             return;
//         }
//         res.json({ user: user });
//     } catch (error) {
//         res.status(500).json({ error: 'Internal server error' });
//     }
// });
// // app.get('/api/user', (req, res) => {
// //     //     const authToken = req.headers['auth-token'];

// //     //     try {
// //     //         if (!authToken) {
// //     //             return res.status(401).json({ message: 'Invalid token' });
// //     //         }
// //     //         const token = authToken.split(' ')[1];
// //     const token = req.headers.authorization.split(' ')[1];
// //     // const authToken = req.headers['auth-token'];

// //     try {
// //         // if (!authToken) {
// //         //     return res.status(401).json({ message: 'Invalid token' });
// //         // }
// //         // const token = authToken.split(' ')[1];
// //         // Verify the JWT token
// //         const decodedToken = jwt.verify(token, 'secret_key');

// //         // Find the user by the decoded user ID
// //         User.findById(decodedToken.userId)
// //             .then((user) => {
// //                 if (!user) {
// //                     return res.status(404).json({ error: 'User not found' });
// //                 }

// //                 // Return the user details
// //                 return res.send({ user });
// //             })
// //             .catch((error) => {
// //                 res.status(500).json({ error: 'Internal Server Error' });
// //             });
// //     } catch (error) {
// //         res.status(401).json({ error: 'Invalid token' });
// //     }
// // });

// // Logout endpoint
// app.post('/api/logout', (req, res) => {
//     // No action needed for logout as there are no session/cookie management
//     res.status(200).json({ message: 'Logged out successfully' });
// });

// // Start the server
// app.listen(port, () => {
//     console.log(`Server is running on port http://localhost:${port}`);
// });


// //! This one is good because it use COOKIE to logout
// const express = require('express');
// const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const bodyParser = require('body-parser');
// const cookieParser = require('cookie-parser');
// const dotenv = require("dotenv").config();

// const app = express();
// const port = 3000;

// // Connect to MongoDB using Mongoose
// mongoose.connect(process.env.dbCONNECTION_STRING, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// });
// const db = mongoose.connection;
// db.once('open', () => {
//     console.log('Connected to MongoDB');
// });

// // Define the user schema and model
// const userSchema = new mongoose.Schema({
//     email: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
// });
// const User = mongoose.model('User', userSchema);

// // Middleware
// app.use(bodyParser.urlencoded({ extended: false }));
// app.use(bodyParser.json());
// app.use(cookieParser());

// // Register endpoint
// app.post('/api/register', async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         // Check if user already exists
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ error: 'User already exists' });
//         }

//         // Hash the password
//         const hashedPassword = await bcrypt.hash(password, 10);

//         // Create a new user
//         const newUser = new User({ email, password: hashedPassword });
//         await newUser.save();

//         res.status(200).json({ message: 'User registered successfully' });
//     } catch (error) {
//         res.status(500).json({ error: 'Internal Server Error' });
//     }
// });

// // Login endpoint
// app.post('/api/login', async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         // Find the user by email
//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(401).json({ error: 'Invalid credentials' });
//         }

//         // Check if the password is correct
//         const isPasswordValid = await bcrypt.compare(password, user.password);
//         if (!isPasswordValid) {
//             return res.status(401).json({ error: 'Invalid credentials' });
//         }

//         // Generate a JWT token
//         const token = jwt.sign({ userId: user._id }, 'secret_key');

//         // Set the JWT token as a cookie
//         res.cookie('token', token, { httpOnly: true });

//         res.status(200).json({ message: 'Logged in successfully' , user});
//     } catch (error) {
//         res.status(500).json({ error: 'Internal Server Error' });
//     }
// });

// // User details endpoint
// app.get('/api/user', (req, res) => {
//     // Extract the JWT token from the cookie
//     const token = req.cookies.token;

//     if (!token) {
//         return res.status(401).json({ error: 'Unauthorized' });
//     }

//     try {
//         // Verify the JWT token
//         const decodedToken = jwt.verify(token, 'secret_key');

//         // Find the user by the decoded user ID
//         User.findById(decodedToken.userId)
//             .then((user) => {
//                 if (!user) {
//                     return res.status(404).json({ error: 'User not found' });
//                 }

//                 // Return the user details
//                 res.status(200).json({ user });
//             })
//             .catch((error) => {
//                 res.status(500).json({ error: 'Internal Server Error' });
//             });
//     } catch (error) {
//         res.status(401).json({ error: 'Invalid token' });
//     }
// });

// // Logout endpoint
// app.post('/api/logout', (req, res) => {
//     // Clear the JWT token cookie
//     res.clearCookie('token');
//     res.status(200).json({ message: 'Logged out successfully' });
// });

// // Start the server
// app.listen(port, () => {
//     console.log(`Server is running on port http://localhost:${port}`);
// });
// //! This one is good because it use COOKIE to logout


// const express = require('express');
// const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const dotenv = require("dotenv").config();

// // Create an Express app
// const app = express();

// // Connect to MongoDB
// mongoose.connect(process.env.dbCONNECTION_STRING, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
// }).then(() => console.log('Connected to MongoDB'))
//     .catch(error => console.error('MongoDB connection error:', error));


// // Create a User model
// const User = mongoose.model('User_1', {
//     email: String,
//     password: String,
// });

// // Middleware for JSON parsing
// app.use(express.json());

// // Register a new user
// app.post('/register', async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         // Check if the email already exists
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ message: 'Email already registered' });
//         }

//         // Hash the password
//         const hashedPassword = await bcrypt.hash(password, 10);

//         // Create a new user
//         const user = new User({ email, password: hashedPassword });
//         await user.save();

//         res.json({ message: 'User registered successfully', user });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'An error occurred' });
//     }
// });

// // Login a user
// app.post('/login', async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         // Find the user by email
//         const user = await User.findOne({ email });
//         if (!user) {
//             return res.status(400).json({ message: 'Invalid email or password' });
//         }

//         // Compare the password
//         const isPasswordValid = await bcrypt.compare(password, user.password);
//         if (!isPasswordValid) {
//             return res.status(400).json({ message: 'Invalid email or password' });
//         }

//         // Create a JWT token
//         // const token = jwt.sign({ userId: user._id }, 'secret-key');
//         const auth_jwt = jwt.sign({ userId: user._id }, 'secret-key');
//         // Return the user object with the token
//         res.json({ user: { ...user.toObject(), auth_jwt } });

//         // res.json({ user });
//         // res.json({ user, token });
//         // res.json({ token });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'An error occurred' });
//     }
// });

// // Get user profile
// // app.get('/user', async (req, res) => {
// //     const authHeader = req.headers.authorization;

// //     try {
// //         if (!authHeader || !authHeader.startsWith('Bearer ')) {
// //             return res.status(401).json({ message: 'Invalid token' });
// //         }
// //         const token = authHeader.split(' ')[1];
// //         // Verify the JWT token
// //         const decoded = jwt.verify(token, 'secret-key');

// //         // Find the user by ID
// //         const user = await User.findById(decoded.userId, { password: 0 });
// //         if (!user) {
// //             return res.status(404).json({ message: 'User not found' });
// //         }

// //         res.json({ user, token });
// //     } catch (error) {
// //         console.error(error);
// //         res.status(500).json({ message: 'An error occurred' });
// //     }
// // });
// app.get('/user', async (req, res) => {
//     const authToken = req.headers['auth-token'];

//     try {
//         if (!authToken) {
//             return res.status(401).json({ message: 'Invalid token' });
//         }
//         const token = authToken.split(' ')[1];

//         // Verify the JWT token
//         const decoded = jwt.verify(token, 'secret-key');

//         // Find the user by ID
//         const user = await User.findById(decoded.userId, { password: 0 });
//         if (!user) {
//             return res.status(404).json({ message: 'User not found' });
//         }

//         res.json({ user, token: authToken });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'An error occurred' });
//     }
// });





// // Logout a user (optional, as it depends on your requirements)
// app.post('/logout', (req, res) => {
//     // Perform any logout actions you need (e.g., clearing session data)
//     res.json({ message: 'Logged out successfully' });
// });

// // Start the server
// app.listen(3000, () => {
//     console.log('Server listening on port http://localhost:3000');
// });



// const express = require('express');
// const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const dotenv = require("dotenv").config();

// const app = express();
// app.use(express.json());

// // Connect to MongoDB
// mongoose.connect(process.env.dbCONNECTION_STRING, { useNewUrlParser: true, useUnifiedTopology: true })
//     .then(() => console.log('Connected to MongoDB'))
//     .catch(error => console.error('MongoDB connection error:', error));

// // User model
// const User = mongoose.model('Userr', new mongoose.Schema({
//     email: { type: String, unique: true },
//     password: String
// }));

// // Register user
// app.post('/api/auth/register', async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         // Check if the email already exists
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(400).json({ message: 'email already exists' });
//         }

//         // Hash the password
//         const salt = await bcrypt.genSalt(10);
//         const hashedPassword = await bcrypt.hash(password, salt);

//         // Create a new user
//         const newUser = new User({ email, password: hashedPassword });
//         await newUser.save();

//         res.json({ message: 'User registered successfully' });
//     } catch (error) {
//         console.error('Error registering user:', error);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });
// // app.post('/api/auth/register', async (req, res) => {
// //     try {
// //         const { email, password } = req.body;
// //         const hashedPassword = await bcrypt.hash(password, 10);
// //         const user = new User({ email, password: hashedPassword });
// //         await user.save();
// //         res.sendStatus(201);
// //     } catch (error) {
// //         res.status(500).json({ error: 'Internal server error' });
// //     }
// // });

// // Login user
// app.post('/api/auth/login', async (req, res) => {
//     try {
//         console.log("### In /api/auth/login");
//         const { email, password } = req.body;
//         const user = await User.findOne({ email });
//         if (!user) {
//             res.status(401).json({ error: 'Invalid credentials' });
//             return;
//         }
//         const validPassword = await bcrypt.compare(password, user.password);
//         if (!validPassword) {
//             res.status(401).json({ error: 'Invalid credentials' });
//             return;
//         }
//         const token = jwt.sign({ userId: user._id }, 'secret-key'); // Replace with your own secret key
//         res.json(token);
//         // res.json({ token });
//     } catch (error) {
//         res.status(500).json({ error: 'Internal server error' });
//     }
// });

// // Get user
// app.get('/api/auth/user', async (req, res) => {
//     try {
//         const token = req.headers.authorization.split(' ')[1];
//         const decoded = jwt.verify(token, 'secret-key'); // Replace with your own secret key
//         const user = await User.findById(decoded.userId).select('-password');
//         if (!user) {
//             res.sendStatus(404);
//             return;
//         }
//         res.json(user);
//     } catch (error) {
//         res.status(500).json({ error: 'Internal server error' });
//     }
// });

// // Logout user (optional)

// app.post('/api/auth/logout', async (req, res) => {
//     try {
//         // Perform any logout actions if necessary
//         res.sendStatus(200);
//     } catch (error) {
//         res.status(500).json({ error: 'Internal server error' });
//     }
// });

// // Start the server
// app.listen(3000, () => {
//     console.log('Server started on http://localhost:3000');
// });


// const express = require('express');
// const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const cors = require('cors');
// const dotenv = require("dotenv").config();

// const app = express();
// app.use(express.json());
// app.use(cors());

// // Connect to MongoDB
// mongoose
//     .connect(process.env.dbCONNECTION_STRING, {
//         useNewUrlParser: true,
//         useUnifiedTopology: true,
//     })
//     .then(() => {
//         console.log('Connected to MongoDB');
//     })
//     .catch((error) => {
//         console.error('Error connecting to MongoDB:', error);
//     });

// // Create a User schema and model
// const userSchema = new mongoose.Schema({
//     username: { type: String, required: true, unique: true },
//     password: { type: String, required: true },
// });

// const User = mongoose.model('User', userSchema);

// // Register a new user
// app.post('/api/register', async (req, res) => {
//     const { username, password } = req.body;

//     try {
//         // Check if the username already exists
//         const existingUser = await User.findOne({ username });
//         if (existingUser) {
//             return res.status(400).json({ message: 'Username already exists' });
//         }

//         // Hash the password
//         const salt = await bcrypt.genSalt(10);
//         const hashedPassword = await bcrypt.hash(password, salt);

//         // Create a new user
//         const newUser = new User({ username, password: hashedPassword });
//         await newUser.save();

//         res.json({ message: 'User registered successfully' });
//     } catch (error) {
//         console.error('Error registering user:', error);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });

// // Login a user
// // Login a user
// app.post('/api/login', async (req, res) => {
//     const { username, password } = req.body;

//     try {
//         // Find the user by username
//         const user = await User.findOne({ username });
//         if (!user) {
//             return res.status(401).json({ message: 'Invalid username or password' });
//         }

//         // Check if the password is correct
//         const isPasswordValid = await bcrypt.compare(password, user.password);
//         if (!isPasswordValid) {
//             return res.status(401).json({ message: 'Invalid username or password' });
//         }

//         // Generate a JWT token
//         const token = jwt.sign({ userId: user._id }, 'secret-key');

//         if (token === undefined) {
//             token = null;
//         }

//         //   res.json({ token });
//         return res.json({
//             data: {
//                 user,
//                 token: token,
//             }
//         });
//     } catch (error) {
//         console.error('Error logging in:', error);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });


// // Get the current user
// app.get('/api/user', async (req, res) => {
//     const { authorization } = req.headers;

//     try {
//         // Verify the JWT token
//         const token = authorization.split(' ')[1];
//         const decoded = jwt.verify(token, 'secret-key');

//         // Find the user by ID
//         const user = await User.findById(decoded.userId).select('-password');
//         if (!user) {
//             return res.status(404).json({ message: 'User not found' });
//         }

//         // res.json({ user });
//         return res.json({
//             data: {
//                 user
//             }
//         });
//     } catch (error) {
//         console.error('Error getting user:', error);
//         res.status(500).json({ message: 'Internal server error' });
//     }
// });

// // Logout a user
// app.post('/api/logout', (req, res) => {
//     res.json({ message: 'User logged out successfully' });
// });

// // Start the server
// const port = 3000;
// app.listen(port, () => {
//     console.log(`Server started on port http://localhost:${port}`);
// });




// const url = 'mongodb+srv://mycontacts-3:mycontacts-3@cluster-mycontacts-back.jjcwnwh.mongodb.net/Cluster-mycontacts-backend-3?retryWrites=true&w=majority';
// const dbName = 'Cluster-mycontacts-backend-3';

// Import dependencies
// const express = require('express');
// const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');
// const jsonwebtoken = require('jsonwebtoken');
// const cors = require('cors');
// const session = require('express-session');

// // Create an Express app
// const app = express();

// // Configure CORS
// app.use(cors());

// // Configure JSON parsing middleware
// app.use(express.json());

// // Configure session middleware
// app.use(session({
//     secret: 'your-secret-key',
//     resave: false,
//     saveUninitialized: true,
// }));

// // Configure MongoDB
// const mongoDB = 'mongodb://localhost:27017/node-auth';
// mongoose.connect(mongoDB, { useNewUrlParser: true });

// // Define the User model
// const UserSchema = new mongoose.Schema({
//     email: { type: String, required: true },
//     password: { type: String, required: true },
// });
// const User = mongoose.model('User', UserSchema);

// // Token blacklist
// const blacklistedTokens = new Set();

// // Middleware to authenticate the token
// function authenticateToken(req, res, next) {
//     const authHeader = req.headers['authorization'];
//     const token = authHeader && authHeader.split(' ')[1];
//     if (token == null || blacklistedTokens.has(token)) {
//         return res.sendStatus(401);
//     }
//     jsonwebtoken.verify(token, process.env.SECRET_ACCESS_TOKEN, (err, user) => {
//         if (err) {
//             return res.sendStatus(403);
//         }
//         req.user = user;
//         next();
//     });
// }

// // Create a register route
// app.post('/register', async (req, res) => {
//     // ... register route logic ...
// });

// // Create a login route
// app.post('/login', async (req, res) => {
//     // ... login route logic ...
// });

// // Create a logout route
// app.post('/logout', (req, res) => {
//     // Destroy the session
//     req.session.destroy((error) => {
//         if (error) {
//             console.error('Error while logging out:', error);
//             res.status(500).send('Internal Server Error');
//         } else {
//             // Blacklist the current token
//             const authHeader = req.headers['authorization'];
//             const token = authHeader && authHeader.split(' ')[1];
//             if (token) {
//                 blacklistedTokens.add(token);
//             }
//             // Redirect to the home page or send a success message
//             res.send('Logout successful');
//         }
//     });
// });

// // Protected route
// app.get('/protected', authenticateToken, (req, res) => {
//     // Check if the session exists
//     if (!req.session.userId) {
//         return res.sendStatus(401);
//     }
//     res.json({ message: 'Protected route accessed successfully', user: req.user });
// });

// // Start the server
// app.listen(3000, () => console.log('Server started on port 3000'));


// Import dependencies
// const express = require('express');
// const mongoose = require('mongoose');
// const bcrypt = require('bcrypt');
// const jsonwebtoken = require('jsonwebtoken');
// const cors = require('cors');
// const session = require('express-session');
// const dotenv = require("dotenv").config();

// // Create an Express app
// const app = express();

// // Configure CORS
// app.use(cors());

// // Configure JSON parsing middleware
// app.use(express.json());

// // Configure session middleware
// app.use(session({
//     secret: 'your-secret-key',
//     resave: false,
//     saveUninitialized: true,
// }));

// // Configure MongoDB
// try {
//     const mongoDB = process.env.dbCONNECTION_STRING;
//     mongoose.connect(mongoDB, { useNewUrlParser: true });
//     console.log("Connected to DB");
// } catch (error) {
//     console.log("Can't Connected to DB");
// }

// // Define the User model
// const UserSchema = new mongoose.Schema({
//     email: { type: String, required: true },
//     password: { type: String, required: true },
// });
// const User = mongoose.model('User', UserSchema);

// // Middleware to authenticate the token
// function authenticateToken(req, res, next) {
//     const authHeader = req.headers['authorization'];
//     const token = authHeader && authHeader.split(' ')[1];
//     if (token == null) {
//         return res.sendStatus(401);
//     }
//     jsonwebtoken.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, user) => {
//         if (err) {
//             return res.sendStatus(403);
//         }
//         req.user = user;
//         next();
//     });
// }

// // Create a register route
// app.post('/register', async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         // Check if a user with the same email already exists
//         const existingUser = await User.findOne({ email });
//         if (existingUser) {
//             return res.status(409).send('User with this email already exists');
//         }

//         // Hash the password
//         const hashedPassword = bcrypt.hashSync(password, 10);

//         // Create a new user
//         const newUser = new User({ email, password: hashedPassword });
//         await newUser.save();

//         res.status(201).send('User registered successfully');
//     } catch (error) {
//         console.error('Error while registering user:', error);
//         res.status(500).send('Internal Server Error');
//     }
// });

// // Create a login route
// app.post('/login', async (req, res) => {
//     const { email, password } = req.body;

//     try {
//         // Find the user by email
//         const user = await User.findOne({ email });

//         // If the user exists and the password matches, create a session and return a JWT
//         // if (user && (await bcrypt.compare(password, user.password))) {
//         //     console.log("### req.session.id before equal = ", req.session.userId);
//         //     console.log("### userFindOne.id = ", user.id);
//         //     req.session.userId = user.id;
//         //     console.log("### req.session.id after equal = ", req.session.userId);
//         //     const accessToken = jwt.sign(
//         //         {
//         //             // userFindOne: {
//         //             userJwtSign: {
//         //                 username: userFindOne.username,
//         //                 email: userFindOne.email,
//         //                 phone: userFindOne.phone,
//         //                 password: userFindOne.password,
//         //                 id: userFindOne.id,
//         //             }
//         //         },
//         //         process.env.ACCESS_TOKEN_SECRET,
//         //         // { expiresIn: 1 } //? This is one 1millisecond
//         //         { expiresIn: "14m" }
//         //     );
//         //     res.status(200).json({ accessToken });
//         // }
//         if (user && bcrypt.compareSync(password, user.password)) {
//             console.log("### req.session.userId = ", req.session.userId);
//             console.log("### user._id = ", user._id);
//             req.session.userId = user._id;
//             console.log("### after req.session.userId = user._id = ", req.session.userId);
//             const token = jsonwebtoken.sign({ userId: user._id, email: user.email, password: user.password },
//                 process.env.ACCESS_TOKEN_SECRET,
//                 // { expiresIn: "14m" }
//             );
//             res.json({ token });
//         } 
//         else {
//             res.status(401).send('Invalid credentials');
//         }
//     } catch (error) {
//         console.error('Error while logging in:', error);
//         res.status(500).send('Internal Server Error');
//     }
// });

// // Create a logout route
// app.post('/logout', (req, res) => {
//     // Destroy the session
//     req.session.destroy((error) => {
//         if (error) {
//             console.error('Error while logging out:', error);
//             res.status(500).send('Internal Server Error');
//         } else {
//             // Redirect to the home page or send a success message
//             res.send('Logout successful');
//         }
//     });
// });

// // Create a logout route
// // app.post('/logout', (req, res) => {
// //     // Check if the session is already destroyed
// //     const isSessionDestroyed = !req.session;
// //     console.log("### isSessionDestroyed = ", isSessionDestroyed);

// //     // Destroy the session
// //     req.session.destroy((error) => {
// //         if (error) {
// //             console.error('Error while logging out:', error);
// //             res.status(500).send('Internal Server Error');
// //         } else {
// //             // Redirect to the home page
// //             res.json({ message: "Logout successfully" });
// //             // res.redirect('/');
// //         }
// //     });
// //     // res.json({ isSessionDestroyed });
// // });

// // Protected route
// app.get('/protected', authenticateToken, (req, res) => {
//     // Check if the session exists
//     if (!req.session.userId) {
//         return res.sendStatus(401);
//     }
//     res.json({ message: 'Protected route accessed successfully', user: req.user });
// });


// // Start the server
// app.listen(3000, () => console.log('Server started on port 3000'));



//! START from here is bad code
// Import dependencies
// const express = require('express');
// const mongoose = require('mongoose');
// // const bcrypt = require('bcryptjs');
// const bcrypt = require("bcrypt");
// const jsonwebtoken = require('jsonwebtoken');
// const cors = require('cors');

// // Create an Express app
// const app = express();

// // Configure CORS
// // app.use(cors());

// // Configure MongoDB
// // const mongoDB = 'mongodb+srv://mycontacts-3:mycontacts-3@cluster-mycontacts-back.jjcwnwh.mongodb.net/Cluster-mycontacts-backend-3?retryWrites=true&w=majority';
// // try {
// //     mongoose.connect(mongoDB, { useNewUrlParser: true });
// //     console.log("mongodb connected");
// // } catch (error) {
// //     console.log("Can't connect to mongodb = ", error);
// // }

// // // Define the User model
// // const UserSchema = new mongoose.Schema({
// //     email: { type: String, required: true },
// //     password: { type: String, required: true },
// // });
// // const User = mongoose.model('Usersc', UserSchema);

// app.post('/register', async (req, res) => {
//     const { email, password } = req.body;
//     if (!email || !password) {
//         // return next(new ErrorResponse(`Please provide all required fields`, 400)); //
//         res.status(400);
//         throw new Error("All fields are mandatory");
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);
//     console.log("Hashed Password: ", hashedPassword);
//     console.log("#### Top of Userschem.create ");
//     const createUser = await User.create({
//         username, email, phone, password: hashedPassword,
//     });
//     console.log(`User created ${createUser}`);
//     if (createUser) {
//         res.status(201).json({ _id: createUser.id, email: createUser.username, password: createUser.password });
//     } else {
//         res.status(400);
//         throw new Error('User data is not valid');
//     }

//     res.send('hello from simple server :)')
// });

// // Create a login route
// app.post('/login', (req, res) => {
//     const { username, password } = req.body;

//     // Example validation logic
//     if (username === 'admin' && password === 'password') {
//         const token = jwt.sign({ username }, 'secret_key', { expiresIn: '1h' });
//         return res.json({ token });
//     }

//     res.status(401).json({ message: 'Invalid username or password' });
// });
// // app.post('/login', (req, res) => {
// //     // const { email, password } = req.body;

// //     // // Find the user by email
// //     // const user = User.findOne({ email });

// //     // // If the user exists and the password matches, create a JWT and return it
// //     // if (user && bcrypt.compareSync(password, user.password)) {
// //     //     const token = jsonwebtoken.sign({ userId: user._id }, process.env.ACCESS_TOKEN_SECRET);
// //     //     res.json({ token });
// //     // } else {
// //     //     res.status(401).send('Invalid credentials');
// //     // }
// // });

// // Create a logout route
// app.post('/logout', (req, res) => {
//     // Delete the JWT from the session
//     req.session.destroy();

//     // Redirect to the home page
//     res.redirect('/');
// });

// // Start the server
// app.listen(3000, () => console.log('Server started on port 3000'));


// const express = require('express');
// const app = express();
// const jwt = require('jsonwebtoken');
// const mongoose = require('mongoose');
// const { MongoClient } = require('mongodb');

// const url = 'mongodb+srv://mycontacts-3:mycontacts-3@cluster-mycontacts-back.jjcwnwh.mongodb.net/Cluster-mycontacts-backend-3?retryWrites=true&w=majority';
// const dbName = 'Cluster-mycontacts-backend-3';

// app.use(express.json());

// // MongoClient.connect(url, (err, client) => {
// //   if (err) {
// //     console.error('Failed to connect to the database:', err);
// //     return;
// //   }

// //   console.log('Connected to the database');
// //   const db = client.db(dbName);
// //   app.locals.db = db;
// // });

// const mongoDB = 'mongodb+srv://mycontacts-3:mycontacts-3@cluster-mycontacts-back.jjcwnwh.mongodb.net/Cluster-mycontacts-backend-3?retryWrites=true&w=majority';
// try {
//     mongoose.connect(mongoDB, { useNewUrlParser: true });
//     console.log("mongodb connected");
// } catch (error) {
//     console.log("Can't connect to mongodb = ", error);
// }

// // Define the User model
// const UserSchema = new mongoose.Schema({
//     email: { type: String, required: true },
//     password: { type: String, required: true },
// });
// const User = mongoose.model('Usersc', UserSchema);

// function authenticateToken(req, res, next) {
//     const token = req.headers['authorization'];

//     if (!token) {
//         return res.status(401).json({ message: 'No token provided' });
//     }

//     jwt.verify(token, 'secret_key', (err, user) => {
//         if (err) {
//             return res.status(403).json({ message: 'Invalid token' });
//         }

//         req.user = user;
//         next();
//     });
// }

// // Create a login route
// app.post('/login', (req, res) => {
//     // const { email, password } = req.body;
//     // // Find the user by email
//     // const user = User.findOne({ email });

//     // // If the user exists and the password matches, create a JWT and return it
//     // if (user && bcrypt.compareSync(password, user.password)) {
//     //     const token = jsonwebtoken.sign({ userId: user._id }, process.env.SECRET_ACCESS_TOKEN);
//     //     res.json({ token });
//     // } else {
//     //     res.status(401).send('Invalid credentials');
//     // }

//     const { username, password } = req.body;

//     // const user = User.findOne({ email });

//     //     // Example validation logic
//     if (username === 'admin' && password === 'password') {
//         const token = jwt.sign({ username }, 'secret_key', { expiresIn: '1h' });
//         return res.json({ token });
//     }

//     res.status(401).json({ message: 'Invalid username or password' });
// });

// // app.post('/login', (req, res) => {
// //     const { username, password } = req.body;

// //     // Example validation logic
// //     if (username === 'admin' && password === 'password') {
// //         const token = jwt.sign({ username }, 'secret_key', { expiresIn: '1h' });
// //         return res.json({ token });
// //     }

// //     res.status(401).json({ message: 'Invalid username or password' });
// // });

// app.post('/logout', (req, res) => {
//     const token = req.headers['authorization'];

//     if (!token) {
//         return res.status(400).json({ message: 'Token not provided' });
//     }

//     // Add the token to the blacklist (revokedTokens collection in MongoDB)
//     const db = req.app.locals.db;
//     db.collection('revokedTokens').insertOne({ token }, (err) => {
//         if (err) {
//             console.error('Failed to revoke token:', err);
//             return res.status(500).json({ message: 'Failed to revoke token' });
//         }

//         res.json({ message: 'Logged out successfully' });
//     });
// });

// app.get('/protected', authenticateToken, (req, res) => {
//     res.json({ message: 'Protected route accessed successfully', user: req.user });
// });

// app.listen(3000, () => {
//     console.log('Server started on port 3000');
// });
