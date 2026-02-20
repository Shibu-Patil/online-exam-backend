import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true
    },

    mobile: {
      type: String,
      required: function () {
        return this.role === "student";
      }
    },

    branch: {
      type: String,
      required: function () {
        return this.role === "student";
      }
    },

    gender: {
      type: String,
      required: function () {
        return this.role === "student";
      }
    },

    role: {
      type: String,
      enum: ["super_admin", "examiner", "student"],
      default: "student"
    },

    isVerified: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);