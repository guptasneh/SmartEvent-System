const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const { Timetable } = require('../models/index');

router.get('/', auth, async (req, res) => {
  try {
    const schedule = await Timetable.find().sort({ time: 1 });
    res.json(schedule);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/', [auth, adminOnly], async (req, res) => {
  try {
    const schedule = new Timetable(req.body);
    await schedule.save();
    res.json(schedule);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
