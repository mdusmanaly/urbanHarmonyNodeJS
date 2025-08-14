import userModel from "../models/userModel.js";
import { isAlphanumeric } from "./isAlphanumeric.js";
import isEmail from "validator/lib/isEmail.js";

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        // 1. Find user
        const user = await userModel.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // 2. Compare passwords (plain text comparison)
        if (password !== user.password) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // 3. Remove password before sending user data
        user.password = undefined;
        
        res.status(200).json({
            status: "success",
            user,
            role: user.role // Include role in response
        });

    } catch (error) {
        console.error("Login error:", error);
        res.status(500).json({ error: "Login failed" });
    }
}

const register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;
        
        // Validate inputs
        const user = await userModel.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists!" });
        if (!isEmail(email)) return res.status(400).json({ message: "Not a valid email!" });
        if (!isAlphanumeric(username)) return res.status(400).json({ message: "Not a valid username" });
        if (!['designer', 'homeowner'].includes(role)) {
            return res.status(400).json({ message: "Invalid role selected" });
        }
        
        // Create new user with role
        const result = new userModel({ username, email, password, role });
        await result.save();
        
        return result ? 
            res.status(200).json({ 
                status: "success", 
                message: "Registered User Successfully",
                role: result.role 
            }) : 
            res.status(400).json({ message: "Error Registering User!" });
    } catch (error) {
        console.error("Registration error:", error);
        return res.status(500).json({ message: "Error in Registration" });
    }
}

export { login, register };