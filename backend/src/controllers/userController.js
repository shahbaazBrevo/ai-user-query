const User = require('../models/User');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.json({ count: users.length, users });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
};

const queryUsers = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // TODO: Step 7 will add Gemini integration here
    // For now, return all users as a placeholder
    const users = await User.find({});
    res.json({ count: users.length, users, query: {} });
  } catch (error) {
    res.status(500).json({ error: 'Failed to process query' });
  }
};

module.exports = { getAllUsers, queryUsers };