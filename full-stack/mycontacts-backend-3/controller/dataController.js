const asyncHandler = require("express-async-handler");
const Dataschem = require("../models/dataModels");

//! using asyncHandler inorder to errorHandler.js and don't need to use tryCatch anymoer
// TODO: getContacts
const getContacts = asyncHandler(async (req, res) => {
    console.log("### In getContacts");
    const FindData = await Dataschem.find({ user_id: req.userJwtSign.UserID }); //! change this code after go to "router.use(validateToken)" in dataRoutes.js in routes
    // const FindData = await Dataschem.find({ user_id: req.userJwtSign.id }); //! change this code after go to "router.use(validateToken)" in dataRoutes.js in routes
    // const FindData = await Dataschem.find(); 
    res.status(200).json(FindData);
    // res.status(200).json({ message: "Get all contacts" });
});

// TODO: createData
const createData = asyncHandler(async (req, res) => {
    console.log("### Inside createData");
    console.log("The request body is: ", req.body);
    // const { name, email, phone } = req.body; //! type: Number,  can't user like this "phone": 01
    const { blog: { name, email, phone } } = req.body;
    // const { name, email, phone } = req.body.blog;

    if (!name || !email || !phone) {
        console.log("### Inside (!name || !email || !phone)");
        res.status(400);
        throw new Error("All fields are mandatory");
    } else if (typeof phone !== 'number') {
        console.log("### Inside typeof phone !== 'number'");
        res.status(400);
        throw new Error("Phone number must be an integer");
    } else {
        // Check if the name already exists
        const existingData = await Dataschem.findOne({ name: name });
        const existingEmail = await Dataschem.findOne({ email: email });
        console.log("### existingData = ", existingData);
        console.log("### existingEmail = ", existingEmail);
        // const existingData = await Dataschem.findOne({ name: name });
        // const existingEmail = await Dataschem.findOne({ email: email });
        console.log("### IN else");
        if (existingData) {
            console.error("Name already exists");
            // console.error(err); // Log the error to the server console
            // res.status(500).send('Internal Server Error');
            // res.status(400).send("Name already exists");
            res.status(400);
            throw new Error("Name already exists");
            // return;
        }
        if (existingEmail) {
            res.status(400);
            console.error("Email already exists")
            throw new Error("Email already exists");
            // return;
        }
        // 64b1783dcb4b2cf2d2dfa1ef
        try {
            console.log("### Above dataschemCreate")
            const dataschemCreate = await Dataschem.create({
                name, email, phone, user_id: req.userJwtSign.UserID //? add this "user_id: req.userJwtSign.id" after edit "const getContacts" "const FindData = await Dataschem.find({ user_id: req.userJwtSign.id});"
                // name, email, phone, user_id: req.userJwtSign.id //? add this "user_id: req.userJwtSign.id" after edit "const getContacts" "const FindData = await Dataschem.find({ user_id: req.userJwtSign.id});"
            });                                                 //? after this we can start writing code in "const updateData" to add this 
            res.status(201).json(dataschemCreate);
        } catch (error) {
            console.log("### Can't create dataschemCreate = ", error);
        }
    }
});

// const createData = asyncHandler(async (req, res) => {
//     console.log("### Inside createData");
//     //! inorder you can req.body you have to create app.use(express.json()); in server.js
//     console.log("The request body is: ", req.body);
//     const { name, email, phone } = req.body;
//     // if (!name || !email || !phone || typeof phone !== 'number') {
//     if (!name || !email || !phone) {
//         console.log("### Inside (!name || !email || !phone)");
//         res.status(400); //! this will pass into errorHandler res.statusCode
//         throw new Error("All fields are mandatory");
//     } else if (typeof phone !== 'number') {
//         res.status(400); //! this will pass into errorHandler res.statusCode
//         throw new Error("Phone number have to integer");
//     } 

//     const dataschemCreate = await Dataschem.create({
//         name, email, phone
//     });
//     res.status(201).json(dataschemCreate);
//     // res.status(201).json({ message: "Create datas" });
// });

