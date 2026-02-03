# PubgPazar - PUBG Mobile Hesap Pazarı ve UC Yükleme Platformu

PUBG Mobile odaklı, güvenli ve manuel işlem tabanlı bir oyun hesap pazarı ve UC yükleme sitesi.

## 🚀 Özellikler

- **Gelişmiş Email Doğrulaması**: `net.LookupMX` ile domain geçerliliği kontrolü
- **UC Yükleme Sistemi**: Manuel WhatsApp iletişim akışı ile UC yükleme talepleri
- **PUBG Hesap Pazarı**: Rank, Skin, Seviye bilgileriyle hesap ilanları
- **Admin Paneli**: Sipariş yönetimi, kullanıcı yönetimi, ilan onaylama
- **PUBG Temalı Dark UI**: Modern, oyuncu odaklı koyu tema (Sarı detaylar, siyah arka plan)

## 🛠️ Teknoloji Stack

### Backend
- **Go** (Golang) - Gin Framework
- **MongoDB** - Veritabanı
- **JWT** - Yetkilendirme (golang-jwt/jwt/v5)
- **bcrypt** - Şifre hashleme

### Frontend
- **React** - Vite ile
- **Tailwind CSS** - PUBG temalı dark UI
- **Axios** - HTTP istekleri
- **React Router** - Sayfa yönlendirme

## 📋 Gereksinimler

- Go 1.21+
- Node.js 18+
- MongoDB (yerel veya cloud)

## 🔧 Kurulum

### Backend

1. Backend klasörüne gidin:
```bash
cd backend
```

2. Bağımlılıkları yükleyin:
```bash
go mod download
```

3. Ortam değişkenlerini ayarlayın (opsiyonel):
```bash
# Windows PowerShell
$env:MONGODB_URI="mongodb://localhost:27017"
$env:JWT_SECRET="your-secret-key-change-in-production"
$env:PORT="8080"
```

4. Sunucuyu başlatın:
```bash
go run main.go
```

Backend `http://localhost:8080` adresinde çalışacaktır.

### Frontend

1. Frontend klasörüne gidin:
```bash
cd frontend
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

Frontend `http://localhost:5173` adresinde çalışacaktır.

## 📁 Proje Yapısı

```
.
├── backend/
│   ├── config/          # Konfigürasyon
│   ├── controllers/      # Controller'lar (auth, order, listing, admin)
│   ├── database/         # MongoDB bağlantısı
│   ├── middleware/       # JWT auth middleware
│   ├── models/           # Veri modelleri (User, Order, Listing)
│   ├── routes/           # Route tanımları
│   └── uploads/          # Yüklenen resimler
├── frontend/
│   ├── src/
│   │   ├── api/          # Axios API çağrıları
│   │   ├── components/   # React bileşenleri
│   │   ├── context/      # Auth context
│   │   ├── pages/        # Sayfa bileşenleri
│   │   └── styles/       # CSS dosyaları
│   └── public/           # Statik dosyalar
└── README.md
```

## 🔐 API Endpoints

### Auth
- `POST /api/auth/register` - Kayıt (Email MX kontrolü ile)
- `POST /api/auth/login` - Giriş
- `GET /api/auth/me` - Kullanıcı bilgileri (Protected)

### Orders (UC)
- `POST /api/orders/uc` - UC yükleme talebi oluştur
- `GET /api/orders/my` - Kullanıcının UC talepleri

### Listings
- `GET /api/listings` - Aktif ilanlar
- `POST /api/listings` - İlan oluştur
- `GET /api/listings/:id` - İlan detayı
- `POST /api/listings/:id/buy` - İlan satın al

### Admin
- `GET /api/admin/orders` - Tüm UC siparişleri
- `PATCH /api/admin/orders/:id` - Sipariş durumu güncelle
- `GET /api/admin/users` - Kullanıcı listesi
- `PATCH /api/admin/users/:id/balance` - Kullanıcı bakiyesi güncelle
- `GET /api/admin/listings/pending` - Bekleyen ilanlar
- `PATCH /api/admin/listings/:id/approve` - İlan onayla
- `PATCH /api/admin/listings/:id/reject` - İlan reddet

## 🎮 Kullanım

### UC Yükleme Talebi

1. Kullanıcı `/uc` sayfasına gider
2. PUBG UID, Nickname, Telefon ve UC paketi seçer
3. Talep oluşturulur (durum: "İnceleniyor")
4. Admin panelden kullanıcının telefonunu görür
5. Admin WhatsApp üzerinden iletişime geçer
6. Ödeme bilgileri WhatsApp üzerinden paylaşılır
7. Admin sipariş durumunu günceller:
   - "İletişime Geçildi"
   - "Ödeme Bekleniyor"
   - "Tamamlandı"

### İlan Oluşturma

1. Kullanıcı `/listings/add` sayfasına gider
2. PUBG hesap bilgilerini girer (Rank, Level, Skin sayısı)
3. İlan oluşturulur (durum: "pending")
4. Admin ilanı onaylar veya reddeder
5. Onaylanan ilanlar ana sayfada görünür

## 🔒 Güvenlik

- Email domain doğrulaması (`net.LookupMX`)
- JWT token tabanlı yetkilendirme
- bcrypt ile şifre hashleme
- CORS koruması
- Admin-only endpoint'ler

## 📝 Notlar

- Sistem IBAN göstermez, tüm ödeme bilgileri WhatsApp üzerinden manuel paylaşılır
- UC yükleme tamamen manuel işlem akışıyla çalışır
- Admin panelinden kullanıcı telefon numaraları görüntülenebilir
- Resim yükleme `./uploads` klasöründe saklanır

## 🎨 Tema

PUBG Mobile konseptli dark tema:
- Arka plan: `#050509` (bg)
- Kartlar: `#14171f` (bg-card)
- Vurgu rengi: `#f5c542` (primary - PUBG sarı)
- Başarı: `#1dd1a1` (accent-green)
- Hata: `#f05454` (accent-red)

## 📄 Lisans

Bu proje özel kullanım içindir.
