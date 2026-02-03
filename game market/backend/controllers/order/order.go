package order

import (
	"net/http"
	"time"

	"gamepazar/database"
	"gamepazar/models"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo/options"
)

// UC Order için input
type CreateUCInput struct {
	UID       string `json:"uid" binding:"required"`
	Nickname  string `json:"nickname" binding:"required"`
	Phone     string `json:"phone" binding:"required"`
	PackageID string `json:"packageId" binding:"required,oneof=60 325 660 1800"`
}

// UC paket fiyatları (TL)
var UCPackagePrices = map[string]float64{
	"60":   20.0,
	"325":  90.0,
	"660":  170.0,
	"1800": 430.0,
}

var UCPackageLabels = map[string]string{
	"60":   "60 UC",
	"325":  "325 UC",
	"660":  "660 UC",
	"1800": "1800 UC",
}

type AdminUpdateInput struct {
	Status    string `json:"status" binding:"required,oneof=İnceleniyor İletişime Geçildi Ödeme Bekleniyor Tamamlandı"`
	AdminNote string `json:"adminNote"`
}

// CreateUC - PUBG Mobile UC yükleme talebi oluşturur
func CreateUC(c *gin.Context) {
	userID, _ := c.Get("userID")
	uid, ok := userID.(primitive.ObjectID)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Yetkisiz"})
		return
	}
	var input CreateUCInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz istek: " + err.Error()})
		return
	}
	amount, exists := UCPackagePrices[input.PackageID]
	if !exists {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz UC paketi"})
		return
	}
	packageLabel := UCPackageLabels[input.PackageID]
	now := time.Now()
	o := models.Order{
		ID:           primitive.NewObjectID(),
		UserID:       uid,
		Type:         "uc",
		UID:          input.UID,
		Nickname:     input.Nickname,
		Phone:        input.Phone,
		PackageID:    input.PackageID,
		PackageLabel: packageLabel,
		Amount:       amount,
		Status:       models.OrderStatusInReview,
		CreatedAt:    now,
		UpdatedAt:    now,
	}
	_, err := database.OrdersCol.InsertOne(c.Request.Context(), o)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Sipariş oluşturulamadı"})
		return
	}
	c.JSON(http.StatusCreated, o)
}

func MyOrders(c *gin.Context) {
	userID, _ := c.Get("userID")
	uid, ok := userID.(primitive.ObjectID)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Yetkisiz"})
		return
	}
	ctx := c.Request.Context()
	opts := options.Find().SetSort(bson.D{{Key: "createdAt", Value: -1}})
	cur, err := database.OrdersCol.Find(ctx, bson.M{"userId": uid}, opts)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Siparişler listelenemedi"})
		return
	}
	defer cur.Close(ctx)
	var list []models.Order
	if err := cur.All(ctx, &list); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Siparişler okunamadı"})
		return
	}
	if list == nil {
		list = []models.Order{}
	}
	c.JSON(http.StatusOK, list)
}

func AdminList(c *gin.Context) {
	ctx := c.Request.Context()
	filter := bson.M{"type": "uc"} // Sadece UC siparişleri
	if status := c.Query("status"); status != "" {
		filter["status"] = status
	}
	opts := options.Find().SetSort(bson.D{{Key: "createdAt", Value: -1}})
	cur, err := database.OrdersCol.Find(ctx, filter, opts)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Siparişler listelenemedi"})
		return
	}
	defer cur.Close(ctx)
	var list []models.Order
	if err := cur.All(ctx, &list); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Siparişler okunamadı"})
		return
	}
	if list == nil {
		list = []models.Order{}
	}
	// Kullanıcı bilgilerini ekle
	type OrderWithUser struct {
		models.Order
		UserEmail string `json:"userEmail"`
		UserPhone string `json:"userPhone"`
	}
	result := make([]OrderWithUser, 0, len(list))
	for _, order := range list {
		var user models.User
		if err := database.UsersCol.FindOne(ctx, bson.M{"_id": order.UserID}).Decode(&user); err == nil {
			result = append(result, OrderWithUser{
				Order:     order,
				UserEmail: user.Email,
				UserPhone: user.Phone,
			})
		} else {
			result = append(result, OrderWithUser{Order: order})
		}
	}
	c.JSON(http.StatusOK, gin.H{"orders": result})
}

func AdminUpdate(c *gin.Context) {
	idStr := c.Param("id")
	oid, err := primitive.ObjectIDFromHex(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz sipariş ID"})
		return
	}
	var input AdminUpdateInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz istek: " + err.Error()})
		return
	}
	ctx := c.Request.Context()
	update := bson.M{
		"status":    input.Status,
		"updatedAt": time.Now(),
	}
	if input.AdminNote != "" {
		update["adminNote"] = input.AdminNote
	}
	// Tamamlandı durumunda bakiye ekleme (UC yükleme için gerekli değil, manuel işlem)
	if input.Status == models.OrderStatusCompleted {
		now := time.Now()
		update["completedAt"] = now
	}
	_, err = database.OrdersCol.UpdateOne(ctx, bson.M{"_id": oid}, bson.M{"$set": update})
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Sipariş güncellenemedi"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Sipariş güncellendi"})
}
