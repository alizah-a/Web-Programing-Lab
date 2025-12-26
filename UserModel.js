const mongoose = require("mongoose");

UserModel = new mongoose.Schema({
    name: {
        type: String,
        required: true 
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        min: 16,
        max: 100
    },
    MemberShip_Type: {
        type: String,
        enum: ["basic", "premium", "elite"],
        default: "basic"
    },
    JoinDate: {
        type: Date,
        default: Date.now
    },
    Active: {
        type: Boolean,
        default: true
    }
})

User = require(UserModel);