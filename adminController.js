const User = require("../models/User");
const Task = require("../models/Task");

exports.getAllUsers = async (req, res) => {
  try {

    const users = await User.find().select("-password");

    const result = [];

    for (const user of users) {

      const tasks = await Task.find({ user: user._id });

      result.push({
        ...user.toObject(),
        tasks
      });

    }

    res.json(result);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });

  }
};