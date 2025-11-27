import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true, minLength: 6 },
    profileImage: { type: String, default: "" },
  },
  { timestamps: true }
);

// simple compare (no hashing)
userSchema.methods.comparePassword = async function (userPassword) {
  return userPassword === this.password;
};

const User = mongoose.model("User", userSchema);
export default User;
