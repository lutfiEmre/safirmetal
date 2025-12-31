const express = require('express');
const ContactMessage = require('../models/ContactMessage');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Mesaj gönder (herkese açık)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !phone || !message) {
      return res.status(400).json({ error: 'Tüm alanlar gereklidir.' });
    }

    const contactMessage = await ContactMessage.create({
      name,
      email,
      phone,
      message
    });

    res.json({
      success: true,
      message: 'Mesajınız başarıyla gönderildi',
      data: contactMessage
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Tüm mesajları getir (koruma altında)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mesaj detayını getir
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ error: 'Mesaj bulunamadı' });
    }
    
    // Okundu olarak işaretle
    if (!message.read) {
      message.read = true;
      await message.save();
    }
    
    res.json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mesajı okundu olarak işaretle
router.put('/:id/read', authMiddleware, async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { new: true }
    );
    if (!message) {
      return res.status(404).json({ error: 'Mesaj bulunamadı' });
    }
    res.json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mesajı yanıtlandı olarak işaretle
router.put('/:id/replied', authMiddleware, async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { replied: true },
      { new: true }
    );
    if (!message) {
      return res.status(404).json({ error: 'Mesaj bulunamadı' });
    }
    res.json(message);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mesajı sil
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({ error: 'Mesaj bulunamadı' });
    }
    res.json({ success: true, message: 'Mesaj silindi' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Okunmamış mesaj sayısı
router.get('/unread/count', authMiddleware, async (req, res) => {
  try {
    const count = await ContactMessage.countDocuments({ read: false });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;





