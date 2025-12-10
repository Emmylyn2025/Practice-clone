const bcrypt = require('bcrypt');
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  surname: {
    type: String,
    required: true,
    minlength: [5, "surname cannot be less than 5 characters"]
  },
  lastname: {
    type: String,
    required: true,
    minlength: [5, "lastname cannot be less than 5 characters"]
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ["admin", "teacher", "student"],
    default: "student"
  }
}, {timestamps: true});

//Virtual property for full name
userSchema.virtual("fullname").get(function() {
  return `${this.surname} ${this.lastname}`
});

//Hash password before saving
userSchema.pre('save', async function() {
  if(this.isModified('password')) {
    return;
  }
  this.password = await bcrypt.hash(this.password, 12);
});

//Function to compare password in login controller
userSchema.methods.isCorrectPassword = async (inputPassword) => {
  return await bcrypt.compare(inputPassword, this.password);
}