// TODO: getDataWithID
const getDataWithID = asyncHandler(async (req, res) => {
    const FindIDData = await Dataschem.findById(req.params.id);
    if (!FindIDData) {
        res.status(404);
        throw new Error("Contact not found");
    }
    res.status(200).json(FindIDData);
    // res.status(200).json({ message: `getDataWithID datas for ${req.params.id}` });
});

// TODO: updateData
const updateData = asyncHandler(async (req, res) => {
    const FindIDData = await Dataschem.findById(req.params.id);
    if (!FindIDData) {
        res.status(404);
        throw new Error("Contact not found");
    }

    // Check if the user is authorized to update the contact
    if (FindIDData.user_id.toString() !== req.userJwtSign.UserID) {
        res.status(403);
        throw new Error("User don't have permission to update other user contacts");
    }

    const UpdateData = await Dataschem.findByIdAndUpdate(
        req.params.id, {
        name: req.body.blog.name,
        email: req.body.blog.email,
        phone: req.body.blog.phone,
        user_id: req.userJwtSign.id
    }, { new: true }
    );

    res.status(200).json(UpdateData);
});


// const updateData = asyncHandler(async (req, res) => {
//     // try {
//     const FindIDData = await Dataschem.findById(req.params.id);
//     console.log("### FindIDData = ", FindIDData);
//     if (!FindIDData) {
//         res.status(404);
//         throw new Error("Contact not found");
//     }
//     // console.log("### FindIDData.user_id.toString() = ", FindIDData.user_id.toString());
//     // console.log("### req.userJwtSign.UserID = ", req.userJwtSign.UserID);
//     //! after CRUD and create "await Dataschem.create, name, email, phone, user_id: req.userJwtSign.id" START
//     if (FindIDData.user_id.toString() !== req.userJwtSign.UserID) {
//         res.status(403);
//         throw new Error("### In updateData FindIDData.user_id.toString() !== req.userJwtSign.id = User don't have permission to update other user contacts");
//     } //! END after write the same code into deleteData.

//     const FindUpdatedData = await Dataschem.findByIdAndUpdate(
//         req.params.id, req.body, { new: true }
//     );
//     res.status(200).json(FindUpdatedData);
//     // Update only the specific fields in the database
//     // Update the fields in the database
//     // FindIDData.blog.name = name;
//     // FindIDData.blog.email = email;
//     // FindIDData.blog.phone = phone;
//     // await FindIDData.save();

//     // res.status(200).json(FindIDData);
//     // } catch (error) {
//     //     console.log("### Can't updateData = ", error);
//     //     res.status(403);
//     //     throw new Error("Can't updateDATA");
//     // }
//     // res.status(200).json({ message: `Update data for: ${req.params.id}` });
// });

// TODO: deleteData
const deleteData = asyncHandler(async (req, res) => {
    console.log("### In deleteData");
    const FindIDData = await Dataschem.findById(req.params.id);
    console.log("### FindIDData = ", FindIDData);
    console.log("### req.userJwtSign.UseID = ", req.userJwtSign.UserID);
    if (!FindIDData) {
        res.status(404);
        throw new Error("Contact not found");
    }

    console.log("### FindIDData.user_id.toString() = ", FindIDData.user_id.toString());
    //! after write code "FindIDData.user_id.toString() !== req.userJwtSign.id" in "updateData" START
    if (FindIDData.user_id.toString() !== req.userJwtSign.UserID) {
        res.status(403);
        throw new Error("### In deleteData FindIDData.user_id.toString() !== req.userJwtSign.id = User don't have permission to delete other user contacts");
    } //! END
    // //! after write code "FindIDData.user_id.toString() !== req.userJwtSign.id" in "updateData" START
    // if (FindIDData.user_id.toString() !== req.userJwtSign.id) {
    //     res.status(403);
    //     throw new Error("### In deleteData FindIDData.user_id.toString() !== req.userJwtSign.id = User don't have permission to update other user contacts");
    // } //! END

    // await Dataschem.findOneAndDelete();
    await Dataschem.deleteOne({ _id: req.params.id });
    res.status(200).json(FindIDData);
    // res.status(200).json({ message: `Delete data for: ${req.params.id}` });
});

module.exports = { getContacts, createData, getDataWithID, updateData, deleteData };