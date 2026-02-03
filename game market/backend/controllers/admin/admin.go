package admin

import (
	"net/http"

	"gamepazar/database"
	"gamepazar/models"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo/options"
)

// GetUsers - Admin için kullanıcı listesi (email ve telefon bilgileriyle)
func GetUsers(c *gin.Context) {
	ctx := c.Request.Context()
	opts := options.Find().SetSort(bson.D{{Key: "createdAt", Value: -1}})
	cur, err := database.UsersCol.Find(ctx, bson.M{}, opts)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Kullanıcılar listelenemedi"})
		return
	}
	defer cur.Close(ctx)
	var users []models.User
	if err := cur.All(ctx, &users); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Kullanıcılar okunamadı"})
		return
	}
	// Şifreleri gizle
	for i := range users {
		users[i].Password = ""
	}
	if users == nil {
		users = []models.User{}
	}
	c.JSON(http.StatusOK, gin.H{"users": users})
}

// UpdateUserBalance - Kullanıcı bakiyesini manuel güncelle
type UpdateBalanceInput struct {
	Balance float64 `json:"balance" binding:"required"`
}

func UpdateUserBalance(c *gin.Context) {
	idStr := c.Param("id")
	oid, err := primitive.ObjectIDFromHex(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz kullanıcı ID"})
		return
	}
	var input UpdateBalanceInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz istek: " + err.Error()})
		return
	}
	ctx := c.Request.Context()
	_, err = database.UsersCol.UpdateOne(ctx, bson.M{"_id": oid}, bson.M{"$set": bson.M{"balance": input.Balance}})
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Bakiye güncellenemedi"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Bakiye güncellendi"})
}
