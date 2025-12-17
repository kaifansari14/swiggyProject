import mongoose from "mongoose";

let userSchema = new mongoose.Schema(
    {
        fullName: {
            type:String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            trim: true,
        },
        phone: {
            type: String,
            required: true,
        },
        password: {
            type: String,
            required: true,
            trim: true,
        },
        age: {
            type:Number,
            required: true,
        },
        gender: {
            type: String,
            required: true,
            trim: true,
            enum: ["male", "female", "others"]
        },
        isVerified: {
            type: Boolean,
            default:false,
        },
        isVerifyToken: {
            type:String,
            default :null,
            trim: true,
        },
        userId: {
            type: Number,
            required: true,
            min: 1,
            max: 10000
        }
    },
    {
        timestamps: true
    })

    const userModel = mongoose.model("users", userSchema)

    export default userModel
