const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: [
    'http://91.151.94.98',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ],
  credentials: false
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/messages', require('./routes/messages'));
app.use('/api/images', require('./routes/images'));
app.use('/api/content', require('./routes/content'));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server çalışıyor' });
});

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pentasan', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(async () => {
  console.log('✅ MongoDB bağlantısı başarılı');
  
  // Admin kullanıcısını kontrol et ve oluştur (sadece .env'de bilgiler varsa)
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    try {
      const User = require('./models/User');
      const adminEmail = process.env.ADMIN_EMAIL.trim();
      const adminUsername = (process.env.ADMIN_USERNAME || 'admin').trim();
      const adminPassword = process.env.ADMIN_PASSWORD.trim();
      
      if (!adminEmail || !adminPassword) {
        console.log('⚠️  ADMIN_EMAIL veya ADMIN_PASSWORD .env dosyasında boş');
        return;
      }
      
      // Mevcut admin kullanıcısını kontrol et
      const existingAdmin = await User.findOne({ email: adminEmail });
      
      if (!existingAdmin) {
        // Yeni admin oluştur
        const admin = await User.create({
          username: adminUsername,
          email: adminEmail,
          password: adminPassword,
          role: 'admin'
        });
        console.log(`✅ Admin kullanıcısı oluşturuldu: ${adminEmail}`);
      } else {
        // Mevcut admin varsa şifresini güncelle
        existingAdmin.password = adminPassword;
        existingAdmin.username = adminUsername;
        await existingAdmin.save();
        console.log(`✅ Admin kullanıcısı güncellendi: ${adminEmail}`);
        console.log(`   Kullanıcı adı: ${adminUsername}`);
        console.log(`   Şifre: .env dosyasından güncellendi`);
      }
    } catch (error) {
      console.error('⚠️  Admin kullanıcısı oluşturulurken hata:', error.message);
      console.error('Hata detayı:', error);
    }
  } else {
    console.log('⚠️  ADMIN_EMAIL veya ADMIN_PASSWORD .env dosyasında tanımlı değil');
  }
})
.catch(err => console.error('❌ MongoDB bağlantı hatası:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server ${PORT} portunda çalışıyor`);
  console.log(`📡 API: http://localhost:${PORT}/api`);
});

