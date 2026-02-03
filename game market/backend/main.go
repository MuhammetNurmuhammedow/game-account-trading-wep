package main

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"gamepazar/config"
	"gamepazar/database"
	"gamepazar/routes"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	log.Println("=== PubgPazar Backend Başlatılıyor ===")
	
	// MongoDB bağlantısı
	log.Println("MongoDB bağlantısı deneniyor...")
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	
	if err := database.Connect(ctx); err != nil {
		log.Printf("⚠️  MongoDB bağlantı hatası: %v", err)
		log.Println("💡 MongoDB'nin çalıştığından emin olun:")
		log.Println("   - MongoDB yerel olarak çalışıyorsa: mongodb://localhost:27017")
		log.Println("   - MongoDB URI'yi MONGODB_URI environment variable ile ayarlayabilirsiniz")
		log.Fatalf("❌ Sunucu MongoDB olmadan başlatılamaz!")
	}
	defer database.Disconnect()
	log.Println("✅ MongoDB bağlantısı başarılı!")
	
	// Gin modu
	if os.Getenv("GIN_MODE") == "" {
		gin.SetMode(gin.DebugMode)
		log.Println("🔧 Gin modu: Debug")
	} else {
		log.Printf("🔧 Gin modu: %s", os.Getenv("GIN_MODE"))
	}
	
	// Router oluşturma
	r := gin.Default()
	
	// CORS ayarları
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173", "http://127.0.0.1:5173"},
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))
	log.Println("✅ CORS ayarları yapıldı")
	
	// Uploads klasörü
	r.Static("/uploads", "./uploads")
	if err := os.MkdirAll("./uploads", 0755); err != nil {
		log.Printf("⚠️  uploads klasörü oluşturulamadı: %v", err)
	} else {
		log.Println("✅ Uploads klasörü hazır")
	}
	
	// Route'ları ayarla
	routes.Setup(r)
	log.Println("✅ Route'lar yüklendi")
	
	// Sunucu adresi
	addr := config.GetServerAddr()
	log.Printf("🚀 PubgPazar sunucusu %s adresinde başlatılıyor...", addr)
	log.Printf("📡 Frontend: http://localhost:5173")
	log.Printf("🔗 Backend API: http://localhost%s/api", addr)
	log.Println("")
	log.Println("⏹️  Sunucuyu durdurmak için Ctrl+C tuşlarına basın")
	log.Println("")
	
	// HTTP sunucusu
	srv := &http.Server{
		Addr:    addr,
		Handler: r,
	}
	
	// Sunucuyu başlat
	go func() {
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("❌ Sunucu hatası: %v", err)
		}
	}()
	
	// Graceful shutdown
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit
	
	log.Println("")
	log.Println("⏹️  Sunucu kapatılıyor...")
	shutdownCtx, shutdownCancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer shutdownCancel()
	
	if err := srv.Shutdown(shutdownCtx); err != nil {
		log.Printf("⚠️  Sunucu kapatma hatası: %v", err)
	} else {
		log.Println("✅ Sunucu başarıyla kapatıldı.")
	}
}
