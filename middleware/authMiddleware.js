import jwt from "jsonwebtoken";

export const auth=(req,res,next)=>{

 const token=req.headers.authorization;
 console.log(token);
 

 const decoded=jwt.verify(token,process.env.JWT_SECRET);

 req.user=decoded;

 next();
};

export const allowRoles=(...roles)=>(req,res,next)=>{

 if(!roles.includes(req.user.role))
   return res.status(403).json({msg:"Not allowed"});

 next();
};
