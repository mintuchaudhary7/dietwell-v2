const user = require("../models/User");

exports.profile = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log(userId);

    const User = await user.findById(userId).select("-password");

    if (!User) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: User,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error,
      message: "Internal Server Error",
    });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    console.log(req.user.id, "req bodi iiii");
    const userId = req.user.id;
    console.log(userId, "iddddd");

    const gender = req?.body?.gender;
    const weight = req?.body?.weight;
    const height = req?.body?.height;
    const age = req?.body?.age;

    let bmr;

    if (gender === "Male") {
      bmr = 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
    } else if (gender === "Female") {
      bmr = 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;
    }

    // console.log(req.body.goal, "khdg");

    const toUpdate = {
      name: req.body.name,
      age: req.body.age,
      gender: req.body.gender,
      weight: req.body.weight,
      targetWeight: req.body.targetWeight,
      height: req.body.height,
      activityLevel: req.body.activityLevel,
      dietPreference: req.body.dietPreference,
      allergy: req.body.allergy,
      contactNo: req.body.contactNo,
      disease: req.body.disease,
      goal: req.body.goal,
      BMR: bmr,
    };

     console.log(toUpdate, "tooo");

    const resp = await user.updateOne({ _id: userId }, toUpdate);
    console.log(resp, ";xkf;jn")

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error,
      message: "Internal Server Error",
    });
  }
};
