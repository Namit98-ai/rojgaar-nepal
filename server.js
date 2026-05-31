require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const connectDB = require('./lib/db');
const { User, Job, Application } = require('./lib/models');

const app = express();
const PORT = process.env.PORT || 6000;
const JWT_SECRET = process.env.JWT_SECRET || 'rojgaar_secret';

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const DISTRICTS = ['Kathmandu','Lalitpur','Bhaktapur','Pokhara','Chitwan','Butwal','Birgunj','Biratnagar','Dharan','Nepalgunj','Dhangadhi','Janakpur','Hetauda','Itahari','Damak','Bharatpur'];
const CATEGORIES = ['IT & Software','Banking & Finance','Teaching & Education','Healthcare & Medical','Engineering','Government & Public Sector','Hotel & Tourism','NGO & INGO','Media & Journalism','Sales & Marketing','Accounting','Construction','Telecom','Agriculture','Legal','Administrative'];
const JOB_TYPES = ['Full Time','Part Time','Contract','Freelance','Internship','Remote'];
const EXP_LEVELS = ['Fresher (0-1 yr)','Junior (1-3 yrs)','Mid-Level (3-5 yrs)','Senior (5-8 yrs)','Expert (8+ yrs)'];
const EDU_LEVELS = ['SLC/SEE','+2 / Intermediate',"Bachelor's Degree","Master's Degree",'PhD','Diploma','Any'];

