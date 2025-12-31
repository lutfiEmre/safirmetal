const express = require('express');
const SiteContent = require('../models/SiteContent');

const router = express.Router();

// Herkese açık - site içeriklerini getir
router.get('/:key', async (req, res) => {
  try {
    const key = req.params.key;
    if (key === 'carousel-images') {
      const items = await SiteContent.find({ key: { $regex: /^carousel-image-/ } })
        .sort({ key: 1 });
      const values = items.map(i => i.value).filter(Boolean);
      return res.json({ key, value: values, type: 'array' });
    }

    const content = await SiteContent.findOne({ key });

    if (content) {
      return res.json(content);
    }

    const defaults = {
      'carousel-images': { value: [], type: 'array' },
      'carousel-texts': { value: [], type: 'array' },
      'home-about-main': { value: '', type: 'image' },
      'home-about-small': { value: '', type: 'image' },
      'about-images': { value: [], type: 'array' },
      'partner-logos': { value: [], type: 'array' },
      'services-main-image': { value: '', type: 'image' },
      'services-small-image': { value: '', type: 'image' },
      'product-icon-image': { value: '', type: 'image' },
      'product-categories': { value: [], type: 'array' },
      'navbar-categories': { value: [], type: 'array' },
      'stats': { value: [], type: 'array' },
    };

    if (defaults[key]) {
      return res.json({ key, ...defaults[key] });
    }

    return res.json({ key, value: null, type: 'text' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
