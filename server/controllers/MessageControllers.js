const Message = require("../models/Message");

const contact = async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Fields cannot be empty" });
  }

  try {
    await Message.create({ name, email, message });
    res.status(201).json({ success: "Saved" });
  } catch (error) {
    console.error('[Message] Contact error:', error.message);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  contact
};
