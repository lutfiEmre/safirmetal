# Pentasan Backend API

## Kurulum

```bash
npm install
```

## Environment Variables

`.env` dosyası oluşturun:

```
MONGODB_URI=mongodb://localhost:27017/pentasan
PORT=5000
JWT_SECRET=pentasan-secret-key-2025-change-in-production
```

## Çalıştırma

```bash
# Production
npm start

# Development (nodemon ile)
npm run dev
```

## API Endpoints

### Health Check
- `GET /api/health` - Server durumu

### İletişim Bilgileri
- `GET /api/contact` - İletişim bilgilerini getir
- `PUT /api/contact` - İletişim bilgilerini güncelle

### Görsel Yönetimi
- `POST /api/images/upload` - Görsel yükle (form-data: image, key, description)
- `POST /api/images/upload-multiple` - Çoklu görsel yükle
- `GET /api/images/list` - Tüm görselleri listele
- `DELETE /api/images/:key` - Görsel sil

### Site İçeriği
- `GET /api/admin/content` - Tüm site içeriklerini getir
- `GET /api/admin/content/:key` - Belirli bir içeriği getir
- `POST /api/admin/content` - Site içeriği ekle/güncelle
- `PUT /api/admin/content/:key` - Site içeriği güncelle
- `DELETE /api/admin/content/:key` - Site içeriği sil

## Veritabanı Modelleri

### Contact
- address: String
- city: String
- phone1: String
- phone2: String
- email: String
- mapLatitude: Number
- mapLongitude: Number
- whatsapp: String

### SiteContent
- key: String (unique)
- value: Mixed
- type: String (text, image, array, object)
- description: String

## Dosya Yapısı

```
backend/
├── models/          # MongoDB modelleri
├── routes/          # API route'ları
├── uploads/        # Yüklenen dosyalar
├── server.js       # Ana server dosyası
└── package.json
```






