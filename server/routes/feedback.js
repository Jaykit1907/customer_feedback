const router = require("express").Router();
const Feedback = require("../models/Feedback");


// 🔥 ✅ Get ONLY logged-in user's feedback (KEEP THIS FIRST)
router.get("/user/:userId", async (req, res) => {
  try {
    const data = await Feedback.find({ userId: req.params.userId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching user feedback" });
  }
});


// ✅ Get ALL feedback (Admin)
router.get("/", async (req, res) => {
  try {
    const data = await Feedback.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching feedback" });
  }
});


// ✅ Add feedback
router.post("/", async (req, res) => {
  try {
    const fb = new Feedback(req.body);
    await fb.save();
    res.json(fb);
  } catch (err) {
    res.status(500).json({ message: "Error adding feedback" });
  }
});


// ✅ Update feedback
router.put("/:id", async (req, res) => {
  try {
    await Feedback.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Updated" });
  } catch (err) {
    res.status(500).json({ message: "Error updating" });
  }
});


// ✅ Delete feedback
router.delete("/:id", async (req, res) => {
  try {
    await Feedback.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting" });
  }
});

module.exports = router;