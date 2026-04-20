const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const { Resource } = require('../models/index');
const multer = require('multer');
const path = require('path');

/* For a real prod app, you'd save it properly. For this demo, we'll just simulate or use memory storage. */
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.get('/', auth, async (req, res) => {
  try {
    const resources = await Resource.find();
    res.json(resources);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.post('/', [auth, adminOnly, upload.single('file')], async (req, res) => {
  try {
    const { type, title, description } = req.body;
    let url = req.body.url;
    if (req.file) {
      // simulated file url
      url = `/uploads/${req.file.originalname}`;
    }
    const resource = new Resource({ type, title, description, url });
    await resource.save();
    res.json(resource);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
