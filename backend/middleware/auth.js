const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Basit JWT doğrulama middleware'i.
 * Authorization header'ındaki Bearer token'ı doğrular ve kullanıcıyı req.user'a ekler.
 */
module.exports = async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Yetkisiz erişim: token bulunamadı' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'pentasan-secret-key-2025-change-in-production');

    const user = await User.findById(decoded.id).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'Kullanıcı bulunamadı' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware hatası:', error);
    return res.status(401).json({ message: 'Yetkisiz erişim' });
  }
};

