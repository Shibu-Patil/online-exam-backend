import mongoose from "mongoose";

const examSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    description:String,

    examiner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    duration:{
        type:Number, // minutes
        required:true
    },

    startTime:Date,
    endTime:Date

},{timestamps:true});

export default mongoose.model("Exam",examSchema);
