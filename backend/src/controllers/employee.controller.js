const Employee = require("../models/employee.model");

// Add Employee
const createEmployee = async (req, res) => {
  try {
    const { name, email, phone, gender, team } = req.body;

    if (!name || !email || !phone || !gender) {
      return res.status(400).json({ message: 'missing_fields' });
    }

    const isEmailExist = await Employee.findOne({ email: email.toLowerCase() });
    if (isEmailExist) {
      return res.status(400).json({ message: 'email already registered' });
    }

    const employee = await Employee.create({
      name,
      email: email.toLowerCase(),
      phone,
      gender: gender.toLowerCase(),
      team,
    });
    res.status(201).json({ success: true, data: employee });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

//  Get Employees (Search. Filter, Infinite Scroll)
const getEmployeesPaginated = async (req, res) => {
  const { search, gender, page = 1, limit = 10 } = req.query;

  let query = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { phone: { $regex: search, $options: 'i' } }
    ];
  }

  if (gender) {
    query.gender = gender.toLowerCase();
  }

  try {
    const employees = await Employee.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 })
      .populate("team");

    const total = await Employee.countDocuments(query);
    const hasMore = (page * limit) < total;

    res.json({
      success: true,
      total,
      page: Number(page),
      hasMore,
      data: employees
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Employee by ID
const getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate("team");
    if (!employee) {
      return res.status(404).json({ success: false, message: "Not found" });
    }
    res.json({ success: true, data: employee });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update Employee
const updateEmployee = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (updateData.email) {
      updateData.email = updateData.email.toLowerCase();
    }
    if (updateData.gender) {
      updateData.gender = updateData.gender.toLowerCase();
    }

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate("team");

    if (!employee) {
      return res.status(404).json({ success: false, message: "Employee not found" });
    }

    res.json({ success: true, data: employee });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

//  Delete Employee
const deleteEmployee = async (req, res) => {
  try {
    await Employee.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Employee deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Dashboard Stats
const getDashboardStats = async (req, res) => {
  try {
    const stats = await Employee.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          male: {
            $sum: {
              $cond: [{ $eq: ["$gender", "male"] }, 1, 0]
            }
          },
          female: {
            $sum: {
              $cond: [{ $eq: ["$gender", "female"] }, 1, 0]
            }
          }
        }
      }
    ]);

    // If no employees exist
    const result = stats[0] || { total: 0, male: 0, female: 0 };

    res.json({
      success: true,
      data: {
        total: result.total,
        male: result.male,
        female: result.female
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};




module.exports = {
  createEmployee,
  getEmployeeById,
  getEmployeesPaginated,
  updateEmployee,
  deleteEmployee,
  getDashboardStats,

}