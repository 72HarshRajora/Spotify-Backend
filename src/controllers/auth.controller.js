import userModel from "../db/models/user.model.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const registerUser = async (req, res) => {
    const { username, email, password, role = "user" } = req.body;

    const isUserExist = await userModel.findOne({
        $or: [{ username }, { email }]
    })

    if (isUserExist) {
        return res.status(409).json({
            message: "User already exists"
        });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hash,
        role
    })

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    res.cookie("token", token);

    res.status(201).json({
        message: "User registered successfully.",
        user: {
            username: user.username,
            email: user.email,
            role: user.role
        }
    })
}

const loginUser = async (req, res) => {
    const { username, email, password } = req.body

    const user = await userModel.findOne({
        $or: [{username}, {email}]
    })

    if(!user){
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }

    const isCorrectPass = await bcrypt.compare(password, user.password);

    if (!isCorrectPass) {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(200).json({
        message: "User login successfully.",
        user: {
            username: user.username,
            email: user.email,
            role: user.role
        }
    })
}

const logoutUser = (req, res) => {
    res.clearCookie("token")
    res.status(200).json({message: "User logged out successfully."})
}

export { registerUser, loginUser, logoutUser }
