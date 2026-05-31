const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['jobseeker', 'employer', 'admin'], default: 'jobseeker' },
  phone: String,
  district: String,
  skills: [String],
  companyName: String,
  companySize: String,
  industry: String,
  resumeUrl: String,
}, { timestamps: true });

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: String,
  companyLogo: String,
  employerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  category: String,
  type: { type: String, default: 'Full Time' },
  district: String,
  province: String,
  salary: { min: Number, max: Number, currency: { type: String, default: 'NPR' }, negotiable: Boolean },
  experience: String,
  education: String,
  skills: [String],
  description: String,
  responsibilities: [String],
  requirements: [String],
  benefits: [String],
  deadline: String,
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  views: { type: Number, default: 0 },
  applications: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  urgent: { type: Boolean, default: false },
}, { timestamps: true });

const applicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  jobTitle: String,
  company: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userName: String,
  coverLetter: String,
  resumeUrl: String,
  status: { type: String, enum: ['applied', 'shortlisted', 'rejected', 'hired'], default: 'applied' },
}, { timestamps: true });

module.exports = {
  User: mongoose.models.User || mongoose.model('User', userSchema),
  Job: mongoose.models.Job || mongoose.model('Job', jobSchema),
  Application: mongoose.models.Application || mongoose.model('Application', applicationSchema),
};
