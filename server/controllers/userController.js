import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"
import validator from "validator"
import userModel from "../models/userModel.js"

const loginUser = async (req, res) => {
    // logic here

    const {email,password} = req.body;
    try {
        const user = await userModel.findOne({email});

        if(!user){
            return res.json({success:false,message:"User Doesn't exit"})
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.json({success:false,message:"Invail credentials"})
        }

        const token = creatToken(user._id);
        res.json({success:true,token})
        
    }catch(error){
        console.log(error);
        res.json({success:false,message:"Error"})
    }

};

const creatToken = (id) => {
    return jwt.sign({id},process.env.JWT_SECRET)
}

const registerUser = async (req, res) => {
    // logic here
    const {name,email,password} = req.body;
    try {

    // Check if user already exists
    const exists = await userModel.findOne({ email });
    if (exists) {
        return res.json({ success: false, message: "User already exists" });
    }

    // Validate email format
    if (!validator.isEmail(email)) {
        return res.json({ success: false, message: "Please enter a valid email" });
    }

    if (password.length < 8) {
        return res.json({ success: false, message: "Please enter a strong password" });
    }

    // hashing user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // creating new user
    const newUser = new userModel({
        name:name,
        email:email,
        password:hashedPassword
    });

    const user = await newUser.save();
    const token = creatToken(user._id)
    res.json({success:true,token})
    } catch (error) {
        console.error(error);
        res.json({ success: false, message: "Error" });
    }
}


export { registerUser, loginUser };