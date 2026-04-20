const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');

const faqDb = {
  wifi: "Network: HackNet / Pass: Code2026",
  food: "Lunch is at 1:00 PM at Canteen.",
  washroom: "Washrooms are near Zone A and the HelpDesk.",
  mentor: "Go to MentorZone or request via Dashboard.",
  submit: "Submit project links on the DevPost page before 10 AM tomorrow.",
  prize: "First prize: $5000, Second: $2000, Third: $1000",
  schedule: "Check the Timetable tab on your dashboard.",
  team: "Go to 'Join Team' in dashboard to find members.",
  evaluation: "Judges will evaluate around 11:00 AM tomorrow at your table.",
  location: "You can find your table in the Dashboard Team section.",
  sos: "Use the red button in the top right to call admin if you have an emergency.",
  water: "Water stations are located near Reception and RestZone.",
  parking: "Parking is free in Lot B.",
  sleep: "RestZone is behind Canteen.",
  power: "Power strips are provided at every table."
};

router.post('/ask', auth, (req, res) => {
  const q = req.body.question.toLowerCase();
  let answer = "I'm not sure. Visit the HelpDesk for assistance.";
  
  for (const [key, val] of Object.entries(faqDb)) {
    if (q.includes(key)) {
      answer = val;
      break;
    }
  }
  
  res.json({ answer });
});

module.exports = router;
