import mongoose from "mongoose";

const questionSchema=new mongoose.Schema({

 question:String,

 options:{
  type:[String],
  validate:v=>v.length===4
 },

 correctAnswer:Number,

 createdBy:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
 }

});

export default mongoose.model("Question",questionSchema);
