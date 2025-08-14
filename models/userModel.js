import {Schema, model} from "mongoose";

const userSchema = new Schema({
    username: {
        type: String,
        minlength: 6,
        maxlength: 12,
        required: true
    },
    email: {
        type: String,
        unique: true,
        required: true,
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['designer', 'homeowner'],
        required: true
    },
    image: {
        type: String,
        default: "../assets/images/default.png"
    },
    address: {
        type: String,
    },
    country: {
        type: String
    },
    phoneNumber: {
        type: String,
        maxlength: 15
    }
});

userSchema.methods.comparePassword = async function(candidatePassword) {
    return candidatePassword === this.password;
};

const userModel = model("User", userSchema);
export default userModel;