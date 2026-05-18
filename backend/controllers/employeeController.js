const Employee = require('../models/Employee');

const addEmployee = async (req, res) => {
  try {
    const { name, email, department, skills, performanceScore, experience } = req.body;

    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ message: 'Employee with this email already exists' });
    }

    if (performanceScore === undefined) {
      return res.status(400).json({ message: 'Performance score is required' });
    }

    const newEmployee = await Employee.create({
      name,
      email,
      department,
      skills,
      performanceScore,
      experience,
    });

    res.status(201).json({ message: 'Employee stored successfully', employee: newEmployee });
  } catch (error) {
    if (error.name === 'ValidationError') {
      res.status(400).json({ message: 'Validation error', error: error.message });
    } else {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
};

const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const searchEmployee = async (req, res) => {
  try {
    const { department } = req.query;
    
    let query = {};
    if (department) {
      query.department = { $regex: new RegExp(department, 'i') }; // Case-insensitive search
    }
    
    const employees = await Employee.find(query);
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { addEmployee, getEmployees, searchEmployee };
