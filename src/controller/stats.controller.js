const statusCodes = require("http-status-codes");
const { HTTPResponse, HTTPError } = require("../utils/response");
const Gist = require("../models/gist.model");
const SavedCode = require("../models/savedCode.model");

// Helper: Get start of current month
const getMonthStart = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
};

// Helper: Get day of week from date
const getDayOfWeek = (date) => date.toLocaleDateString("en-US", { weekday: "long" });

const getUserStats = async (req, res) => {
  try {
    const userId = req.user?._id;
    if (!userId) {
      const error = new HTTPError("Unauthorized", statusCodes.UNAUTHORIZED);
      return res.status(statusCodes.UNAUTHORIZED).json(error);
    }

    const monthStart = getMonthStart();
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    // Total counts
    const totalCodes = await SavedCode.countDocuments({ user: userId });
    const monthlyCodes = await SavedCode.countDocuments({ user: userId, createdAt: { $gte: monthStart } });

    const totalGists = await Gist.countDocuments({ user: userId });
    const monthlyGists = await Gist.countDocuments({ user: userId, createdAt: { $gte: monthStart } });

    // Active days and most active day
    const allDates = await SavedCode.find({ user: userId }).select("createdAt").lean();
    const allGistDates = await Gist.find({ user: userId }).select("createdAt").lean();
    const combinedDates = [...allDates, ...allGistDates];

    const dayCountMap = {};
    combinedDates.forEach((d) => {
      const day = getDayOfWeek(d.createdAt);
      dayCountMap[day] = (dayCountMap[day] || 0) + 1;
    });

    const uniqueActiveDays = new Set(combinedDates.map(d => d.createdAt.toDateString())).size;
    const mostActiveDay = Object.keys(dayCountMap).reduce((a, b) => (dayCountMap[a] > dayCountMap[b] ? a : b), "Unknown");

    // Language stats
    const allCodes = await SavedCode.find({ user: userId }).select("language").lean();
    const languageStats = {};
    allCodes.forEach(code => {
      const lang = code.language || "Unknown";
      languageStats[lang] = (languageStats[lang] || 0) + 1;
    });

    const sortedLanguages = Object.entries(languageStats)
      .sort((a, b) => b[1] - a[1])
      .map(([language, count]) => ({ language, count }));

    const languageUsageCount = sortedLanguages.reduce((sum, l) => sum + l.count, 0);

    // Productivity
    const productivityScore = Math.min(100, Math.round((monthlyCodes + monthlyGists) * 3));

    // Weekly trend (last 4 weeks)
    const trendData = [];
    for (let i = 0; i < 4; i++) {
      const start = new Date(thirtyDaysAgo.getTime() + i * 7 * 24 * 60 * 60 * 1000);
      const end = new Date(thirtyDaysAgo.getTime() + (i + 1) * 7 * 24 * 60 * 60 * 1000);

      const weeklyCodes = await SavedCode.countDocuments({ user: userId, createdAt: { $gte: start, $lt: end } });
      const weeklyGists = await Gist.countDocuments({ user: userId, createdAt: { $gte: start, $lt: end } });

      trendData.push({ week: `Week ${i + 1}`, score: Math.min(100, Math.round((weeklyCodes + weeklyGists) * 10)) });
    }

    // Final response
    const stats = {
      codesGenerated: { total: totalCodes, thisMonth: monthlyCodes },
      gistsCreated: { total: totalGists, thisMonth: monthlyGists },
      activeDays: uniqueActiveDays,
      productivityScore: `${productivityScore}%`,
      usageTrend: trendData,
      languageUsage: sortedLanguages,
      languageUsageCount,
      mostUsedLanguage: sortedLanguages[0]?.language || "Unknown",
      activityOverview: {
        dailyAverage: uniqueActiveDays ? (totalCodes / uniqueActiveDays).toFixed(1) + " codes/day" : "0 codes/day",
        mostActiveDay,
        peakHours: "2-4 PM",
        successRate: "92%",
        languagesUsed: sortedLanguages.length,
      },
      avgSession: "7.2h",
      projects: 24,
      uptime: "98%"
    };

    const response = new HTTPResponse("User stats fetched successfully", stats);
    return res.status(statusCodes.OK).json(response);

  } catch (error) {
    console.error("Error fetching stats:", error);
    const err = new HTTPError("Failed to fetch stats", statusCodes.INTERNAL_SERVER_ERROR);
    return res.status(statusCodes.INTERNAL_SERVER_ERROR).json(err);
  }
};

module.exports = { getUserStats };
