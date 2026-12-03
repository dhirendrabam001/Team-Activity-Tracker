const Activity = require("../models/activity.model");

const activityTypes = [
  "CREATED",
  "STATUS",
  "DONE",
  "UPDATED",
  "PROJECT",
  "DELETED",
];

const getActivities = async (req, res, next) => {
  try {
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 100);
    const filter = { actor: req.user._id };

    if (req.query.type) {
      if (!activityTypes.includes(req.query.type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid activity type",
        });
      }

      filter.type = req.query.type;
    }

    const [activities, totalActivities] = await Promise.all([
      Activity.find(filter)
        .populate("actor", "name")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Activity.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      data: activities,
      pagination: {
        currentPage: page,
        limit,
        totalActivities,
        totalPages: Math.ceil(totalActivities / limit),
      },
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = { getActivities };
