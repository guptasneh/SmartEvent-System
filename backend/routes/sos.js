const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const { SOS } = require('../models/index');
const User = require('../models/User');

router.post('/trigger', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const sos = new SOS({ userId: user.id, location: user.lastZone });
    await sos.save();

    user.sosActive = true;
    await user.save();

    res.json(sos);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/', [auth, adminOnly], async (req, res) => {
  try {
    const alerts = await SOS.find().populate('userId', 'name email').sort({ timestamp: -1 });
    res.json(alerts);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/:id/acknowledge', [auth, adminOnly], async (req, res) => {
  try {
    const sos = await SOS.findById(req.params.id);
    if(sos) {
      sos.status = 'acknowledged';
      await sos.save();
    }
    res.json(sos);
  } catch(err) {
    res.status(500).send('Server Error');
  }
});

router.post('/:id/resolve', [auth, adminOnly], async (req, res) => {
  try {
    const sos = await SOS.findById(req.params.id);
    if(sos) {
      sos.status = 'resolved';
      await sos.save();
      const user = await User.findById(sos.userId);
      if(user) {
         user.sosActive = false;
         await user.save();
      }
    }
    res.json(sos);
  } catch(err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
