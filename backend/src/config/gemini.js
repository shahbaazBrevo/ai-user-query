const { GoogleGenerativeAI } = require('@google/generative-ai');

const geminiAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const GeminiModel = geminiAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

module.exports = GeminiModel;