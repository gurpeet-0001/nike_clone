import mongoose from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
  Username: {
    type: String,
    required: true,
   
    trim: true
  },

  Email: {
    type: String,
    unique: true,
   
    trim: true,
    
  
  },

  PhoneNumber: {
    type: String,
    // unique: true,
   
   
  },

  Password: {
    type: String,
    required: true,
    minlength: 7,
   
  },
  userType:{
     type: String,
     enum:["admin","user"],
     default:'user'
  }

}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;