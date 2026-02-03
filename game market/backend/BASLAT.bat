@echo off
echo ========================================
echo   PubgPazar Backend Baslatiliyor...
echo ========================================
echo.

REM MongoDB URI ayarla (opsiyonel)
REM set MONGODB_URI=mongodb://localhost:27017

REM JWT Secret ayarla (opsiyonel)
REM set JWT_SECRET=your-secret-key

REM Port ayarla (opsiyonel, varsayilan: 8080)
REM set PORT=8080

echo MongoDB baglantisi kontrol ediliyor...
echo Eger MongoDB calismiyorsa sunucu baslamayacaktir.
echo.

go run main.go

pause
