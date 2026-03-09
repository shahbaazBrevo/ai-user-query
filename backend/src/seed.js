require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const User = require('./models/User');
const {
  GENDER,
  BLOOD_GROUP,
  FOOD_PREFERENCE,
  SMOKING_STATUS,
  DRINKING_STATUS,
  EXERCISE_FREQUENCY,
  EDUCATION_LEVEL,
  MARITAL_STATUS,
} = require('./constants');

// ── Helper: pick a random item from an array ──
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randBetween = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// ── Raw data pools ──
const FIRST_NAMES_MALE = ['Aarav', 'Vihaan', 'Aditya', 'Sai', 'Arjun', 'Rohan', 'Karan', 'Rahul', 'Vikram', 'Amit', 'Nikhil', 'Deepak', 'Suresh', 'Rajesh', 'Pranav'];
const FIRST_NAMES_FEMALE = ['Priya', 'Ananya', 'Ishita', 'Sneha', 'Kavya', 'Meera', 'Neha', 'Pooja', 'Divya', 'Riya', 'Nisha', 'Swati', 'Lakshmi', 'Anjali', 'Shreya'];
const LAST_NAMES = ['Sharma', 'Patel', 'Gupta', 'Singh', 'Kumar', 'Reddy', 'Nair', 'Joshi', 'Verma', 'Iyer', 'Chopra', 'Malhotra', 'Das', 'Bhat', 'Khan', 'Pillai', 'Rao', 'Mehta', 'Agarwal', 'Banerjee'];

const CITIES = [
  { city: 'Mumbai', state: 'Maharashtra', lat: 19.076, lng: 72.8777 },
  { city: 'Delhi', state: 'Delhi', lat: 28.7041, lng: 77.1025 },
  { city: 'Bangalore', state: 'Karnataka', lat: 12.9716, lng: 77.5946 },
  { city: 'Hyderabad', state: 'Telangana', lat: 17.385, lng: 78.4867 },
  { city: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lng: 80.2707 },
  { city: 'Kolkata', state: 'West Bengal', lat: 22.5726, lng: 88.3639 },
  { city: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567 },
  { city: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lng: 75.7873 },
  { city: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lng: 80.9462 },
  { city: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lng: 72.5714 },
  { city: 'Kochi', state: 'Kerala', lat: 9.9312, lng: 76.2673 },
  { city: 'Chandigarh', state: 'Punjab', lat: 30.7333, lng: 76.7794 },
];

const RELIGIONS = ['Hindu', 'Muslim', 'Christian', 'Sikh', 'Buddhist', 'Jain'];
const EYE_COLORS = ['brown', 'dark brown', 'black', 'hazel', 'green'];
const HAIR_COLORS = ['black', 'dark brown', 'brown', 'grey'];
const OCCUPATIONS = ['Software Engineer', 'Doctor', 'Teacher', 'Accountant', 'Designer', 'Marketing Manager', 'Data Analyst', 'Lawyer', 'Architect', 'Pharmacist', 'Journalist', 'Chef', 'Civil Engineer', 'HR Manager', 'Business Analyst', 'Nurse', 'Freelancer', 'Student', 'Retired'];
const COMPANIES = ['Infosys', 'TCS', 'Wipro', 'Reliance', 'HDFC Bank', 'Flipkart', 'Zomato', 'Swiggy', 'Paytm', 'Google India', 'Microsoft India', 'Amazon India', 'Apollo Hospitals', 'Tata Motors', 'Self-employed', ''];
const HOBBIES_POOL = ['reading', 'cricket', 'cooking', 'yoga', 'traveling', 'photography', 'gaming', 'painting', 'music', 'dancing', 'swimming', 'cycling', 'gardening', 'hiking', 'meditation', 'blogging', 'chess', 'badminton', 'running', 'movies'];
const LANGUAGES_POOL = ['Hindi', 'English', 'Tamil', 'Telugu', 'Kannada', 'Malayalam', 'Bengali', 'Marathi', 'Gujarati', 'Punjabi', 'Urdu', 'Odia'];

// ── Generate one random user ──
function generateUser(index) {
  const gender = pick(['male', 'female']);
  const firstName = gender === 'male' ? pick(FIRST_NAMES_MALE) : pick(FIRST_NAMES_FEMALE);
  const lastName = pick(LAST_NAMES);
  const location = pick(CITIES);

  const birthYear = randBetween(1960, 2005);
  const birthMonth = randBetween(0, 11);
  const birthDay = randBetween(1, 28);
  const dateOfBirth = new Date(birthYear, birthMonth, birthDay);

  const heightCm = randBetween(148, 190);
  const weightKg = randBetween(42, 120);

  const numHobbies = randBetween(1, 5);
  const shuffledHobbies = [...HOBBIES_POOL].sort(() => Math.random() - 0.5);
  const hobbies = shuffledHobbies.slice(0, numHobbies);

  const numLanguages = randBetween(1, 4);
  const shuffledLangs = [...LANGUAGES_POOL].sort(() => Math.random() - 0.5);
  const languages = ['English', ...shuffledLangs.slice(0, numLanguages - 1)];
  const uniqueLanguages = [...new Set(languages)];

  return {
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index}@example.com`,
    phone: `+91-${randBetween(7000000000, 9999999999)}`,
    gender,
    dateOfBirth,
    heightCm,
    weightKg,
    bloodGroup: pick(BLOOD_GROUP),
    eyeColor: pick(EYE_COLORS),
    hairColor: pick(HAIR_COLORS),
    address: {
      street: `${randBetween(1, 500)} ${pick(['MG Road', 'Station Road', 'Park Street', 'Gandhi Nagar', 'Nehru Place', 'Lake View Road', 'Ring Road', 'Temple Street'])}`,
      city: location.city,
      state: location.state,
      country: 'India',
      zipCode: `${randBetween(100000, 999999)}`,
    },
    coordinates: {
      latitude: location.lat + (Math.random() - 0.5) * 0.1,
      longitude: location.lng + (Math.random() - 0.5) * 0.1,
    },
    religion: pick(RELIGIONS),
    foodPreference: pick(FOOD_PREFERENCE),
    smokingStatus: pick(SMOKING_STATUS),
    drinkingStatus: pick(DRINKING_STATUS),
    exerciseFrequency: pick(EXERCISE_FREQUENCY),
    sleepHoursPerDay: randBetween(4, 10),
    hobbies,
    occupation: pick(OCCUPATIONS),
    company: pick(COMPANIES),
    annualIncomeUSD: randBetween(5000, 120000),
    educationLevel: pick(EDUCATION_LEVEL),
    maritalStatus: pick(MARITAL_STATUS),
    numberOfChildren: randBetween(0, 4),
    languages: uniqueLanguages,
  };
}

// ── Main seed function ──
async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    console.log('Cleared existing users');

    const users = Array.from({ length: 50 }, (_, i) => generateUser(i));
    await User.create(users);
    console.log(`Seeded ${users.length} users successfully`);

    await mongoose.connection.close();
    console.log('Connection closed');
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
}

seed();