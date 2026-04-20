const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const { Settings } = require('../models/index');

// GET settings (publicly accessible if needed, but we'll use auth)
router.get('/', auth, async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if(!settings) {
        settings = new Settings();
        await settings.save();
    }
    res.json(settings);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// UPDATE settings (admin only)
router.put('/', [auth, adminOnly], async (req, res) => {
  try {
    const { eventName, rubricsVisible } = req.body;
    let settings = await Settings.findOne();
    if(!settings) settings = new Settings();
    
    if(eventName !== undefined) settings.eventName = eventName;
    if(rubricsVisible !== undefined) settings.rubricsVisible = rubricsVisible;
    
    await settings.save();
    res.json(settings);
  } catch(err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
