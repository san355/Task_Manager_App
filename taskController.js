const Task = require("../models/Task");

exports.getTasks = async (req, res) => {
try {
        const search = req.query.search || "";
        const status = req.query.status || "";
        let query = {
        user: req.user.id
        };
        if (search) {
            query.$or = [
            { username: { $regex: search, $options: "i" } },
            { title: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } }
            
            ];
        }

        if (status) {
        query.status = status;
        }
        const tasks = await Task.find(query).sort({
        createdAt: -1
        });
        res.json(tasks);
    }
    catch (err) {

        res.status(500).json({
        message: err.message
        });
    }
};

exports.getTask = async (req, res) => {
    const task = await Task.findById(req.params.id);
    res.json(task);
};

exports.addTask = async (req, res) => {
    try {
        const { title, description ,username} = req.body;
        if (!title || !description || !username) {
            return res.status(400).json({
            message: "Title, Description, and Username required"
            });
        }
        const task = await Task.create({
            title,
            description,
            username,
            status: "Pending",
            user: req.user.id
        });
        res.status(201).json(task);
        }
     catch (err) {
        res.status(500).json({
        message: err.message
        });
    }
};

exports.updateTask = async (req, res) => {
    const task = await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new: true}
    );
    res.json(task);
};

exports.deleteTask = async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({
    message: "Task Deleted Successfully"
    });
};
