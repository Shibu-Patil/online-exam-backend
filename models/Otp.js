import mongoose from "mongoose";

const otpSchema=new mongoose.Schema({

 email:String,
 otp:String,
 expireAt:Date

});

otpSchema.index({expireAt:1},{expireAfterSeconds:0});

export default mongoose.model("Otp",otpSchema);
