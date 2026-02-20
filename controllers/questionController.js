import Question from "../models/Question.js";

export const createQuestion=async(req,res)=>{

 const {question,options,correctAnswer}=req.body;

 const newQ=await Question.create({
   question,
   options,
   correctAnswer,
   createdBy:req.user.id
 });

 res.json(newQ);
};
