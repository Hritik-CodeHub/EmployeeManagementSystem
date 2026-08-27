const mongoose = require("mongoose")
 const employeeSchema = new mongoose.Schema(
    {
     name: {
        type:String,
        required: true,
        trim: true
     },
      email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
      },
      phone: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
      gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true
    },
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Team"
    },
    isActive: {
      type: Boolean,
      default: true
    }
 },
 {
    timestamps: true
  },

);


// Index for search optimization
employeeSchema.index({
  name: "text",
  email: "text",
  phone: "text"
});

module.exports = mongoose.model("Employee", employeeSchema);