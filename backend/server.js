require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
  }
});

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/teams', require('./routes/teams'));
app.use('/api/mentors', require('./routes/mentors'));
app.use('/api/events', require('./routes/events'));
app.use('/api/timetable', require('./routes/timetable'));
app.use('/api/resources', require('./routes/resources'));
app.use('/api/evaluation', require('./routes/evaluation'));
app.use('/api/entry', require('./routes/entry'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/chatbot', require('./routes/chatbot'));
app.use('/api/map', require('./routes/map').router);
app.use('/api/sos', require('./routes/sos'));
app.use('/api/settings', require('./routes/settings'));

// Mount Socket.io logic
require('./socket/index')(io);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Try connecting to local MongoDB first
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/hackathon', {
      serverSelectionTimeoutMS: 2000 // fail fast if not running
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.log('Local MongoDB not found. Starting in-memory fallback database...');
    
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongoServer = await MongoMemoryServer.create();
      await mongoose.connect(mongoServer.getUri());
      console.log('MongoDB Memory Server connected.');

      // Seed the in-memory database with full data
      const bcrypt = require('bcrypt');
      const User = require('./models/User');
      const Team = require('./models/Team');
      const Mentor = require('./models/Mentor');
      const { Timetable, Resource, EntrySlot } = require('./models/index');
      
      const salt = await bcrypt.genSalt(10);
      const adminPass = await bcrypt.hash('admin123', salt);
      const devPass = await bcrypt.hash('pass1234', salt);

      const admin = new User({ name: 'Admin', email: 'admin@hack.com', password: adminPass, role: 'admin' });
      await admin.save();

      const karan = new User({ name: 'Karan', email: 'karan@dev.com', password: devPass, role: 'leader', skills: ['node', 'react', 'mongodb'] });
      const anita = new User({ name: 'Anita', email: 'anita@dev.com', password: devPass, role: 'member', skills: ['figma', 'css', 'ui'] });
      const sid = new User({ name: 'Sid', email: 'sid@dev.com', password: devPass, role: 'member', skills: ['python', 'ml'] });
      const rohith = new User({ name: 'Rohith', email: 'rohith@dev.com', password: devPass, role: 'member', skills: ['docker', 'aws'] });
      const jason = new User({ name: 'Jason', email: 'jason@dev.com', password: devPass, role: 'leader', skills: ['java', 'spring'] });
      await User.insertMany([karan, anita, sid, rohith, jason]);

      const nf = new Team({ name: 'NeuralForge', leaderId: karan._id, members: [karan._id, anita._id], description: 'AI-driven event platform', lookingForMembers: true, neededSkills: ['ml', 'backend'], classroomLocation: 'Room 201', tableNumber: 'T-10', teamCoverageScore: { frontend: 100, backend: 50, ml: 0, design: 50, devops: 0 } });
      const pc = new Team({ name: 'PixelCraft', leaderId: jason._id, members: [jason._id, rohith._id], description: 'Design & build system tool', lookingForMembers: false, classroomLocation: 'Room 202', tableNumber: 'T-14', teamCoverageScore: { frontend: 0, backend: 50, ml: 0, design: 0, devops: 50 } });
      await Team.insertMany([nf, pc]);

      karan.teamId = nf._id; anita.teamId = nf._id;
      jason.teamId = pc._id; rohith.teamId = pc._id;
      await karan.save(); await anita.save(); await jason.save(); await rohith.save();
      
      console.log('Database fully seeded with original accounts (e.g. karan@dev.com / pass1234).');
    } catch (memErr) {
      console.error('Failed to start memory server. Please ensure mongodb-memory-server is installed:', memErr);
    }
  }

  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

startServer();