async function seedData() {
  await connectDB();
  const exists = await User.findOne({ role: 'admin' });
  if (exists) return;
  const admin = await User.create({ name: 'Admin', email: 'admin@rojgaar.com.np', password: bcrypt.hashSync('admin123', 10), role: 'admin', district: 'Kathmandu' });
  const emp = await User.create({ name: 'Shyam Enterprises', email: 'shyam@company.com', password: bcrypt.hashSync('test123', 10), role: 'employer', companyName: 'Shyam Tech Pvt. Ltd.', companySize: '11-50', industry: 'IT & Software', district: 'Lalitpur' });
  await User.create({ name: 'Ram Sharma', email: 'ram@gmail.com', password: bcrypt.hashSync('test123', 10), role: 'jobseeker', phone: '9841000001', district: 'Kathmandu', skills: ['JavaScript','React','Node.js'] });
  await Job.insertMany([
    { title: 'Senior React Developer', company: 'Leapfrog Technology', companyLogo: 'https://ui-avatars.com/api/?name=Leapfrog+Technology&background=4f46e5&color=fff&size=64', employerId: emp._id, category: 'IT & Software', type: 'Full Time', district: 'Kathmandu', province: 'Bagmati Province', salary: { min: 80000, max: 150000, currency: 'NPR', negotiable: false }, experience: 'Mid-Level (3-5 yrs)', education: "Bachelor's Degree", skills: ['React','TypeScript','Node.js','GraphQL'], description: 'We are looking for a Senior React Developer to join our growing team at Leapfrog Technology.\n\nYou will work on cutting-edge web applications for international clients.', responsibilities: ['Build and maintain React applications','Write clean TypeScript code','Collaborate with cross-functional teams','Mentor junior developers'], requirements: ['3+ years React experience','Strong TypeScript skills','Good communication in English'], benefits: ['Competitive salary','Health insurance','Festival allowance','Annual bonus'], deadline: '2024-12-31', featured: true, urgent: false },
    { title: 'Branch Manager', company: 'Nepal Investment Bank', companyLogo: 'https://ui-avatars.com/api/?name=Nepal+Investment+Bank&background=16a34a&color=fff&size=64', employerId: emp._id, category: 'Banking & Finance', type: 'Full Time', district: 'Pokhara', province: 'Gandaki Province', salary: { min: 60000, max: 90000, currency: 'NPR', negotiable: true }, experience: 'Senior (5-8 yrs)', education: "Master's Degree", skills: ['Banking Operations','Team Management','Financial Analysis'], description: 'Nepal Investment Bank Limited is seeking a dynamic Branch Manager for our Pokhara branch.', responsibilities: ['Manage daily branch operations','Lead and motivate staff','Achieve business targets'], requirements: ["Master's in Finance","5+ years banking experience","Strong leadership skills"], benefits: ['Attractive salary','Provident fund','Medical insurance','Vehicle allowance'], deadline: '2024-12-15', featured: true, urgent: true },
    { title: 'Program Officer', company: 'Save the Children Nepal', companyLogo: 'https://ui-avatars.com/api/?name=Save+the+Children&background=ef4444&color=fff&size=64', employerId: emp._id, category: 'NGO & INGO', type: 'Full Time', district: 'Kathmandu', province: 'Bagmati Province', salary: { min: 70000, max: 100000, currency: 'NPR', negotiable: false }, experience: 'Mid-Level (3-5 yrs)', education: "Master's Degree", skills: ['Program Management','M&E','Report Writing'], description: 'Save the Children Nepal is looking for a Program Officer to support our education programs.', responsibilities: ['Implement program activities','Monitor targets','Prepare reports'], requirements: ["Master's in Social Sciences","3+ years NGO experience","Excellent English"], benefits: ['International NGO package','Health insurance for family','Learning opportunities'], deadline: '2024-11-25', featured: true, urgent: false },
    { title: 'Frontend Developer (Intern)', company: 'Fusemachines Nepal', companyLogo: 'https://ui-avatars.com/api/?name=Fusemachines&background=8b5cf6&color=fff&size=64', employerId: emp._id, category: 'IT & Software', type: 'Internship', district: 'Lalitpur', province: 'Bagmati Province', salary: { min: 15000, max: 20000, currency: 'NPR', negotiable: false }, experience: 'Fresher (0-1 yr)', education: '+2 / Intermediate', skills: ['HTML','CSS','JavaScript','React'], description: 'Fusemachines Nepal is offering a 3-month internship for aspiring Frontend Developers.', responsibilities: ['Work on real projects','Learn best practices','Daily standups'], requirements: ['Knowledge of HTML/CSS/JS','Basic React','Available 3 months'], benefits: ['Monthly stipend','Certificate','Full-time offer based on performance'], deadline: '2024-11-20', featured: true, urgent: false },
    { title: 'Staff Nurse', company: 'Bir Hospital', companyLogo: 'https://ui-avatars.com/api/?name=Bir+Hospital&background=10b981&color=fff&size=64', employerId: emp._id, category: 'Healthcare & Medical', type: 'Full Time', district: 'Kathmandu', province: 'Bagmati Province', salary: { min: 30000, max: 45000, currency: 'NPR', negotiable: false }, experience: 'Fresher (0-1 yr)', education: "Bachelor's Degree", skills: ['Patient Care','IV Administration','Emergency Response'], description: "Bir Hospital is recruiting Staff Nurses for various departments.", responsibilities: ['Provide patient care','Administer medications','Monitor vitals'], requirements: ['B.Sc Nursing or PCL Nursing','Registered with Nepal Nursing Council'], benefits: ['Government pay scale','Provident fund','Medical allowance'], deadline: '2024-12-05', featured: false, urgent: true },
    { title: 'Civil Engineer', company: 'Hydro Solutions Nepal', companyLogo: 'https://ui-avatars.com/api/?name=Hydro+Solutions&background=06b6d4&color=fff&size=64', employerId: emp._id, category: 'Engineering', type: 'Full Time', district: 'Chitwan', province: 'Bagmati Province', salary: { min: 50000, max: 80000, currency: 'NPR', negotiable: true }, experience: 'Junior (1-3 yrs)', education: "Bachelor's Degree", skills: ['AutoCAD','Structural Analysis','Site Supervision'], description: 'Hydro Solutions Nepal is hiring Civil Engineers for hydropower projects.', responsibilities: ['Design civil structures','Supervise construction','Prepare technical reports'], requirements: ['B.E. Civil Engineering','Registered with NEA'], benefits: ['Competitive salary','Travel allowance','Provident fund'], deadline: '2024-12-20', featured: false, urgent: true },
    { title: 'Digital Marketing Executive', company: 'Daraz Nepal', companyLogo: 'https://ui-avatars.com/api/?name=Daraz+Nepal&background=f97316&color=fff&size=64', employerId: emp._id, category: 'Sales & Marketing', type: 'Full Time', district: 'Kathmandu', province: 'Bagmati Province', salary: { min: 35000, max: 55000, currency: 'NPR', negotiable: true }, experience: 'Junior (1-3 yrs)', education: "Bachelor's Degree", skills: ['SEO/SEM','Social Media','Google Ads','Analytics'], description: "Daraz Nepal is hiring a Digital Marketing Executive for its Nepal operations.", responsibilities: ['Run paid campaigns','Manage social media','Analyze performance'], requirements: ["Bachelor's in Marketing","Google Ads certification preferred"], benefits: ['Market salary','Performance bonus','Health insurance'], deadline: '2024-12-10', featured: false, urgent: false },
    { title: 'Primary School Teacher', company: 'Budhanilkantha School', companyLogo: 'https://ui-avatars.com/api/?name=Budhanilkantha+School&background=f59e0b&color=fff&size=64', employerId: emp._id, category: 'Teaching & Education', type: 'Full Time', district: 'Kathmandu', province: 'Bagmati Province', salary: { min: 25000, max: 40000, currency: 'NPR', negotiable: false }, experience: 'Junior (1-3 yrs)', education: "Bachelor's Degree", skills: ['Teaching','Curriculum Planning','English Communication'], description: 'Budhanilkantha School is hiring a Primary School Teacher.', responsibilities: ['Teach Grades 1-5','Prepare lesson plans','Conduct assessments'], requirements: ['B.Ed or equivalent','1+ year teaching experience'], benefits: ['Accommodation available','Meals provided','Training opportunities'], deadline: '2024-11-30', featured: false, urgent: false },
  ]);
  console.log('✅ Rojgaar Nepal seeded');
}
seedData().catch(console.error);

