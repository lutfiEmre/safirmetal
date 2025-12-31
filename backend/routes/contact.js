const express = require('express');
const Contact = require('../models/Contact');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// İletişim bilgilerini getir (herkese açık)
router.get('/', async (req, res) => {
  try {
    let contact = await Contact.findOne();
    if (!contact) {
      // Varsayılan değerler
      contact = await Contact.create({
        address: 'Halyolu caddesi ,Mayıs sokak Dumankaya Lobi sitesi C1-C2 Blok No:2',
        city: 'Tuzla/İstanbul',
        phone1: '+90 532 463 45 76',
        phone2: '+90 530 594 68 76',
        email: 'safirsertmetal@gmail.com',
        mapLatitude: 40.74383,
        mapLongitude: 29.97192,
        whatsapp: '905324634576'
      });
    }
    res.json(contact);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// İletişim bilgilerini güncelle (koruma altında)
router.put('/', authMiddleware, async (req, res) => {
  try {
    let contact = await Contact.findOne();
    
    if (!contact) {
      contact = await Contact.create(req.body);
    } else {
      contact = await Contact.findOneAndUpdate(
        {},
        req.body,
        { new: true, upsert: true }
      );
    }
    
    res.json({
      success: true,
      contact: contact,
      message: 'İletişim bilgileri güncellendi'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

