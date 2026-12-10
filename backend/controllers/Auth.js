const user = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const sendAuthResponse = (User, res, message) => {
  const payload = {
    email: User.email,
    id: User._id,
    name: User.name,
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: "3d",
  });

  const userObj = User.toObject();
  userObj.token = token;
  userObj.password = undefined;
  delete userObj.password;

  const options = {
    expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    httpOnly: true,
    sameSite: "lax",
  };

  return res
    .cookie("token", token, options)
    .cookie("role", userObj.role, options)
    .status(200)
    .json({
      success: true,
      token: token,
      user: userObj,
      role: userObj.role,
      message: message,
    });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Please Enter Email",
      });
    }
    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Please Enter Password",
      });
    }

    let User = await user.findOne({ email });

    if (!User) {
      return res.status(404).json({
        success: false,
        message: "User Does Not Exist Please Signup",
      });
    }

    const isMatch = await bcrypt.compare(password, User.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Incorrect Password",
      });
    }

    return sendAuthResponse(User, res, "Login successful");
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
    return;
  }
};

exports.signup = async (req, res) => {
  try {
    const { name, email, password, contactNo, role } = req.body;

    // 1. Required fields
    if (!name || !email || !password || !contactNo) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // 2. Phone validation
    if (!/^\d{10}$/.test(contactNo)) {
      return res.status(400).json({
        success: false,
        message: "Phone number must be 10 digits",
      });
    }

    // 3. Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format",
      });
    }

    // 4. Check existing user
    const existingUser = await user.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    // 5. Password validation
    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be 8+ chars with uppercase, lowercase, number & special char",
      });
    }

    // 6. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 7. Create user

    const newUser = await user.create({
      name,
      email,
      password: hashedPassword,
      contactNo,
      role,
    });

    return sendAuthResponse(newUser, res, "Signup successful");
  } catch (error) {
    console.error("Signup Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

exports.logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // true in production
    });

    res.clearCookie("role", {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Logout failed, Internal Server Error",
    });
  }
};

exports.onboarding = async (req, res) => {
  try {
    console.log(req.user.id, "here in onboarding");

    const userId = req.user.id;
    console.log(userId, "here id");

    const age = req.body.age;
    const gender = req.body.gender;
    const height = req.body.height;
    const weight = req.body.weight;

    let bmr;

    if (gender === "Male") {
      bmr = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
    } else if (gender === "Female") {
      bmr = 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;
    }

    const toUpdate = {
      age: req.body.age,
      gender: req.body.gender,
      height: req.body.height,
      weight: req.body.weight,
      targetWeight: req.body.targetWeight,
      goal: req.body.goal,
      activityLevel: req.body.activityLevel,
      dietPreference: req.body.dietPreference,
      allergy: req.body.allergy,
      disease: req.body.disease,
      BMR: bmr,
    };

    const resp = await user
      .findOneAndUpdate({ _id: userId }, toUpdate, { new: true })
      .select("-password -__v");

    console.log(resp, "resp");

    return res.status(200).json({
      success: true,
      user: resp,
      message: "Profile updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Onboarding failed, Internal Server Error",
    });
  }
};
