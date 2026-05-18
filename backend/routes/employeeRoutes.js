const express = require('express');
const router = express.Router();
const { addEmployee, getEmployees, searchEmployee } = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, addEmployee);
router.get('/', protect, getEmployees);
router.get('/search', protect, searchEmployee);

module.exports = router;
