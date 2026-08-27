const express = require("express");
const router = express.Router();

const { 
    createEmployee,
    getEmployeeById,
    getEmployeesPaginated,
    updateEmployee,
    deleteEmployee,
    getDashboardStats,
} = require("../controllers/employee.controller");



router.post('/', createEmployee);
router.get('/stats', getDashboardStats);
router.get('/paginated', getEmployeesPaginated);
router.get('/:id', getEmployeeById);
router.put('/:id', updateEmployee);
router.delete("/:id", deleteEmployee);


module.exports = router;