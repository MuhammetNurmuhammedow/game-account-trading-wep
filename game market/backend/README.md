# PubgPazar Backend

## Hızlı Başlatma

### Windows (PowerShell/CMD)
```bash
# Yöntem 1: Batch dosyası ile
BASLAT.bat

# Yöntem 2: Manuel
go run main.go

# Yöntem 3: Build edip çalıştır
go build -o pubgpazar.exe main.go
.\pubgpazar.exe
```

### Linux/Mac
```bash
go run main.go
```

## Gereksinimler

1. **Go 1.21+** yüklü olmalı
2. **MongoDB** çalışıyor olmalı (varsayılan: `mongodb://localhost:27017`)

## Ortam Değişkenleri (Opsiyonel)

```bash
# Windows PowerShell
$env:MONGODB_URI="mongodb://localhost:27017"
$env:JWT_SECRET="your-secret-key"
$env:PORT="8080"

# Windows CMD
set MONGODB_URI=mongodb://localhost:27017
set JWT_SECRET=your-secret-key
set PORT=8080

# Linux/Mac
export MONGODB_URI="mongodb://localhost:27017"
export JWT_SECRET="your-secret-key"
export PORT="8080"
```

## MongoDB Kurulumu

Eğer MongoDB yüklü değilse:

1. **Windows**: https://www.mongodb.com/try/download/community
2. MongoDB'yi başlatın:
   ```bash
   # Windows (MongoDB servis olarak çalışıyorsa otomatik başlar)
   # Manuel başlatma:
   mongod --dbpath C:\data\db
   ```

## Sorun Giderme

### "MongoDB bağlantı hatası"
- MongoDB'nin çalıştığından emin olun
- `mongodb://localhost:27017` adresine erişebildiğinizi kontrol edin
- Farklı bir MongoDB URI kullanıyorsanız `MONGODB_URI` environment variable'ını ayarlayın

### "Port zaten kullanımda"
- Port 8080 başka bir uygulama tarafından kullanılıyor olabilir
- `PORT` environment variable ile farklı bir port kullanın (örn: `set PORT=3000`)

### Build hatası
```bash
# Bağımlılıkları temizle ve yeniden yükle
go mod tidy
go mod download
go build -o pubgpazar.exe main.go
```

## API Endpoints

Backend başladıktan sonra:
- **API Base URL**: `http://localhost:8080/api`
- **Frontend**: `http://localhost:5173` (CORS ayarlı)

## Test

Sunucu başladıktan sonra tarayıcıda şu adresi açın:
```
http://localhost:8080/api/auth/register
```

Eğer JSON response alıyorsanız (hata mesajı bile olsa), sunucu çalışıyor demektir!
