const mongoose = require('mongoose');

const MentorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  expertise: [String],
  bio: String,
  company: String,
  assignedTeams: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Team' }],
  available: { type: Boolean, default: true },
  slotTime: String
});

module.exports = mongoose.model('Mentor', MentorSchema);