function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); }
  catch { res.status(401).json({ error: 'Invalid token' }); }
}
function adminAuth(req, res, next) { auth(req, res, () => req.user.role === 'admin' ? next() : res.status(403).json({ error: 'Admin only' })); }
function empAuth(req, res, next) { auth(req, res, () => ['admin','employer'].includes(req.user.role) ? next() : res.status(403).json({ error: 'Employer only' })); }

// AUTH
app.post('/api/auth/register', async (req, res) => {
  try {
    await connectDB();
    const { name, email, password, role, phone, district, companyName, companySize, industry, skills } = req.body;
    if (!name || !email || !password || !role) return res.status(400).json({ error: 'All fields required' });
    if (await User.findOne({ email })) return res.status(409).json({ error: 'Email already registered' });
    const user = await User.create({ name, email, password: bcrypt.hashSync(password, 10), role, phone, district, companyName, companySize, industry, skills: skills || [] });
    const token = jwt.sign({ id: user._id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    await connectDB();
    const user = await User.findOne({ email: req.body.email });
    if (!user || !bcrypt.compareSync(req.body.password, user.password)) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, name: user.name, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role, companyName: user.companyName } });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/auth/me', auth, async (req, res) => {
  try {
    await connectDB();
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// JOBS PUBLIC
app.get('/api/jobs', async (req, res) => {
  try {
    await connectDB();
    const { category, district, type, experience, search, featured, page = 1, limit = 9, sort = 'newest' } = req.query;
    const q = { status: 'active' };
    if (category) q.category = category;
    if (district) q.district = district;
    if (type) q.type = type;
    if (experience) q.experience = experience;
    if (featured === 'true') q.featured = true;
    if (search) q.$or = [{ title: new RegExp(search,'i') }, { company: new RegExp(search,'i') }, { skills: new RegExp(search,'i') }];
    const sortObj = sort === 'salary' ? { 'salary.max': -1 } : sort === 'popular' ? { views: -1 } : { createdAt: -1 };
    const total = await Job.countDocuments(q);
    const jobs = await Job.find(q).sort(sortObj).skip((page-1)*limit).limit(Number(limit));
    res.json({ jobs, total, pages: Math.ceil(total/limit), page: Number(page) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/jobs/:id', async (req, res) => {
  try {
    await connectDB();
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Not found' });
    job.views++; await job.save();
    res.json({ ...job.toObject(), totalApplications: await Application.countDocuments({ jobId: job._id }) });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/stats', async (req, res) => {
  try {
    await connectDB();
    const [totalJobs, totalApplications, totalJobseekers] = await Promise.all([Job.countDocuments({ status:'active' }), Application.countDocuments(), User.countDocuments({ role:'jobseeker' })]);
    const companies = await Job.distinct('company');
    res.json({ totalJobs, totalCompanies: companies.length, totalApplications, totalJobseekers, categories: CATEGORIES, districts: DISTRICTS, jobTypes: JOB_TYPES, experienceLevels: EXP_LEVELS, educationLevels: EDU_LEVELS });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/categories-count', async (req, res) => {
  try {
    await connectDB();
    const result = await Job.aggregate([{ $match: { status:'active' } }, { $group: { _id:'$category', count:{ $sum:1 } } }, { $sort:{ count:-1 } }]);
    res.json(result.map(r => ({ name: r._id, count: r.count })));
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// APPLICATIONS
app.post('/api/jobs/:id/apply', auth, async (req, res) => {
  try {
    await connectDB();
    if (req.user.role !== 'jobseeker') return res.status(403).json({ error: 'Only jobseekers can apply' });
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Job not found' });
    if (await Application.findOne({ jobId: job._id, userId: req.user.id })) return res.status(409).json({ error: 'Already applied' });
    const app_ = await Application.create({ jobId: job._id, jobTitle: job.title, company: job.company, userId: req.user.id, userName: req.user.name, coverLetter: req.body.coverLetter || '', resumeUrl: req.body.resumeUrl || '' });
    job.applications++; await job.save();
    res.json(app_);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/my-applications', auth, async (req, res) => {
  try {
    await connectDB();
    res.json(await Application.find({ userId: req.user.id }).sort({ createdAt: -1 }));
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// EMPLOYER
app.get('/api/employer/jobs', empAuth, async (req, res) => {
  try {
    await connectDB();
    const q = req.user.role === 'admin' ? {} : { employerId: req.user.id };
    res.json(await Job.find(q).sort({ createdAt: -1 }));
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/employer/jobs', empAuth, async (req, res) => {
  try {
    await connectDB();
    const user = await User.findById(req.user.id);
    const job = await Job.create({ ...req.body, employerId: req.user.id, company: user.companyName || req.user.name, companyLogo: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.companyName||req.user.name)}&background=4f46e5&color=fff&size=64` });
    res.json(job);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/employer/jobs/:id', empAuth, async (req, res) => {
  try {
    await connectDB();
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ error: 'Not found' });
    if (req.user.role !== 'admin' && job.employerId.toString() !== req.user.id) return res.status(403).json({ error: 'Not your job' });
    Object.assign(job, req.body); await job.save();
    res.json(job);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/employer/jobs/:id', empAuth, async (req, res) => {
  try {
    await connectDB();
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/employer/jobs/:id/applications', empAuth, async (req, res) => {
  try {
    await connectDB();
    res.json(await Application.find({ jobId: req.params.id }).sort({ createdAt: -1 }));
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/employer/applications/:id', empAuth, async (req, res) => {
  try {
    await connectDB();
    const a = await Application.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(a);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ADMIN
app.get('/api/admin/stats', adminAuth, async (req, res) => {
  try {
    await connectDB();
    const [totalJobs, activeJobs, totalUsers, totalApplications] = await Promise.all([Job.countDocuments(), Job.countDocuments({ status:'active' }), User.countDocuments(), Application.countDocuments()]);
    const recentJobs = await Job.find().sort({ createdAt: -1 }).limit(5);
    res.json({ totalJobs, activeJobs, totalUsers, jobseekers: await User.countDocuments({ role:'jobseeker' }), employers: await User.countDocuments({ role:'employer' }), totalApplications, featuredJobs: await Job.countDocuments({ featured:true }), urgentJobs: await Job.countDocuments({ urgent:true }), recentJobs });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/admin/users', adminAuth, async (req, res) => {
  try { await connectDB(); res.json(await User.find().select('-password').sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/admin/users/:id', adminAuth, async (req, res) => {
  try { await connectDB(); await User.findByIdAndDelete(req.params.id); res.json({ message: 'Deleted' }); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/admin/jobs', adminAuth, async (req, res) => {
  try { await connectDB(); res.json(await Job.find().sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/admin/jobs/:id/feature', adminAuth, async (req, res) => {
  try {
    await connectDB();
    const job = await Job.findById(req.params.id);
    job.featured = !job.featured; await job.save();
    res.json(job);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/admin/jobs/:id/status', adminAuth, async (req, res) => {
  try {
    await connectDB();
    const job = await Job.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(job);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/api/admin/applications', adminAuth, async (req, res) => {
  try { await connectDB(); res.json(await Application.find().sort({ createdAt: -1 })); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.get('/admin*', (req, res) => res.sendFile(path.join(__dirname, 'public/admin/index.html')));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public/index.html')));

app.listen(PORT, () => console.log(`🇳🇵 Rojgaar Nepal running at http://localhost:${PORT}`));
module.exports = app;
