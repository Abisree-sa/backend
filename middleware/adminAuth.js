const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = async (req, res, next) => {
  const token = req.header("Authorization")?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ msg: "Access denied" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.user.id);
    
    if (!user || user.role !== 'admin') {
      return res.status(403).json({ msg: "Admin access required" });
    }
    
    req.user = decoded.user;
    next();
  } catch {
    res.status(400).json({ msg: "Invalid token" });
  }
};