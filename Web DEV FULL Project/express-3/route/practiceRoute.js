const { createUsers } = require("../controller/practiceController");
const { updateUsers } = require("../controller/practiceController");
const { deleteUsers } = require("../controller/practiceController");
const { getAllUsers } = require("../controller/practiceController");    
const { FinduserById } = require("../controller/practiceController");
const { loginUser } = require("../controller/practiceController");
const authGaurd = require("../middleware/authgaurd");
const isAdmin = require("../middleware/isAdmin");
const fileUpload = require("../middleware/multer");
const express = require("express").Router();

express.post("/createUsers",fileUpload('image'), createUsers);
express.put("/updateUsers/:id",fileUpload('image'), updateUsers);
express.delete("/deleteUsers/:id", deleteUsers);
express.get("/getAllUsers", authGaurd,isAdmin,getAllUsers);
express.get("/FinduserById/:id", FinduserById);
express.post("/loginUser", loginUser);
module.exports = express;