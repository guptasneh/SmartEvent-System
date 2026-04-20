const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const { EntrySlot } = require('../models/index');
const User = require('../models/User');

router.get('/', auth, async (req, res) => {
  try {
    const slots = await EntrySlot.find().populate('assignedUsers', 'name email checkedIn');
    res.json(slots);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/', [auth, adminOnly], async (req, res) => {
  try {
    const slot = new EntrySlot(req.body);
    await slot.save();
    res.json(slot);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/checkin/:userId', [auth, adminOnly], async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    user.checkedIn = !user.checkedIn;
    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
