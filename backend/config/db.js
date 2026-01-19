import mongoose from "mongoose";

 export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://dharmendrabehera680_db_user:Dharama123@cluster0.62fmdm2.mongodb.net/feed-back').then(()=>{
        console.log("DB connected");
    })
}