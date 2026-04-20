const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const Mentor = require('../models/Mentor');
const Team = require('../models/Team');

router.get('/', auth, async (req, res) => {
  try {
    const mentors = await Mentor.find().populate('assignedTeams', 'name');
    res.json(mentors);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/', [auth, adminOnly], async (req, res) => {
  try {
    const mentor = new Mentor(req.body);
    await mentor.save();
    res.json(mentor);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/:mentorId/assign/:teamId', [auth, adminOnly], async (req, res) => {
  try {
    const mentor = await Mentor.findById(req.params.mentorId);
    const team = await Team.findById(req.params.teamId);
    
    if (!mentor || !team) return res.status(404).json({ msg: 'Not found' });
    
    mentor.assignedTeams.push(team.id);
    team.mentorId = mentor.id;
    
    await mentor.save();
    await team.save();
    res.json({ mentor, team });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
