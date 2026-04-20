const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  title: String, description: String, date: Date
});

const TimetableSchema = new mongoose.Schema({
  title: String, time: String, description: String, type: String // e.g., meal, hack, talk
});

const ResourceSchema = new mongoose.Schema({
  type: String, title: String, description: String, url: String
});

const EvaluationSchema = new mongoose.Schema({
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
  innovation: Number, technical: Number, impact: Number,
  presentation: Number, execution: Number,
  feedback: String, totalScore: Number
});

const EntrySlotSchema = new mongoose.Schema({
  time: String,
  capacity: Number,
  assignedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
});

const ChatMessageSchema = new mongoose.Schema({
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' }, // Null for public chat
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  text: String,
  timestamp: { type: Date, default: Date.now }
});

const SOSSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  location: String,
  status: { type: String, enum: ['active', 'acknowledged', 'resolved'], default: 'active' },
  timestamp: { type: Date, default: Date.now }
});

const SettingsSchema = new mongoose.Schema({
  eventName: { type: String, default: "SmartEvent Hackathon" },
  rubricsVisible: { type: Boolean, default: true }
});

module.exports = {
  Event: mongoose.model('Event', EventSchema),
  Timetable: mongoose.model('Timetable', TimetableSchema),
  Resource: mongoose.model('Resource', ResourceSchema),
  Evaluation: mongoose.model('Evaluation', EvaluationSchema),
  EntrySlot: mongoose.model('EntrySlot', EntrySlotSchema),
  ChatMessage: mongoose.model('ChatMessage', ChatMessageSchema),
  SOS: mongoose.model('SOS', SOSSchema),
  Settings: mongoose.model('Settings', SettingsSchema)
};
