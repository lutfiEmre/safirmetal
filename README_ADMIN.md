# Pentasan Admin Panel Kurulum Kılavuzu

## 🚀 Kurulum Adımları

### 1. Backend Kurulumu

```bash
# Backend klasörüne gidin
cd backend

# Bağımlılıkları yükleyin
npm install

# MongoDB'nin çalıştığından emin olun
# Eğer MongoDB yüklü değilse: https://www.mongodb.com/try/download/community

# .env dosyasını oluşturun (zaten oluşturuldu)
# MONGODB_URI değerini kontrol edin

# Backend'i başlatın
npm start

# Veya development modunda (nodemon ile)
npm run dev
```

Backend `http://localhost:5000` adresinde çalışacak.

### 2. Frontend Kurulumu

```bash
# Ana dizinde
npm install

# Frontend'i başlatın
npm start
```

Frontend `http://localhost:3000` adresinde çalışacak.

### 3. Environment Variables

Frontend için `.env` dosyası oluşturun (proje ana dizininde):

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📋 Kullanım

### Admin Panel'e Erişim

1. Frontend'i başlatın: `npm start`
2. Tarayıcıda `http://localhost:3000/admin` adresine gidin

### Özellikler

#### 1. İletişim Bilgileri Yönetimi
- Adres bilgilerini güncelleyin
- Telefon numaralarını düzenleyin
- E-posta adresini değiştirin
- Harita koordinatlarını güncelleyin
- WhatsApp numarasını ayarlayın

#### 2. Görsel Yönetimi
- Yeni görseller yükleyin (Max 10MB)
- Görsellere anahtar atayın (site içinde kullanım için)
- Yüklenen görselleri görüntüleyin
- Gereksiz görselleri silin

### API Endpoints

#### İletişim Bilgileri
- `GET /api/contact` - İletişim bilgilerini getir
- `PUT /api/contact` - İletişim bilgilerini güncelle

#### Görsel Yönetimi
- `POST /api/images/upload` - Görsel yükle
- `GET /api/images/list` - Tüm görselleri listele
- `DELETE /api/images/:key` - Görsel sil

#### Site İçeriği
- `GET /api/admin/content` - Tüm site içeriklerini getir
- `POST /api/admin/content` - Site içeriği ekle/güncelle
- `PUT /api/admin/content/:key` - Site içeriği güncelle
- `DELETE /api/admin/content/:key` - Site içeriği sil

## 🗄️ Veritabanı

MongoDB kullanılıyor. İki ana koleksiyon:

1. **contacts** - İletişim bilgileri
2. **sitecontents** - Site içerikleri ve görseller

## 📁 Dosya Yapısı

```
pentasan/
├── backend/
│   ├── models/
│   │   ├── Contact.js
│   │   └── SiteContent.js
│   ├── routes/
│   │   ├── admin.js
│   │   ├── contact.js
│   │   └── images.js
│   ├── uploads/
│   │   └── images/
│   ├── server.js
│   └── package.json
├── src/
│   ├── pages/
│   │   ├── admin/
│   │   │   └── index.js
│   │   ├── contact/
│   │   │   └── index.js
│   │   └── ...
│   └── ...
└── package.json
```

## 🔒 Güvenlik Notları

- Production'da JWT authentication eklenmelidir
- `.env` dosyası `.gitignore`'a eklenmiştir
- Production'da MongoDB connection string'i güvenli tutulmalıdır
- Görsel yükleme limitleri mevcuttur (10MB)

## 🐛 Sorun Giderme

### Backend başlamıyor
- MongoDB'nin çalıştığından emin olun
- Port 5000'in kullanılabilir olduğunu kontrol edin
- `.env` dosyasının doğru yapılandırıldığını kontrol edin

### Frontend API'ye bağlanamıyor
- Backend'in çalıştığından emin olun
- CORS ayarlarını kontrol edin
- `.env` dosyasında `REACT_APP_API_URL` değerini kontrol edin

### Görseller yüklenmiyor
- `backend/uploads/images` klasörünün var olduğundan emin olun
- Dosya boyutunun 10MB'dan küçük olduğunu kontrol edin
- Dosya formatının desteklendiğini kontrol edin (JPEG, JPG, PNG, GIF, WEBP, AVIF)

## 📝 Notlar

- İlk çalıştırmada MongoDB'de iletişim bilgileri otomatik olarak varsayılan değerlerle oluşturulur
- Görseller `backend/uploads/images/` klasörüne kaydedilir
- Admin panel şu anda authentication olmadan çalışmaktadır (production için eklenmelidir)






