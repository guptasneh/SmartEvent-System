const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const Team = require('../models/Team');
const Mentor = require('../models/Mentor');
const { Timetable, Resource, EntrySlot } = require('../models/index');
require('dotenv').config({path: '../.env'});

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hackathon')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

const seedDB = async () => {
  await User.deleteMany({});
  await Team.deleteMany({});
  await Mentor.deleteMany({});
  await Timetable.deleteMany({});
  await Resource.deleteMany({});
  await EntrySlot.deleteMany({});

  const salt = await bcrypt.genSalt(10);
  const adminPass = await bcrypt.hash('admin123', salt);
  const devPass = await bcrypt.hash('pass1234', salt);

  // Users
  const admin = new User({ name: 'Admin', email: 'admin@hack.com', password: adminPass, role: 'admin' });
  await admin.save();

  const karan = new User({ name: 'Karan', email: 'karan@dev.com', password: devPass, role: 'leader', skills: ['node', 'react', 'mongodb'] });
  const anita = new User({ name: 'Anita', email: 'anita@dev.com', password: devPass, role: 'member', skills: ['figma', 'css', 'ui'] });
  const sid = new User({ name: 'Sid', email: 'sid@dev.com', password: devPass, role: 'member', skills: ['python', 'ml'] });
  const rohith = new User({ name: 'Rohith', email: 'rohith@dev.com', password: devPass, role: 'member', skills: ['docker', 'aws'] });
  const jason = new User({ name: 'Jason', email: 'jason@dev.com', password: devPass, role: 'leader', skills: ['java', 'spring'] });
  await User.insertMany([karan, anita, sid, rohith, jason]);

  // Teams
  const nf = new Team({
    name: 'NeuralForge', leaderId: karan._id, members: [karan._id, anita._id],
    description: 'AI-driven event platform', lookingForMembers: true,
    neededSkills: ['ml', 'backend'], classroomLocation: 'Room 201', tableNumber: 'T-10',
    teamCoverageScore: { frontend: 100, backend: 50, ml: 0, design: 50, devops: 0 }
  });
  const pc = new Team({
    name: 'PixelCraft', leaderId: jason._id, members: [jason._id, rohith._id],
    description: 'Design & build system tool', lookingForMembers: false,
    classroomLocation: 'Room 202', tableNumber: 'T-14',
    teamCoverageScore: { frontend: 0, backend: 50, ml: 0, design: 0, devops: 50 }
  });
  await Team.insertMany([nf, pc]);

  karan.teamId = nf._id; anita.teamId = nf._id;
  jason.teamId = pc._id; rohith.teamId = pc._id;
  await karan.save(); await anita.save(); await jason.save(); await rohith.save();

  // Mentors
  const m1 = new Mentor({ name: 'Sarah Lee', email: 'sarah@ms.com', company: 'Microsoft', expertise: ['AI', 'Python'] });
  const m2 = new Mentor({ name: 'David Kim', email: 'david@goog.com', company: 'Google', expertise: ['Cloud', 'DevOps'] });
  const m3 = new Mentor({ name: 'Elena V', email: 'elena@fb.com', company: 'Meta', expertise: ['React', 'Design'] });
  await Mentor.insertMany([m1, m2, m3]);

  // Timetable
  const tItems = [
    { title: 'Check-in & Breakfast', time: '08:00 AM', description: 'At Reception', type: 'meal' },
    { title: 'Opening Ceremony', time: '09:30 AM', description: 'Main Hall', type: 'talk' },
    { title: 'Hacking Begins', time: '10:00 AM', description: 'Get to your tables', type: 'hack' },
    { title: 'API Workshop', time: '11:00 AM', description: 'Learn external APIs', type: 'talk' },
    { title: 'Lunch', time: '01:00 PM', description: 'Canteen', type: 'meal' },
    { title: 'Mentoring Round 1', time: '03:00 PM', description: 'At tables', type: 'hack' },
    { title: 'Dinner', time: '08:00 PM', description: 'Canteen', type: 'meal' },
    { title: 'Midnight Snack', time: '12:00 AM', description: 'Pizza time', type: 'meal' },
    { title: 'Hacking Ends', time: '10:00 AM', description: 'Stop coding!', type: 'hack' },
    { title: 'Closing Ceremony', time: '02:00 PM', description: 'Main Hall', type: 'talk' }
  ];
  await Timetable.insertMany(tItems);

  // Resources
  const rItems = [
    { type: 'doc', title: 'Hackathon Rules', description: 'Official code of conduct' },
    { type: 'link', title: 'DevPost Submission', description: 'Link to submit' },
    { type: 'asset', title: 'Brand Kit', description: 'Logos and colors' },
    { type: 'doc', title: 'API Documentation', description: 'Provided partner APIs' },
    { type: 'link', title: 'Judging Criteria', description: 'How to win' }
  ];
  await Resource.insertMany(rItems);

  // EntrySlots
  const s1 = new EntrySlot({ time: '08:00 AM', capacity: 100, assignedUsers: [karan._id, anita._id] });
  const s2 = new EntrySlot({ time: '08:30 AM', capacity: 100, assignedUsers: [sid._id, jason._id] });
  const s3 = new EntrySlot({ time: '09:00 AM', capacity: 100, assignedUsers: [rohith._id] });
  await EntrySlot.insertMany([s1, s2, s3]);
  
  karan.entrySlot = s1._id; anita.entrySlot = s1._id;
  sid.entrySlot = s2._id; jason.entrySlot = s2._id; rohith.entrySlot = s3._id;
  await karan.save(); await anita.save(); await sid.save(); await jason.save(); await rohith.save();

  console.log('Database Seeded!');
  process.exit();
};

seedDB();
