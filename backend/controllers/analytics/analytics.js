const Project = require("../../models/project/project");
const Task = require("../../models/task/task");
const User = require("../../models/user/user");

exports.projectStatusStats = async (req, res) => {
  try {
    const stats = await Project.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.taskStatusStats = async (req, res) => {
  try {
    const stats = await Task.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.resolvedTicketsPerUser = async (req, res) => {
  try {
    const stats = await Task.aggregate([
      { $match: { status: "resolved" } },
      {
        $group: {
          _id: "$assignedTo",
          resolvedCount: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },
      {
        $project: {
          _id: 0,
          userId: "$user._id",
          name: "$user.name",
          email: "$user.email",
          resolvedCount: 1,
        },
      },
    ]);

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.moderatorPerformance = async (req, res) => {
  try {
    const moderatorId = req.user._id;

    const stats = await Task.aggregate([
      { $match: { createdBy: moderatorId } },
      {
        $group: {
          _id: "$status",
          total: { $sum: 1 },
        },
      },
    ]);

    res.json({
      moderator: moderatorId,
      taskOverview: stats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
