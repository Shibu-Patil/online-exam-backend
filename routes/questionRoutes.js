import express from "express";
import {createQuestion} from "../controllers/questionController.js";
import {auth,allowRoles} from "../middleware/authMiddleware.js";

const router=express.Router();

router.post(
 "/create",
 auth,
 allowRoles("super_admin","examiner"),
 createQuestion
);

export default router;
