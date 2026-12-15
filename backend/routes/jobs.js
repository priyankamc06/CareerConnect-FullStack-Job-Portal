import { Router } from "express";
import Job from "../models/Job.js";
import { protect, allowRoles } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { search = "", location = "" } = req.query;
    const filter = {
      $and: [
        { $or: [{ title: { $regex: search, $options: "i" } }, { company: { $regex: search, $options: "i" } }, { skills: { $regex: search, $options: "i" } }] },
        { location: { $regex: location, $options: "i" } }
      ]
    };
    const jobs = await Job.find(filter).populate("postedBy", "name").sort({ createdAt: -1 });
    return res.json(jobs);
  } catch (error) {
    return res.status(500).json({ message: "Could not fetch jobs", error: error.message });
  }
});

router.get("/mine", protect, allowRoles("recruiter"), async (req, res) => {
  const jobs = await Job.find({ postedBy: req.user.id }).sort({ createdAt: -1 });
  return res.json(jobs);
});

router.post("/", protect, allowRoles("recruiter"), async (req, res) => {
  try {
    const { title, company, location, type, description, skills = [] } = req.body;
    if (!title || !company || !location || !description) {
      return res.status(400).json({ message: "Title, company, location and description are required" });
    }
    const job = await Job.create({ title, company, location, type, description, skills, postedBy: req.user.id });
    return res.status(201).json(job);
  } catch (error) {
    return res.status(500).json({ message: "Could not create job", error: error.message });
  }
});

router.post("/:id/apply", protect, allowRoles("jobseeker"), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.applicants.some(id => id.toString() === req.user.id)) {
      return res.status(409).json({ message: "You have already applied for this job" });
    }
    job.applicants.push(req.user.id);
    await job.save();
    return res.json({ message: "Application submitted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Could not submit application", error: error.message });
  }
});

export default router;
