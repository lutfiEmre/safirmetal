const express = require('express');
const SiteContent = require('../models/SiteContent');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Tüm route'ları korumalı yap
router.use(authMiddleware);

// Tüm site içeriklerini getir
router.get('/content', async (req, res) => {
  try {
    const contents = await SiteContent.find().sort({ createdAt: -1 });
    res.json(contents);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Belirli bir içeriği getir
router.get('/content/:key', async (req, res) => {
  try {
    const content = await SiteContent.findOne({ key: req.params.key });
    if (!content) {
      return res.status(404).json({ error: 'İçerik bulunamadı' });
    }
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Site içeriği ekle/güncelle
router.post('/content', async (req, res) => {
  try {
    const { key, value, type, description } = req.body;
    
    if (!key) {
      return res.status(400).json({ error: 'Key gerekli' });
    }
    
    const content = await SiteContent.findOneAndUpdate(
      { key },
      { value, type: type || 'text', description: description || '' },
      { upsert: true, new: true }
    );
    
    res.json({
      success: true,
      content: content,
      message: 'İçerik kaydedildi'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Site içeriği güncelle
router.put('/content/:key', async (req, res) => {
  try {
    const { value, type, description } = req.body;
    
    const content = await SiteContent.findOneAndUpdate(
      { key: req.params.key },
      { value, type, description },
      { new: true }
    );
    
    if (!content) {
      return res.status(404).json({ error: 'İçerik bulunamadı' });
    }
    
    res.json({
      success: true,
      content: content,
      message: 'İçerik güncellendi'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Site içeriği sil
router.delete('/content/:key', async (req, res) => {
  try {
    const content = await SiteContent.findOneAndDelete({ key: req.params.key });
    if (!content) {
      return res.status(404).json({ error: 'İçerik bulunamadı' });
    }
    res.json({ success: true, message: 'İçerik silindi' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

