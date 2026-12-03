const Activity = require("../models/activity.model");

const recordActivity = async (activity) => {
  try {
    await Activity.create(activity);
  } catch (error) {
    console.error("[Activity] Failed to record activity:", error);
  }
};

module.exports = recordActivity;
