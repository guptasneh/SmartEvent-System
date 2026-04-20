const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { ChatMessage } = require('../models/index');

router.get('/team/:teamId', auth, async (req, res) => {
  try {
    const msgs = await ChatMessage.find({ teamId: req.params.teamId }).populate('sender', 'name').sort({ timestamp: 1 });
    res.json(msgs);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/public', auth, async (req, res) => {
  try {
    const msgs = await ChatMessage.find({ teamId: null }).populate('sender', 'name').sort({ timestamp: -1 }).limit(100);
    // Return in chronological order
    res.json(msgs.reverse());
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
