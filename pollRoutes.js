const express = require("express");
const router = express.Router();
const Poll = require("../models/Poll");


// =======================
// 1. CREATE A POLL
// =======================
router.post("/create", async (req, res) => {
  try {
    const { question, options } = req.body;

    const newPoll = new Poll({
      question,
      options: options.map(opt => ({
        text: opt,
        votes: 0
      }))
    });

    await newPoll.save();
    res.status(201).json(newPoll);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// =======================
// 2. GET ALL POLLS
// =======================
router.get("/", async (req, res) => {
  try {
    const polls = await Poll.find();
    res.json(polls);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// =======================
// 3. VOTE ON A POLL
// =======================


module.exports = router;

router.post("/vote/:pollId/:optionIndex", async (req, res) => {
  try {
    const { pollId, optionIndex } = req.params;

    const poll = await Poll.findById(pollId);

    if (!poll) {
      return res.status(404).json({ message: "Poll not found" });
    }

    poll.options[optionIndex].votes += 1;

    await poll.save();

    // 🔥 REAL-TIME BROADCAST 
    req.io.emit("pollUpdated", poll);

    res.json({
      message: "Vote recorded",
      poll
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});