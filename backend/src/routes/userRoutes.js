const express = require('express');
const { getAllUsers, queryUsers } = require('../controllers/userController');

const router = express.Router();

router.get('/users', getAllUsers);
router.post('/query', queryUsers);

module.exports = router;