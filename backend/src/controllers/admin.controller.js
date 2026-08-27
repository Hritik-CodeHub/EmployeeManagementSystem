const Admin = require("../models/admin.model");

// Create Admin
exports.createAdmin = async (req, res) => {
    try {

        const admin = await Admin.create(req.body);

        const { name, email, password } = await Admin.create(req.body);
        if (!name || !email || !password) {
            return res.status(400).jason({ message: 'missing_fields' });
        }

        const isEmailExist = await Admin.findOne({ email: email.toLowerCase() })
        if (isEmailExist) {
            return res.status(400).jason({ message: 'email already regstered' });
        }
        res.status(201).json({
            success: true,
            data: admin
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Login Admin (basic)
exports.loginAdmin = async (req, res) => {
    const { email, password } = req.body;

    try {
        const admin = await Admin.findOne({ email, password });
        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials"
            });
        }

        res.json({
            success: true,
            message: "Login successful",
            data: admin
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
