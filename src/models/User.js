import mongoose from "mongoose"; // Mongoose for schema and model creation
import bcrypt from "bcryptjs"; // Bcrypt for password hashing

// Schema defining structure of a user
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String, // unique display name
      required: [true, "Username is required"], // username must exist
      unique: true, // prevent duplicate usernames
      trim: true, // remove extra spaces
    },
    email: {
      type: String, // user email address
      required: [true, "Email is required"], // email is mandatory
      unique: true, // prevent duplicate emails
      lowercase: true, // store email in lowercase
    },
    password: {
      type: String, // encrypted password
      required: [true, "Password is required"], // password must be provided
    },
    avatar: {
      type: String, // profile image URL
      default: "https://i.pravatar.cc/150?img=3", // fallback avatar image
    },
    channels: [
      {
        type: mongoose.Schema.Types.ObjectId, // linked channel ids
        ref: "Channel", // reference channel model
      },
    ],
  },
  { timestamps: true } // auto add createdAt and updatedAt
);

// Hash password before saving to database
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return; // skip hashing if password unchanged

  const salt = await bcrypt.genSalt(10); // generate salt for hashing
  this.password = await bcrypt.hash(this.password, salt); // hash password securely
});

// Compare entered password with stored hash
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password); // return match result
};

const User = mongoose.model("User", userSchema); // create User model

export default User; // export model for use in app
