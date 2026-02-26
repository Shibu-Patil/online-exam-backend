import Question from "../models/Question.js";

export const createQuestion = async (req,res)=>{

 try{

 const questions=req.body;

 const formattedQuestions = questions.map(q=>({

   question:q.questionData,

   options:q.option,

   correctAnswer:q.correctAnswer, // option id

   createdBy:req.user.id

 }));

 const saved=await Question.insertMany(formattedQuestions);

 res.status(201).json(saved);

 }catch(err){

 res.status(500).json({
   message:err.message
 });

 }

};