const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const SiteContent = require('../models/SiteContent');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// GET list hariç tüm route'ları korumalı yap
router.use((req, res, next) => {
  if (req.method === 'GET' && req.path === '/list') {
    return next(); // List endpoint'i herkese açık
  }
  authMiddleware(req, res, next);
});

// Uploads klasörünü oluştur
const uploadsDir = path.join(__dirname, '../uploads/images');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp|avif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Sadece görsel dosyaları yüklenebilir! (JPEG, JPG, PNG, GIF, WEBP, AVIF)'));
    }
  }
});

// Görsel yükleme
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Görsel yüklenmedi' });
    }

    const imageUrl = `/uploads/images/${req.file.filename}`;
    
    // Eğer key varsa siteContent'e kaydet
    if (req.body.key) {
      await SiteContent.findOneAndUpdate(
        { key: req.body.key },
        { value: imageUrl, type: 'image', description: req.body.description || '' },
        { upsert: true, new: true }
      );
    }

    res.json({
      success: true,
      imageUrl: imageUrl,
      filename: req.file.filename,
      message: 'Görsel başarıyla yüklendi'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Çoklu görsel yükleme
router.post('/upload-multiple', upload.array('images', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'Görsel yüklenmedi' });
    }

    const imageUrls = req.files.map(file => ({
      url: `/uploads/images/${file.filename}`,
      filename: file.filename
    }));

    res.json({
      success: true,
      images: imageUrls,
      message: `${imageUrls.length} görsel başarıyla yüklendi`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Görsel listesi
router.get('/list', async (req, res) => {
  try {
    const images = await SiteContent.find({ type: 'image' });
    res.json(images);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Görsel silme
router.delete('/:key', async (req, res) => {
  try {
    const content = await SiteContent.findOne({ key: req.params.key });
    if (!content) {
      return res.status(404).json({ error: 'Görsel bulunamadı' });
    }

    // Dosyayı sil
    if (content.value) {
      const filePath = path.join(__dirname, '../', content.value);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await SiteContent.findOneAndDelete({ key: req.params.key });
    res.json({ success: true, message: 'Görsel silindi' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

