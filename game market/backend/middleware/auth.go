package middleware

import (
	"context"
	"net/http"
	"strings"

	"gamepazar/config"
	"gamepazar/database"
	"gamepazar/models"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
)

type Claims struct {
	UserID string `json:"userId"`
	Email  string `json:"email"`
	Role   string `json:"role"`
	jwt.RegisteredClaims
}

func AuthRequired() gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Yetkilendirme başlığı eksik"})
			c.Abort()
			return
		}
		parts := strings.SplitN(authHeader, " ", 2)
		if len(parts) != 2 || parts[0] != "Bearer" {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Geçersiz token formatı"})
			c.Abort()
			return
		}
		tokenStr := parts[1]
		claims := &Claims{}
		token, err := jwt.ParseWithClaims(tokenStr, claims, func(t *jwt.Token) (interface{}, error) {
			return []byte(config.GetJWTSecret()), nil
		})
		if err != nil || !token.Valid {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Geçersiz veya süresi dolmuş token"})
			c.Abort()
			return
		}
		userID, err := primitive.ObjectIDFromHex(claims.UserID)
		if err != nil {
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Geçersiz kullanıcı kimliği"})
			c.Abort()
			return
		}
		c.Set("userID", userID)
		c.Set("userRole", claims.Role)
		c.Set("userEmail", claims.Email)
		c.Next()
	}
}

func AdminRequired() gin.HandlerFunc {
	return func(c *gin.Context) {
		userID, exists := c.Get("userID")
		if !exists {
			c.JSON(http.StatusForbidden, gin.H{"error": "Bu işlem için admin yetkisi gerekli"})
			c.Abort()
			return
		}
		oid, ok := userID.(primitive.ObjectID)
		if !ok {
			c.JSON(http.StatusForbidden, gin.H{"error": "Bu işlem için admin yetkisi gerekli"})
			c.Abort()
			return
		}
		// Rolü veritabanından kontrol et; yetki kaldırıldığında erişim hemen kesilir
		var user models.User
		err := database.UsersCol.FindOne(context.Background(), bson.M{"_id": oid}).Decode(&user)
		if err != nil || !user.IsAdmin() {
			c.JSON(http.StatusForbidden, gin.H{"error": "Bu işlem için admin yetkisi gerekli"})
			c.Abort()
			return
		}
		c.Next()
	}
}
