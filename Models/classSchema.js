const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  name: {
    type: String,
    enum: ["JSS 1", "JSS 2", "JSS 3", "SSS 1", "SSS 2", "SSS 3"],
    required: true
  },
  teacher: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teachers',
  }
});

module.exports = mongoose.model('class', classSchema);