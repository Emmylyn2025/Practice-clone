const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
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
  post: {
    type: String,
    enum: ['Head Boy', "Ass Head Boy", 'Head girl', 'Ass Head girl', 'Labour prefect', 'Sport prefect', 'Social prefect', 'Student'],
    default: 'Student'
  },
  age: {
    type: Number,
    required: true
  },
  class: {
    type: String,
    enum: ["JSS 1", "JSS 2", "JSS 3", "SSS 1", "SSS 2", "SSS 3"],
    required: true
  }
}, {timestamps: true});

//Virtual property for full name
studentSchema.virtual("fullname").get(function() {
  return `${this.surname} ${this.lastname}`;
});

module.exports = mongoose.model("Students", studentSchema);