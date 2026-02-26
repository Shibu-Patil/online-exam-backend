import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({

 question:{
  type:String,
  required:true
 },

 options:[
  {
   id:{
    type:Number,
    required:true
   },

   optionDetails:{
    type:String,
    required:true
   }
  }
 ],

 correctAnswer:{
  type:Number, // option id
  required:true
 },

 createdBy:{
  type:mongoose.Schema.Types.ObjectId,
  ref:"User"
 }

},{
 timestamps:true
});

export default mongoose.model("Question",questionSchema);