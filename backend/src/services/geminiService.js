const geminiModel = require('../config/gemini');

const SCHEMA_DESCRIPTION = `
The MongoDB collection "users" has documents with these fields:

IDENTITY:
- firstName (String) - e.g. "Priya"
- lastName (String) - e.g. "Sharma"  
- email (String) - e.g. "priya.sharma@email.com"
- phone (String) - e.g. "+91-9876543210"
- gender (String) - one of: "male", "female", "non-binary", "other"
- dateOfBirth (Date) - e.g. "1995-03-15"
- age (Number) - calculated from dateOfBirth, e.g. 30

PHYSICAL:
- heightCm (Number) - height in centimeters, e.g. 165
- weightKg (Number) - weight in kilograms, e.g. 72
- bmi (Number) - body mass index, e.g. 26.4
- bmiCategory (String) - one of: "underweight" (<18.5), "normal" (18.5-24.9), "overweight" (25-29.9), "obese" (30+)
- bloodGroup (String) - one of: "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"
- eyeColor (String) - e.g. "brown"
- hairColor (String) - e.g. "black"

LOCATION:
- address.street (String) - e.g. "42 MG Road"
- address.city (String) - e.g. "Bangalore"
- address.state (String) - e.g. "Karnataka"
- address.country (String) - e.g. "India"
- address.zipCode (String) - e.g. "560001"
- coordinates.latitude (Number) - e.g. 12.9716
- coordinates.longitude (Number) - e.g. 77.5946

LIFESTYLE:
- religion (String) - e.g. "Hindu", "Muslim", "Christian", "Sikh", "Buddhist", "Jain"
- foodPreference (String) - one of: "vegetarian", "non-vegetarian", "vegan", "eggetarian", "pescatarian"
- smokingStatus (String) - one of: "never", "former", "occasional", "regular"
- drinkingStatus (String) - one of: "never", "social", "moderate", "heavy"
- exerciseFrequency (String) - one of: "never", "rarely", "weekly", "daily"
- sleepHoursPerDay (Number) - e.g. 7
- hobbies (Array of Strings) - e.g. ["reading", "cricket", "cooking"]

PROFESSIONAL:
- occupation (String) - e.g. "Software Engineer"
- company (String) - e.g. "Infosys"
- annualIncomeUSD (Number) - e.g. 45000
- educationLevel (String) - one of: "high-school", "bachelors", "masters", "doctorate", "other"

SOCIAL:
- maritalStatus (String) - one of: "single", "married", "divorced", "widowed"
- numberOfChildren (Number) - e.g. 2
- languages (Array of Strings) - e.g. ["Hindi", "English", "Kannada"]
`;

const generateMongoQuery = async (prompt) => {
  const aiPrompt = `You are a MongoDB query generator. Given a natural language question about users, generate a valid MongoDB find() query filter as JSON.

${SCHEMA_DESCRIPTION}

RULES:
1. Return ONLY a valid JSON object that can be passed to MongoDB's find() method.
2. Do NOT include any explanation, markdown, or code blocks -- just the raw JSON.
3. Use correct MongoDB operators ($gte, $lte, $gt, $lt, $in, $regex, $or, $and, etc.).
4. For text searches, use case-insensitive regex: { "$regex": "term", "$options": "i" }
5. For "obese or going to be obese", include both overweight and obese: { "bmiCategory": { "$in": ["overweight", "obese"] } }
6. If the query is unclear or too broad, return {} to match all users.

USER QUERY: "${prompt}"

MongoDB find() filter JSON:`;

  const result = await geminiModel.generateContent(aiPrompt);
  const responseText = result.response.text().trim();

  let cleanedResponse = responseText;
  if (cleanedResponse.startsWith('')) {
    cleanedResponse = cleanedResponse.replace(/^.*?\n/, '');
  }
  const query = JSON.parse(cleanedResponse);
  return query;
};
module.exports = { generateMongoQuery };