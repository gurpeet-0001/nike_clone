import User from "../models/userModel.js";



export const createUser = async (req, res) => {
  try {
    const { Username, Email, PhoneNumber, Password } = req.body;

    if (!Username || !Email || !Password) {
      return res.status(400).json({ message: "Username, Email, and Password are required" });
    }

    const existing = await User.findOne({ Email });
    if (existing) {
      return res.status(400).json({ message: "Email is already registered" });
    }

    const user = await User.create({
      Username,
      Email,
      PhoneNumber,
      Password,
      userType: Email === "admin@gmail.com" ? "admin" : "user",
    });

  

    res.status(201).json({
      userId: user._id,
    });
  } catch (error) {
    console.log('====================================');
    console.log(error);
    console.log('====================================');
    res.status(400).json({ message: error.message });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await User.find().select("-Password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)

    if (!user)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json(user);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const updateUser = async (req, res) => {
  try {
    const { Username, Email, PhoneNumber, Password } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { Username, Email, PhoneNumber},
      { new: true }
    ).select("-Password");

    if (!updatedUser)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json(updatedUser);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};



export const deleteUser = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser)
      return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "User deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const loginUser = async (req, res) => {
  const { Email, Password } = req.body;

  if (!Email || !Password) {
    return res.status(400).json({ message: "Email and Password are required" });
  }

  const user = await User.findOne({ Email });

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.Password !== Password) {
    return res.status(401).json({ message: "Invalid password" });
  }

  res.status(200).json({
    message: "Login successful",
    userId: {
      id: user._id,
      type: user.userType,
    },
  });
};
export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.Password !== oldPassword) {
      return res.status(401).json({ message: "Old password incorrect" });
    }

    user.Password = newPassword;
    await user.save();

    res.status(200).json({ message: "Password changed successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};