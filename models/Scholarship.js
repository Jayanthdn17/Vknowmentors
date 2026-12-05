
const mongoose = require("mongoose");

const scholarshipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    provider: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    categories: [{
      type: String,
      enum: ["GM", "OBC", "SC", "ST", "Minority"]
    }],

    maxIncome: {
      type: Number,
      default: 0
    },

    minMarks: {
      type: Number,
      default: 0
    },

    special: {
      type: String,
      enum: ["all", "female", "minority"],
      default: "all"
    },

    amount: {
      type: String,
      default: "Not specified"
    },

    deadline: {
      type: Date,
      default: null
    },

    applicationUrl: {
      type: String,
      default: ""
    },

    academicYear: {
  type: String,
  default: "2026-27"
},

courseLevel: {
  type: [String],
  default: ["UG"]
},

eligibleCourses: {
  type: [String],
  default: []
},

gender: {
  type: String,
  enum: ["all", "female", "male"],
  default: "all"
},

disabilityRequired: {
  type: Boolean,
  default: false
},

eligibilityDetails: {
  type: String,
  default: ""
},

officialSource: {
  type: String,
  default: ""
},

verifiedAt: {
  type: Date,
  default: null
},

 documents: {
  type: [String],
  default: []
},   

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft"
    }
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.Scholarship ||
  mongoose.model("Scholarship", scholarshipSchema);
