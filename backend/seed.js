import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';

// Import all models
import User from './models/User.js';
import DoctorProfile from './models/DoctorProfile.js';
import PatientProfile from './models/PatientProfile.js';
import HospitalProfile from './models/HospitalProfile.js';
import ResearcherProfile from './models/ResearcherProfile.js';
import StudentProfile from './models/StudentProfile.js';
import AdminProfile from './models/AdminProfile.js';
import ResearchPaper from './models/ResearchPaper.js';
import Event from './models/Event.js';
import Chat from './models/Chat.js';
import Message from './models/Message.js';
import Department from './models/Department.js';
import SubDepartment from './models/SubDepartment.js';

// Load env vars
dotenv.config({ path: path.resolve(process.cwd(), '.env') });
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/axonx';

// Connect to DB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// INDIAN DATA GENERATION HELPERS
const firstNames = ['Aarav', 'Vivaan', 'Aditya', 'Kavya', 'Ananya', 'Ishita', 'Rohan', 'Arjun', 'Meera', 'Diya', 'Nikhil', 'Pooja', 'Rahul', 'Sneha', 'Vikram'];
const lastNames = ['Sharma', 'Patel', 'Mehta', 'Iyer', 'Nair', 'Reddy', 'Singh', 'Gupta', 'Jain', 'Verma', 'Kumar', 'Das', 'Chatterjee', 'Bose'];
const cities = ['Ahmedabad', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata'];

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
const generateIndianFirstName = () => getRandom(firstNames);
const generateIndianLastName = () => getRandom(lastNames);
const generateIndianFullName = () => `${generateIndianFirstName()} ${generateIndianLastName()}`;

const generateUsers = async (role, count, password) => {
  const users = [];
  for (let i = 0; i < count; i++) {
    const fn = generateIndianFirstName();
    const ln = generateIndianLastName();
    const username = `${fn.toLowerCase()}${ln.toLowerCase()}${Math.floor(Math.random() * 1000)}`;
    
    users.push({
      name: `${fn} ${ln}`,
      username: username,
      email: `${username}@testaxonx.com`,
      phone: `91${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      password: password,
      role: role,
      isVerified: true,
      isActive: true,
      gender: Math.random() > 0.5 ? 'male' : 'female',
      location: { country: 'India', state: 'Maharashtra', city: getRandom(cities) }
    });
  }
  return await User.insertMany(users);
};

// DATA DEFINITIONS
const depData = {
  Cardiology: ['Interventional Cardiology', 'Electrophysiology', 'Echocardiography'],
  Neurology: ['Neurophysiology', 'Stroke Management', 'Epilepsy'],
  Orthopedics: ['Spine Surgery', 'Joint Replacement', 'Sports Medicine'],
  Pediatrics: ['Neonatology', 'Pediatric Surgery', 'Pediatric Oncology'],
  Oncology: ['Medical Oncology', 'Surgical Oncology', 'Radiation Oncology'],
  Dermatology: ['Cosmetic Dermatology', 'Pediatric Dermatology'],
  Psychiatry: ['Child Psychiatry', 'Addiction Psychiatry']
};

const importData = async () => {
  try {
    console.log('Clearing old data...');
    await Promise.all([
      User.deleteMany(), DoctorProfile.deleteMany(), PatientProfile.deleteMany(),
      HospitalProfile.deleteMany(), ResearcherProfile.deleteMany(), StudentProfile.deleteMany(),
      AdminProfile.deleteMany(), ResearchPaper.deleteMany(), Event.deleteMany(),
      Chat.deleteMany(), Message.deleteMany(), Department.deleteMany(), SubDepartment.deleteMany()
    ]);
    
    console.log('Old data cleared.');
    
    const salt = await bcrypt.genSalt(10);
    const defaultPassword = await bcrypt.hash('password123', salt);

    // 1. & 2. DEPARTMENTS & SUB-DEPARTMENTS
    console.log('Seeding Departments...');
    const createdDeps = [];
    const createdSubDeps = [];
    
    for (const [depName, subDepsList] of Object.entries(depData)) {
      const dep = await Department.create({ name: depName });
      createdDeps.push(dep);
      
      const subDepDocs = subDepsList.map(s => ({ name: s, departmentId: dep._id }));
      const insertedSubDeps = await SubDepartment.insertMany(subDepDocs);
      createdSubDeps.push(...insertedSubDeps);
    }

    // 3. ADMIN
    console.log('Seeding Users...');
    const adminUsers = await generateUsers('admin', 1, defaultPassword);
    await AdminProfile.create({
      userId: adminUsers[0]._id,
      permissions: { manageUsers: true, manageHospitals: true, manageReports: true, manageContent: true },
      roleLevel: 'super_admin'
    });

    // 4. HOSPITALS
    const hospitalUsers = await generateUsers('hospital', 15, defaultPassword);
    const createdHospitals = [];
    for (const user of hospitalUsers) {
      const hosp = await HospitalProfile.create({
        userId: user._id,
        hospitalName: `${generateIndianLastName()} Speciality Hospital`,
        registrationNumber: `REG${Math.floor(Math.random() * 100000)}`,
        address: { fullAddress: 'Main Road', city: getRandom(cities), state: 'State', country: 'India', pincode: '123456' },
        departments: [getRandom(createdDeps).name, getRandom(createdDeps).name],
        facilities: { emergency: true, ICU: true, operationTheatres: true, pharmacy: true },
        establishedYear: 2000 + Math.floor(Math.random() * 20),
        ratingAverage: (Math.random() * 2 + 3).toFixed(1),
        totalReviews: Math.floor(Math.random() * 500)
      });
      createdHospitals.push(hosp);
    }

    // 5. DOCTORS
    const doctorUsers = await generateUsers('doctor', 30, defaultPassword);
    const createdDoctors = [];
    for (const user of doctorUsers) {
      const dep = getRandom(createdDeps);
      const doc = await DoctorProfile.create({
        userId: user._id,
        specialization: [dep.name],
        subSpecialization: [createdSubDeps.find(sd => sd.departmentId.equals(dep._id))?.name || 'General'],
        currentHospitalId: getRandom(createdHospitals)._id,
        licenseNumber: `LIC${Math.floor(Math.random() * 10000)}`,
        consultationFee: 500 + Math.floor(Math.random() * 10) * 100, // 500 to 1500
        experienceYears: Math.floor(Math.random() * 20) + 1,
        ratingAverage: (Math.random() * 2 + 3).toFixed(1),
      });
      createdDoctors.push(doc);
    }

    // UPDATE HOSPITALS WITH DOCTOR IDS
    for (const doc of createdDoctors) {
       await HospitalProfile.findByIdAndUpdate(doc.currentHospitalId, { $push: { doctors: doc._id } });
    }

    // 6. PATIENTS
    const patientUsers = await generateUsers('patient', 50, defaultPassword);
    for (const user of patientUsers) {
      await PatientProfile.create({
        userId: user._id,
        bloodGroup: getRandom(['A+', 'B+', 'O+', 'AB+', 'O-']),
        allergies: ['Dust', 'Pollen'],
      });
    }

    // 7. RESEARCHERS
    const researcherUsers = await generateUsers('researcher', 20, defaultPassword);
    const createdResearchers = [];
    for (const user of researcherUsers) {
      const r = await ResearcherProfile.create({
        userId: user._id,
        fieldOfStudy: getRandom(createdDeps).name,
        institution: `${getRandom(cities)} Medical Institute`,
        experienceYears: Math.floor(Math.random() * 15) + 2
      });
      createdResearchers.push(r);
    }

    // 8. STUDENTS
    const studentUsers = await generateUsers('student', 30, defaultPassword);
    for (const user of studentUsers) {
      await StudentProfile.create({
        userId: user._id,
        fieldOfStudy: getRandom(createdDeps).name,
        currentDegree: 'MBBS',
        university: 'National Medical University',
        yearOfStudy: Math.floor(Math.random() * 5) + 1
      });
    }

    // 9. RESEARCH PAPERS
    console.log('Seeding Events, Papers & Chats...');
    for (let i = 0; i < 25; i++) {
        await ResearchPaper.create({
            title: `Advancements in ${getRandom(createdDeps).name} - 2026`,
            abstract: `This paper discusses new methodologies and clinical findings in Indian healthcare.`,
            authors: [getRandom(researcherUsers)._id],
            domain: getRandom(createdDeps).name,
            visibility: 'public',
            likesCount: Math.floor(Math.random() * 100)
        });
    }

    // 10. EVENTS
    for (let i = 0; i < 20; i++) {
        await Event.create({
            title: `National ${getRandom(createdDeps).name} Summit`,
            description: `A platform for exploring healthcare innovations.`,
            hostedBy: getRandom(hospitalUsers)._id,
            department: getRandom(createdDeps).name,
            date: new Date(Date.now() + Math.random() * 10000000000),
            location: getRandom(cities),
            attendeesCount: Math.floor(Math.random() * 200)
        });
    }
    
    // 11. CHATS & MESSAGES
    for (let i = 0; i < 50; i++) {
        const u1 = getRandom([...doctorUsers, ...patientUsers, ...studentUsers]);
        let u2 = getRandom([...doctorUsers, ...patientUsers, ...studentUsers]);
        while(u1._id.equals(u2._id)) {
             u2 = getRandom([...doctorUsers, ...patientUsers, ...studentUsers]);
        }
        
        const chat = await Chat.create({
            participants: [u1._id, u2._id],
            lastMessage: 'Hello, how can we proceed?',
            lastMessageAt: Date.now()
        });

        await Message.insertMany([
            { chatId: chat._id, senderId: u1._id, content: 'Hi! Are you available for a discussion?', createdAt: new Date(Date.now() - 10000) },
            { chatId: chat._id, senderId: u2._id, content: 'Yes, go ahead. Hello, how can we proceed?', createdAt: Date.now() }
        ]);
    }

    console.log('Database seeded successfully! 🌱');
    process.exit();

  } catch (error) {
    console.error('Error with data import:', error);
    process.exit(1);
  }
};

importData();
