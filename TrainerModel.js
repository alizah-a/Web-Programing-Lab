TrainerModel = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true 
    },
    Specialization: {
        type: String,
        enum: ["yoga", "cardio", "strenght", "pilates", "crossfit"]
    },
    ExperinceYear: {
        type: Number,
        min: 1 
    },
    HourlyRate: {
        type: Number,
        required: true,
        min: 10
    },
    Available: {
        type: Boolean,
        default: true 
    },
    Certifications: {
        type: String
    }

})