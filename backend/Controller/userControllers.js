const userModel = require("../Model/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sendOtp = require("../service/sendOTP");

const createUser = async (req, res) => {
  // 1. Check incoming data
  //   console.log(req.body);

  // 2. Destructure the incoming data
  const { firstName, lastName, email, password, phone } = req.body;

  // 3. Check if the data is valid
  if (!firstName || !lastName || !email || !password || !phone) {
    return res.json({
      success: false,
      message: "Please enter all fields !",
    });
  }

  try {
    // 5. Check if the user is already register
    const existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      return res.json({
        success: false,
        message: "User Already Exists!",
      });
    }

    // Hashing /Encryption of the password
    const randomSalt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, randomSalt);

    // 6. Create a new user
    const newUser = new userModel({
      //Database fields : Client's value
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: hashedPassword,
      phone: phone,
    });
    await newUser.save();
    res.json({
      "success ": true,
      message: "User created successfully",
    });
  } catch (error) {
    // console.log(error);
    res.json({
      success: false,
      message: "Internal server error !",
    });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.json({
      success: false,
      message: "please enter all fields!",
    });
  }

  try {
    const user = await userModel.findOne({ email: email });

    //found data: firstname , lastname, password, email

    //not found(error messgae)
    if (!user) {
      return res.json({
        success: false,
        message: "User does not exists!",
      });
    }

    //compare password(bcrypt)
    const isValidPassword = await bcrypt.compare(password, user.password);

    //not valid password(error)
    if (!isValidPassword) {
      return res.json({
        success: false,
        message: "Password doesnot matched!",
      });
    }
    // token (generate with user data + key)
    const token = await jwt.sign(
      { id: user._id, isAdmin: user.isAdmin },
      process.env.JWT_SECRET
    );

    //response (token, user data)
    res.json({
      success: true,
      message: "User Loggedin successfully",
      token: token,
      userData: user,
    });
  } catch (error) {
    console.log(error);
    res.json({
      success: false,
      message: "Internal server error !",
    });
  }
};

const forgotPassword = async (req, res) => {
  //   console.log(req.body);
  const { phone } = req.body;

  if (!phone) {
    return res.status(400).json({
      success: false,
      message: "Provide your Phone number",
    });
  }
  try {
    //finding user
    const user = await userModel.findOne({ phone: phone });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found",
      });
    }
    // generate random 6 digit  OTP
    const otp = Math.floor(100000 + Math.random() * 900000);

    // generate expiry date
    const expiryDate = Date.now() + 360000;

    // save to database for verification
    user.resetPasswordOTP = otp;
    user.resetPasswordExpires = expiryDate;
    await user.save();

    // send to register phone number
    const isSent = await sendOtp(phone, otp);
    if (!isSent) {
      return res.status(400).json({
        success: false,
        message: "Error sending otp code!",
      });
    }
    // if success
    res.status(200).json({
      success: true,
      message: "OTP SEnd Successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
// verify otp ans set new password
const verifyOtpAndSetPassword = async (req, res) => {
  //get data
  const { phone, otp, newPassword } = req.body;
  if (!phone || !otp || !newPassword) {
    return res.status(400).json({
      success: false,
      message: "Required fields are missing",
    });
  }
  try {
    const user = await userModel.findOne({ phone: phone });

    // verify otp
    if (user.resetPasswordOTP != otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP!",
      });
    }
    if (user.resetPasswordExpires < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP Expired !",
      });
    }
    // password hash
    // Hashing /Encryption of the password
    const randomSalt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, randomSalt);

    //update to database
    user.password = hashedPassword;
    await user.save();

    // response
    return res.status(200).json({
      success: true,
      message: " OTP varified and Password updated successfully!",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server Error!",
    });
  }
};

const allUsers = async (req, res) => {
  try {
    console.log("userid all Users", req.userId);

    const allUsers = await userModel.find();

    res.json({
      message: "All User ",
      data: allUsers,
      success: true,
      error: false,
    });
  } catch (err) {
    res.status(400).json({
      message: err.message || err,
      error: true,
      success: false,
    });
  }
};

module.exports = {
  createUser,
  loginUser,
  forgotPassword,
  verifyOtpAndSetPassword,
  allUsers,
};
