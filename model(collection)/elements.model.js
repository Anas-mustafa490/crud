const { default: mongoose } = require("mongoose");

const elementSchema = new mongoose.Schema({
    moleculeName: {
        type: String,
        required: true
    },
    atomicNumber: {
        type: Number,
        required: true
    },
    groupType: {
        type: String,
        required: true
    },
    //characteristics : array; can keep objects as well
},
    {
        timestamps: true
    }
)

module.exports = mongoose.model("element", elementSchema)

