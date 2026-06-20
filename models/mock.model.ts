import mongoose, {Schema, model, models} from "mongoose";

const mockTestSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    description: {
        type: String,
        required: true, 
    }, 
    review: [
        // about
        //rating
    ],
    topics: [String],
    duration: {
        type: Number, // in minutes
        required: true,
    },
    lifetime:{
        type: Number, // in days
        required: true,
        default: 30,
    },
    level: {
        type: String,
        enum: ["beginner", "intermediate", "advanced"],
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
//two refencence on the same attribute
createdBy: {
  type: mongoose.Schema.Types.ObjectId,
  required: true,
  refPath: "createdByModel",
},
createdByModel: {
  type: String,
  required: true,
  enum: ["User", "Organization"],
},
}, {
    timestamps: true,
})

const MockTest = models.MockTest || model("MockTest", mockTestSchema);

export default MockTest;