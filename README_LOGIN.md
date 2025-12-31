# Admin Giriş Bilgileri

## Varsayılan Admin Kullanıcısı

Admin panel için varsayılan kullanıcı oluşturmak için:

```bash
cd backend
npm run create-admin
```

Bu komut varsayılan admin kullanıcısını oluşturur:

- **E-posta:** `admin@pentasan.com`
- **Şifre:** `admin123`

## Giriş Yapma

1. `http://localhost:3000/login` adresine gidin
2. E-posta: `admin@pentasan.com`
3. Şifre: `admin123`
4. "Giriş Yap" butonuna tıklayın

## Önemli Notlar

- İlk kurulumda mutlaka `npm run create-admin` komutunu çalıştırın
- Giriş yaptıktan sonra şifrenizi değiştirmeniz önerilir (şu anda şifre değiştirme özelliği admin panelde yok, eklenebilir)
- MongoDB'nin çalıştığından emin olun

## Sorun Giderme

### "Geçersiz e-posta veya şifre" hatası alıyorsanız:
1. MongoDB'nin çalıştığından emin olun
2. `npm run create-admin` komutunu çalıştırın
3. Backend'in çalıştığından emin olun

### Admin kullanıcısı zaten mevcut uyarısı:
- Bu normaldir, kullanıcı zaten oluşturulmuş demektir
- Yukarıdaki bilgilerle giriş yapabilirsiniz





