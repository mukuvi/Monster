import { registerModel } from "../models/registerModel.js";
import validator from "validator";

import bcrypt from "bcrypt";
export const loginController = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!validator.isEmail(email)) {
      return res.status(400).json({ error: "Invalid email format." });
    }

    const user = await registerModel.findOne({ email });

    if (!user) {
      return res
        .status(404)
        .json({ error: "No account found with this email." });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: "Incorrect password." });
    }

    const { _id, username, email: userEmail } = user;
    res.json({ _id, username, email: userEmail });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json("Internal Server Error");
  }
};

export const registerController = async (req, res) => {
  let { username, email, password } = req.body;
  username = username?.trim();
  email = email?.trim();
  password = password?.trim();
  if (
    !/^[\w-]{1,20}$/.test(username) ||
    !validator.isEmail(email, {
      allow_utf8_local_part: false,
      require_tld: true,
    }) ||
    password.length < 6
  )
    return res.status(400).json({ error: "Invalid input." });
  if (username.length < 4 || username.length > 10) {
    return res
      .status(400)
      .json({ error: "Username must be between 4 to 10 characters" });
  }
  const lowerEmail = email.toLowerCase();
  if (
    !(lowerEmail.endsWith("@gmail.com") || lowerEmail.endsWith("@yahoo.com"))
  ) {
    return res
      .status(400)
      .json({ error: "Only Gmail and Yahoo email addresses are allowed." });
  }
  try {
    const existingUser = await registerModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "Email already in use." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const registeredUser = await registerModel.create({
      username,
      email,
      password: hashedPassword,
    });

    const user = registeredUser.toObject();
    delete user.password;

    res.json(user);
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json("Error registering user");
  }
};
