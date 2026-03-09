const mongoose = require('mongoose');
const {
  GENDER,
  BLOOD_GROUP,
  FOOD_PREFERENCE,
  SMOKING_STATUS,
  DRINKING_STATUS,
  EXERCISE_FREQUENCY,
  EDUCATION_LEVEL,
  MARITAL_STATUS,
} = require('../constants');

const userSchema = new mongoose.Schema(
  {
    // ── Identity ──
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    gender: { type: String, enum: GENDER },
    dateOfBirth: { type: Date, required: true },
    age: { type: Number },

    // ── Physical ──
    heightCm: { type: Number },
    weightKg: { type: Number },
    bmi: { type: Number },
    bmiCategory: { type: String, enum: ['underweight', 'normal', 'overweight', 'obese'] },
    bloodGroup: { type: String, enum: BLOOD_GROUP },
    eyeColor: { type: String, trim: true },
    hairColor: { type: String, trim: true },

    // ── Location ──
    address: {
      street: { type: String, trim: true },
      city: { type: String, trim: true },
      state: { type: String, trim: true },
      country: { type: String, trim: true },
      zipCode: { type: String, trim: true },
    },
    coordinates: {
      latitude: { type: Number },
      longitude: { type: Number },
    },

    // ── Lifestyle ──
    religion: { type: String, trim: true },
    foodPreference: { type: String, enum: FOOD_PREFERENCE },
    smokingStatus: { type: String, enum: SMOKING_STATUS },
    drinkingStatus: { type: String, enum: DRINKING_STATUS },
    exerciseFrequency: { type: String, enum: EXERCISE_FREQUENCY },
    sleepHoursPerDay: { type: Number },
    hobbies: [{ type: String, trim: true }],

    // ── Professional ──
    occupation: { type: String, trim: true },
    company: { type: String, trim: true },
    annualIncomeUSD: { type: Number },
    educationLevel: { type: String, enum: EDUCATION_LEVEL },

    // ── Social ──
    maritalStatus: { type: String, enum: MARITAL_STATUS },
    numberOfChildren: { type: Number, default: 0 },
    languages: [{ type: String, trim: true }],
  },
  {
    timestamps: true,
  }
);

// ── Pre-save hook: auto-calculate age, BMI, and BMI category ──
userSchema.pre('save', function () {
  if (this.dateOfBirth) {
    const today = new Date();
    const birth = new Date(this.dateOfBirth);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    this.age = age;
  }

  if (this.heightCm && this.weightKg) {
    const heightM = this.heightCm / 100;
    this.bmi = Math.round((this.weightKg / (heightM * heightM)) * 10) / 10;

    if (this.bmi < 18.5) this.bmiCategory = 'underweight';
    else if (this.bmi < 25) this.bmiCategory = 'normal';
    else if (this.bmi < 30) this.bmiCategory = 'overweight';
    else this.bmiCategory = 'obese';
  }
});

module.exports = mongoose.model('User', userSchema);