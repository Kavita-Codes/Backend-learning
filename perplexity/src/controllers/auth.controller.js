import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { sendEmail } from "../services/mail.service.js";

export async function register(req, res) {

  try {

    const { username, email, password } = req.body;

    // Debug (temporary)
    console.log("Incoming data:", username, email);

    // Check if user already exists
    const existingUser = await userModel.findOne({
      $or: [{ email }, { username }]
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: existingUser.email === email
          ? "Email already registered"
          : "Username already taken"
      });
    }

    // Create new user
    const newUser = new userModel({
      username,
      email,
      password
    });

    await newUser.save();

    // Send welcome email
    await sendEmail(
      email,
      "Welcome to Perplexity",
      `<h1>Welcome, ${username}!</h1>
       <p>Thank you for registering at Perplexity.
       We're excited to have you on board.</p>`,
      "Welcome to Perplexity"
    );

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email
      }
    });

  } catch (error) {

    console.error("Register error:", error);

    res.status(500).json({
      success: false,
      message: "Server error"
    });

  }

}