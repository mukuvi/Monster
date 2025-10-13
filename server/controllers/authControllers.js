import { registerModel } from "../models/registerModel.js";
export const loginController = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await registerModel.findOne({ email });

    if (user) {
      if (user.password === password) {
        res.json("Success");
      } else {
        res.json("Incorrect Password");
      }
    } else {
      res.json("No record existing");
    }
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json("Internal Server Error");
  }
};

export const registerController = async (req, res) => {
  try {
    const registeredUser = await registerModel.create(req.body);
    res.json(registeredUser);
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json("Error registering user");
  }
};
