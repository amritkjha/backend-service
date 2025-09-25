const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  url: String,
  title: String,
  company: String,
  platform: String,
  status: {
    type: String,
    default: 'saved',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Job', JobSchema);
