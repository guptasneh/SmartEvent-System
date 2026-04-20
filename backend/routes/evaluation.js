const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const { Evaluation } = require('../models/index');
const Team = require('../models/Team');

router.post('/', [auth, adminOnly], async (req, res) => {
  try {
    const { teamId, innovation, technical, impact, presentation, execution, feedback } = req.body;
    let eval = await Evaluation.findOne({ teamId });
    const totalScore = parseInt(innovation) + parseInt(technical) + parseInt(impact) + parseInt(presentation) + parseInt(execution);
    
    if (eval) {
      eval.innovation = innovation;
      eval.technical = technical;
      eval.impact = impact;
      eval.presentation = presentation;
      eval.execution = execution;
      eval.feedback = feedback;
      eval.totalScore = totalScore;
      await eval.save();
    } else {
      eval = new Evaluation({
        teamId, innovation, technical, impact, presentation, execution, feedback, totalScore
      });
      await eval.save();
    }

    const team = await Team.findById(teamId);
    team.score = totalScore;
    await team.save();

    res.json(eval);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

router.get('/pulse', auth, async (req, res) => {
  try {
    const teams = await Team.find().sort({ score: -1 });
    // Assign ranks
    const count = teams.length;
    const pulseData = teams.map((t, idx) => {
      let tier = 'lower';
      let vague = 'Building';
      // simple tiering
      if (idx < count / 3) {
        tier = 'top'; vague = 'Strong';
      } else if (idx < (count * 2) / 3) {
        tier = 'mid'; vague = 'Good';
      }
      return {
        id: t._id,
        name: t.name,
        rank: idx + 1,
        tier,
        vague
      };
    });
    res.json(pulseData);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
