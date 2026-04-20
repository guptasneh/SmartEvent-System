const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const Team = require('../models/Team');
const User = require('../models/User');

const calculateCoverage = (users) => {
  const cats = { frontend: 0, backend: 0, ml: 0, design: 0, devops: 0 };
  users.forEach(u => {
    u.skills.forEach(s => {
      s = s.toLowerCase();
      if (['react','vue','css','html'].includes(s)) cats.frontend++;
      else if (['node','express','django','java'].includes(s)) cats.backend++;
      else if (['python','tensorflow','pytorch','ml','ai'].includes(s)) cats.ml++;
      else if (['figma','ux','ui'].includes(s)) cats.design++;
      else if (['docker','aws','kubernetes'].includes(s)) cats.devops++;
    });
  });
  return {
    frontend: Math.min(100, cats.frontend * 25),
    backend: Math.min(100, cats.backend * 25),
    ml: Math.min(100, cats.ml * 25),
    design: Math.min(100, cats.design * 25),
    devops: Math.min(100, cats.devops * 25)
  };
};

router.post('/', auth, async (req, res) => {
  try {
    const { name, description, neededSkills, lookingForMembers } = req.body;
    let team = new Team({
      name, description, neededSkills, lookingForMembers,
      leaderId: req.user.id, members: [req.user.id]
    });
    
    const user = await User.findById(req.user.id);
    user.teamId = team.id;
    user.role = 'leader';
    await user.save();
    
    team.teamCoverageScore = calculateCoverage([user]);
    await team.save();
    res.json(team);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const teams = await Team.find().populate('members', '-password').populate('leaderId', '-password');
    res.json(teams);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/public/looking', async (req, res) => {
  try {
    const teams = await Team.find({ lookingForMembers: true });
    res.json(teams);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/:id/join', auth, async (req, res) => {
  try {
    let team = await Team.findById(req.params.id);
    if (!team) return res.status(404).json({ msg: 'Team not found' });
    
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // Ensure dummy teams don't crash
    if (!team.members) team.members = [];

    // Instead of automatically forcing them into the team (which might crash coverage logic),
    // we create a 'system message' in the team's chat to notify them of the join request.
    const { ChatMessage } = require('../models/index');
    if (ChatMessage) {
      const msg = new ChatMessage({
        sender: user._id,
        text: `👋 System: ${user.name} has requested to join your team! Their skills: ${(user.skills || []).join(', ')}. Reach out to them to connect.`,
        teamId: team._id
      });
      await msg.save();
    }
    
    // We do NOT add them to the team immediately. They must be accepted manually by the leader.
    res.json({ msg: 'Request sent successfully', team });
  } catch (err) {
    console.error("JOIN ERROR:", err);
    res.status(500).send('Server Error');
  }
});

// Explicit Add Member (Leader action)
router.post('/:id/add-member', auth, async (req, res) => {
  try {
    const { userId } = req.body;
    let team = await Team.findById(req.params.id).populate('members');
    if (!team) return res.status(404).json({ msg: 'Team not found' });
    
    if (team.members.length >= 4) {
      return res.status(400).json({ msg: 'Team is already at max capacity (4 members)' });
    }

    if (!team.members.find(m => m.id === userId)) {
      const user = await User.findById(userId);
      if(!user) return res.status(404).json({ msg: 'User not found' });
      
      team.members.push(user);
      user.teamId = team._id;
      await user.save();
      
      team.teamCoverageScore = calculateCoverage(team.members);
      await team.save();
    }
    
    res.json(team);
  } catch(err) {
    console.error("ADD ERROR:", err);
    res.status(500).send('Server Error');
  }
});

router.get('/:id', auth, async (req, res) => {
    try {
        const team = await Team.findById(req.params.id).populate('members', '-password').populate('mentorId');
        res.json(team);
    } catch(err) {
        res.status(500).send('Server error');
    }
})

module.exports = router;
