const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      // Sequelize syntax - uses "where"
      req.user = await User.findOne({ where: { id: decoded.id } });
      next();
    } catch (error) {
      return res.status(401).json({ message: '❌ Not authorized, token invalid' });
    }
  }
  if (!token) {
    return res.status(401).json({ message: '❌ Not authorized, no token' });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `❌ Role '${req.user.role}' is not allowed`
      });
    }
    next();
  };
};

module.exports = { protect, authorize };