const express = require("express");
const router = express.Router();
const { getContacts, createData, getDataWithID, updateData, deleteData } = require("../controller/dataController");
const validateToken = require("../middleware/validateTokenHandler");

router.use(validateToken); //! this happen after we write user_id: in dataModels.js after that GOTO "dataController.js"
router.route("/").get(getContacts).post(createData);
router.route("/:id").get(getDataWithID).put(updateData).delete(deleteData);

module.exports = router;