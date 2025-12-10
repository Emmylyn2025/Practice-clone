const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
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
  course: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  }
}, {timestamps: true});

teacherSchema.virtual("fullname").get(function() {
  return `${this.surname} ${this.lastname}`;
})

module.exports = mongoose.model('Teachers', teacherSchema);