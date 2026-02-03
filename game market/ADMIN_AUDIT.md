# Admin Panel Yetki Denetim Raporu

**Tarih:** 2026-02-01  
**Kapsam:** Backend (Go/Gin), Frontend (React), API yetkilendirme

---

## Özet

Admin yetkileri **backend’de tutarlı şekilde zorunlu**, frontend sadece UX için gizliyor. Yetkisiz biri API’yi doğrudan çağırsa **403 Forbidden** alır.

---

## Backend Denetimi

### 1. Admin route koruması

| Dosya | Durum |
|-------|--------|
| `routes/setup.go` | Tüm `/api/admin/*` route’ları `AuthRequired()` + `AdminRequired()` kullanıyor. |

- **AuthRequired:** JWT kontrolü, `userID`, `userRole`, `userEmail` context’e yazılıyor.
- **AdminRequired:** `userRole == "admin"` kontrolü; değilse **403** dönüyor.

### 2. JWT ve rol kaynağı

| Konu | Durum |
|------|--------|
| Login | Rol veritabanından okunuyor: `user.Role` → token claim’e yazılıyor. |
| Register | Yeni kullanıcıya sadece `RoleUser` atanıyor; admin kayıtla oluşturulmuyor. |
| Me | Kullanıcı veritabanından getiriliyor; frontend güncel rolü alıyor. |

### 3. Korumalı admin endpoint’leri

- `GET  /api/admin/orders` — Sipariş listesi (admin)
- `PATCH /api/admin/orders/:id` — Sipariş güncelleme (admin)
- `GET  /api/admin/listings/pending` — Bekleyen ilanlar (admin)
- `PATCH /api/admin/listings/:id/approve` — İlan onaylama (admin)
- `PATCH /api/admin/listings/:id/reject` — İlan reddetme (admin)

Hepsi **AuthRequired + AdminRequired** ile korunuyor.

### 4. Diğer endpoint’ler (yetki kontrolü)

- **MyListings / MyOrders:** Sadece `userID` (JWT’den) ile filtreleniyor; başka kullanıcı verisi dönmüyor.
- **Create listing / order:** `userID` context’ten alınıyor; sahtekârlık yok.
- **Buy:** Alıcı JWT’deki kullanıcı; kendi ilanını alma engelli; bakiye kontrolü var.

---

## Frontend Denetimi

### 1. Admin erişimi

| Bileşen | Kontrol |
|---------|---------|
| `AdminRoute.jsx` | `!user \|\| !isAdmin` → `/dashboard`’a yönlendiriyor. |
| `AuthContext.jsx` | `isAdmin = user?.role === 'admin'` (user: `/auth/me` veya login/register cevabı). |
| `Layout.jsx` | "Admin" linki sadece `isAdmin` ise gösteriliyor. |
| `AdminPanel.jsx` | `isAdmin` yoksa API çağrıları yapılmıyor; yine de backend 403 verir. |

### 2. Sonuç

- Admin paneli ve admin linki sadece rolü backend’den gelen `user.role === 'admin'` ise açılıyor.
- Token’ı değiştirerek veya `/admin`’e giderek admin API’yi çağıran biri **backend’de 403** alır.

---

## İyileştirme (Uygulandı)

- **AdminRequired:** Admin işlemlerinde rol artık **veritabanından** kontrol ediliyor (`middleware/auth.go`). Böylece bir kullanıcının admin yetkisi DB’de kaldırıldığında, token süresi dolmadan erişim hemen kesiliyor.

---

## Sonuç

- Admin panel yetkileri backend’de doğru uygulanmış.
- Frontend sadece kullanıcı deneyimi için admin alanını gizliyor; güvenlik backend’e dayanıyor.
- Normal kullanıcı endpoint’lerinde (MyListings, MyOrders, Buy, Create) yetki ihlali görülmedi.

**Genel değerlendirme: Uygun.**
