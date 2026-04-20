const mongoose = require('mongoose');

const TeamSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  leaderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  description: String,
  lookingForMembers: { type: Boolean, default: false },
  neededSkills: [String],
  mentorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Mentor' },
  classroomLocation: String,
  tableNumber: String,
  teamCoverageScore: {
    frontend: { type: Number, default: 0 },
    backend: { type: Number, default: 0 },
    ml: { type: Number, default: 0 },
    design: { type: Number, default: 0 },
    devops: { type: Number, default: 0 }
  },
  score: { type: Number, default: 0 },
  rank: { type: Number, default: 0 }
});

module.exports = mongoose.model('Team', TeamSchema);
