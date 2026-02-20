import express from "express";
import {
 registerSuperAdmin,
 createExaminer,
 registerStudent,
 verifyOTP,
 login
} from "../controllers/authController.js";

import {auth,allowRoles} from "../middleware/authMiddleware.js";

const router=express.Router();

router.post("/admin-register",registerSuperAdmin);
router.post("/student-register",registerStudent);
router.post("/verify",verifyOTP);
router.post("/login",login);

router.post(
 "/create-examiner",
 auth,
 allowRoles("super_admin"),
 createExaminer
);

export default router;
