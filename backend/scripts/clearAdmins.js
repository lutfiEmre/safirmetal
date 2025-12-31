const mongoose = require('mongoose');
const User = require('../models/User');
require('dotenv').config();

const clearAllAdmins = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/pentasan', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB bağlantısı başarılı');

    // Tüm admin kullanıcılarını sil
    const result = await User.deleteMany({ role: 'admin' });
    
    console.log(`✅ ${result.deletedCount} admin kullanıcısı silindi`);
    console.log('✅ Tüm admin kullanıcıları temizlendi');
    console.log('📝 Şimdi .env dosyasına yeni admin bilgilerini ekleyip server\'ı yeniden başlatın');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Hata:', error.message);
    process.exit(1);
  }
};

clearAllAdmins();





