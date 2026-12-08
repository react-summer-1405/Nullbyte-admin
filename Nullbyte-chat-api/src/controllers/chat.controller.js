const knowledge = require("../config/knowledge");
const { findBestMatch } = require("../services/questionMatcher");

const sendMessage = async (req, res, next) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "متن پیام الزامی است.",
      });
    }

    const matchedItem = findBestMatch(message, knowledge);

    console.log("Received message:", message);
    console.log("Matched item:", matchedItem);

    const reply = matchedItem
      ? matchedItem.response
      : "متأسفم، هنوز پاسخ این سؤال رو در اطلاعاتم ندارم. می‌تونی سؤالت رو کمی متفاوت مطرح کنی؟";

    res.status(200).json({
      success: true,
      reply,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { sendMessage };