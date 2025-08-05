const { where } = require("sequelize");
const User = require("../model/usermodel");
const bcrypt = require("bcrypt");
require("dotenv").config();
const jwt = require("jsonwebtoken");

const createUsers = async (req, res) => {
    console.log(req.body);

    console.log(req.files?.length ? req.files[0].path : null)
    try {
        const { userName, email, password } = req.body;
        if(!userName || !email || !password){
            return res.jos({ success:false, message:"Please enter all the items"})
        }
    const image=req.file?.length? req.file[0].path : null

        const userExist = await User.findOne({ where: {username: userName}});
        if (userExist) {
            res.json({ message: "user already exist" });
        };
        const salt = await bcrypt.genSalt(10);
        const newpassword = await bcrypt.hash(password, salt);


       const newuser = await User.create({ username: userName, email, password: newpassword });
        res.status(201).json({ success: true, message: 'user created!',newuser });
    } catch (error) {
        res.status(400).json({ error: error });
    }
};

const updateUsers = async (req, res) => {
    const userId = req.params.id;
    try {
        const userExist = await User.findByPk(userId);
        if (userExist) {
            console.log("user exist");
            const { username, email, password } = req.body;
            const image = req.file ? req.file.filename : userExist.image; // Assuming you handle file uploads
            let newpassword = userExist.password;
            if (password) {
                const salt = await bcrypt.genSalt(10);
                newpassword = await bcrypt.hash(password, salt);
            }
            const updateduser = await User.update(
                { username, password, email,image },
                { where: { id: userId } }
            );
            res.status(201).json({
                success: true,
                message: "user updated!", updateduser
            });
        } else {
            res.json({ message: "user donot exist" });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "server error" });
    }
};

const deleteUsers = async (req, res) => {
    const userId = req.params.id;
    try {
        const userExist = await User.findByPk(userId);
        if (userExist) {
            const deleteUser = await User.destroy({ where: { id: userId } });
            res.json({
                success: true,
                message: "User deleted", deleteUser
            });
        } else {
            res.json({ success: false, message: "user not found" });
        }
    } catch (error) {
        res.json({ error: error });
    }
};

const getAllUsers = async (req, res) => {
    console.log(req.headers.authorization)
    try {
        const users = await User.findAll({attributes: {exclude: ['password',"id"]}}); // Exclude password from the response
        res.json({success : true, users: users});
    } catch (error) {
        res.status(500).json({error: "Error Fetching users" });
    }
};

const FinduserById = async (req, res) => {
    const userId = req.params.id;
    try {
        const userExist = await User.findOne({where: {id: userId }}); // Exclude password from the response
        if (userExist) {
            res.json({ userExist : {id: userExist.id, username: userExist.username , email: userExist.email} });
        } else {
            res.json({ message: "User not found" });
        }
    } catch (error) {
    
    }
};

const loginUser = async (req, res) => {
  console.log(req.body)
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_TOKEN,
      { expiresIn: '24h' }
    );
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email
      }
    });
  } catch (error) {
    res.status(400).json({ error: error });
  }
};


module.exports = {
    createUsers,updateUsers,deleteUsers,getAllUsers,FinduserById,loginUser
};
