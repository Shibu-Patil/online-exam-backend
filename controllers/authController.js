import User from "../models/User.js";
import Otp from "../models/Otp.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import sendEmail from "../utils/sendEmail.js";


// =============================
// SUPER ADMIN REGISTER (ONLY ONE)
// =============================
export const registerSuperAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingAdmin = await User.findOne({ role: "super_admin" });
    if (existingAdmin)
      return res.status(400).json({ msg: "Super admin already exists" });

    const existingEmail = await User.findOne({ email });
    if (existingEmail)
      return res.status(400).json({ msg: "Email already registered" });

    const hash = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hash,
      role: "super_admin",
      isVerified: true
    });

    res.status(201).json({ msg: "Super admin created successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// =============================
// CREATE EXAMINER (ONLY SUPER ADMIN)
// =============================
export const createExaminer = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ msg: "Examiner already exists" });

    const hash = await bcrypt.hash(password, 10);

    const examiner = await User.create({
      name,
      email,
      password: hash,
      role: "examiner",
      isVerified: true
    });

    res.status(201).json({
      msg: "Examiner created",
      examiner
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// =============================
// STUDENT REGISTER (WITH OTP)
// =============================
export const registerStudent = async (req, res) => {
  try {
    const { name, email, password, mobile, branch, gender } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ msg: "User already exists" });

    const hash = await bcrypt.hash(password, 10);

    await User.create({
      name,
      email,
      password: hash,
      mobile,
      branch,
      gender,
      role: "student",
      isVerified: false
    });

    const otp = Math.floor(100000 + Math.random() * 900000);

    await Otp.create({
      email,
      otp,
      expireAt: new Date(Date.now() + 10 * 60 * 1000)
    });

    // ✅ Proper sendEmail usage
    await sendEmail({
      to: email,
      subject: "OTP Verification",
      text: `Your OTP is ${otp}`,
      html: `<h2>Your OTP is ${otp}</h2>`
    });

    res.status(200).json({ msg: "OTP sent successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// =============================
// VERIFY OTP
// =============================
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = await Otp.findOne({
      email,
      otp: Number(otp)
    });

    if (!record)
      return res.status(400).json({ msg: "Invalid OTP" });

    if (record.expireAt < new Date())
      return res.status(400).json({ msg: "OTP expired" });

    await User.findOneAndUpdate(
      { email },
      { isVerified: true }
    );

    await Otp.deleteMany({ email });

    res.status(200).json({ msg: "Account verified successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// =============================
// LOGIN (ALL ROLES)
// =============================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user)
      return res.status(400).json({ msg: "User not found" });

    if (!user.isVerified)
      return res.status(400).json({ msg: "Account not verified" });

    const match = await bcrypt.compare(password, user.password);

    if (!match)
      return res.status(400).json({ msg: "Wrong password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      token,
      role: user.role,
      name: user.name
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};