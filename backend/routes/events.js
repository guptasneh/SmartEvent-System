const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const { Event } = require('../models/index');

router.get('/', auth, async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/', [auth, adminOnly], async (req, res) => {
  try {
    const ev = new Event(req.body);
    await ev.save();
    res.json(ev);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
