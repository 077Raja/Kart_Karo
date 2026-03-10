import mongoose, { connect } from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://Foodit:Foodit12345@cluster0.3ac5dkz.mongodb.net/Food-del').then(()=>console.log("DB Connected"));
}