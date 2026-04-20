const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'leader', 'member'], default: 'member' },
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
  skills: [String],
  assignedMentor: { type: mongoose.Schema.Types.ObjectId, ref: 'Mentor' },
  entrySlot: { type: mongoose.Schema.Types.ObjectId, ref: 'EntrySlot' },
  waitingArea: String,
  checkedIn: { type: Boolean, default: false },
  sosActive: { type: Boolean, default: false },
  lastZone: { type: String, default: 'Entrance' }
});

module.exports = mongoose.model('User', UserSchema);
