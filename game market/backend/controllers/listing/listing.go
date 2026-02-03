package listing

import (
	"fmt"
	"net/http"
	"path/filepath"
	"time"

	"gamepazar/database"
	"gamepazar/models"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"go.mongodb.org/mongo-driver/bson"
	"go.mongodb.org/mongo-driver/bson/primitive"
	"go.mongodb.org/mongo-driver/mongo"
	"go.mongodb.org/mongo-driver/mongo/options"
)

type CreateInput struct {
	Title       string  `form:"title" binding:"required"`
	Game        string  `form:"game" binding:"required"`
	Price       float64 `form:"price" binding:"required,gt=0"`
	Description string  `form:"description"`
	Rank        string  `form:"rank"`
	Level       int     `form:"level"`
	SkinCount   int     `form:"skinCount"`
}

func List(c *gin.Context) {
	ctx := c.Request.Context()
	opts := options.Find().SetSort(bson.D{{Key: "createdAt", Value: -1}})
	cur, err := database.ListingsCol.Find(ctx, bson.M{"status": models.ListingStatusActive}, opts)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlanlar listelenemedi"})
		return
	}
	defer cur.Close(ctx)
	var list []models.Listing
	if err := cur.All(ctx, &list); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlanlar okunamadı"})
		return
	}
	if list == nil {
		list = []models.Listing{}
	}
	c.JSON(http.StatusOK, list)
}

func GetByID(c *gin.Context) {
	idStr := c.Param("id")
	oid, err := primitive.ObjectIDFromHex(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz ilan ID"})
		return
	}
	ctx := c.Request.Context()
	var l models.Listing
	err = database.ListingsCol.FindOne(ctx, bson.M{"_id": oid}).Decode(&l)
	if err != nil {
		if err == mongo.ErrNoDocuments {
			c.JSON(http.StatusNotFound, gin.H{"error": "İlan bulunamadı"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlan getirilemedi"})
		return
	}
	c.JSON(http.StatusOK, l)
}

func Create(c *gin.Context) {
	userID, _ := c.Get("userID")
	sellerID, ok := userID.(primitive.ObjectID)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Yetkisiz"})
		return
	}
	var input CreateInput
	if err := c.ShouldBind(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz istek: " + err.Error()})
		return
	}
	imagePath := ""
	file, err := c.FormFile("image")
	if err == nil {
		ext := filepath.Ext(file.Filename)
		if ext == "" {
			ext = ".jpg"
		}
		newName := fmt.Sprintf("%s%s", uuid.New().String(), ext)
		savePath := filepath.Join("./uploads", newName)
		if err := c.SaveUploadedFile(file, savePath); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Resim yüklenemedi"})
			return
		}
		imagePath = "/uploads/" + newName
	}
	now := time.Now()
	l := models.Listing{
		ID:          primitive.NewObjectID(),
		SellerID:    sellerID,
		Title:       input.Title,
		Game:        input.Game,
		Price:       input.Price,
		Description: input.Description,
		ImagePath:   imagePath,
		Rank:        input.Rank,
		Level:       input.Level,
		SkinCount:   input.SkinCount,
		Status:      models.ListingStatusPending,
		CreatedAt:   now,
		UpdatedAt:   now,
	}
	_, err = database.ListingsCol.InsertOne(c.Request.Context(), l)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlan oluşturulamadı"})
		return
	}
	c.JSON(http.StatusCreated, l)
}

func Buy(c *gin.Context) {
	buyerID, _ := c.Get("userID")
	bid, ok := buyerID.(primitive.ObjectID)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Yetkisiz"})
		return
	}
	idStr := c.Param("id")
	lid, err := primitive.ObjectIDFromHex(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz ilan ID"})
		return
	}
	ctx := c.Request.Context()
	var l models.Listing
	err = database.ListingsCol.FindOne(ctx, bson.M{"_id": lid}).Decode(&l)
	if err != nil {
		if err == mongo.ErrNoDocuments {
			c.JSON(http.StatusNotFound, gin.H{"error": "İlan bulunamadı"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlan getirilemedi"})
		return
	}
	if l.Status != models.ListingStatusActive {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Bu ilan satın alınamaz"})
		return
	}
	if l.SellerID == bid {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Kendi ilanınızı satın alamazsınız"})
		return
	}
	var buyer models.User
	err = database.UsersCol.FindOne(ctx, bson.M{"_id": bid}).Decode(&buyer)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Kullanıcı bulunamadı"})
		return
	}
	if buyer.Balance < l.Price {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Yetersiz bakiye"})
		return
	}
	_, err = database.UsersCol.UpdateOne(ctx, bson.M{"_id": bid}, bson.M{"$inc": bson.M{"balance": -l.Price}, "$set": bson.M{"updatedAt": time.Now()}})
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Bakiye güncellenemedi"})
		return
	}
	_, err = database.ListingsCol.UpdateOne(ctx, bson.M{"_id": lid}, bson.M{"$set": bson.M{"status": models.ListingStatusSold, "buyerId": bid, "updatedAt": time.Now()}})
	if err != nil {
		database.UsersCol.UpdateOne(ctx, bson.M{"_id": bid}, bson.M{"$inc": bson.M{"balance": l.Price}})
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlan güncellenemedi"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "Satın alma başarılı."})
}

func MyListings(c *gin.Context) {
	userID, _ := c.Get("userID")
	uid, ok := userID.(primitive.ObjectID)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Yetkisiz"})
		return
	}
	ctx := c.Request.Context()
	opts := options.Find().SetSort(bson.D{{Key: "createdAt", Value: -1}})
	cur, err := database.ListingsCol.Find(ctx, bson.M{"sellerId": uid}, opts)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlanlar listelenemedi"})
		return
	}
	defer cur.Close(ctx)
	var list []models.Listing
	if err := cur.All(ctx, &list); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlanlar okunamadı"})
		return
	}
	if list == nil {
		list = []models.Listing{}
	}
	c.JSON(http.StatusOK, list)
}

func AdminPendingList(c *gin.Context) {
	ctx := c.Request.Context()
	opts := options.Find().SetSort(bson.D{{Key: "createdAt", Value: -1}})
	cur, err := database.ListingsCol.Find(ctx, bson.M{"status": models.ListingStatusPending}, opts)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlanlar listelenemedi"})
		return
	}
	defer cur.Close(ctx)
	var list []models.Listing
	if err := cur.All(ctx, &list); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlanlar okunamadı"})
		return
	}
	if list == nil {
		list = []models.Listing{}
	}
	c.JSON(http.StatusOK, list)
}

func AdminApprove(c *gin.Context) {
	idStr := c.Param("id")
	lid, err := primitive.ObjectIDFromHex(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz ilan ID"})
		return
	}
	ctx := c.Request.Context()
	res, err := database.ListingsCol.UpdateOne(ctx, bson.M{"_id": lid, "status": models.ListingStatusPending}, bson.M{"$set": bson.M{"status": models.ListingStatusActive, "updatedAt": time.Now()}})
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlan onaylanamadı"})
		return
	}
	if res.MatchedCount == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Bekleyen ilan bulunamadı"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "İlan onaylandı"})
}

func AdminReject(c *gin.Context) {
	idStr := c.Param("id")
	lid, err := primitive.ObjectIDFromHex(idStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Geçersiz ilan ID"})
		return
	}
	ctx := c.Request.Context()
	res, err := database.ListingsCol.UpdateOne(ctx, bson.M{"_id": lid, "status": models.ListingStatusPending}, bson.M{"$set": bson.M{"status": models.ListingStatusRejected, "updatedAt": time.Now()}})
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "İlan reddedilemedi"})
		return
	}
	if res.MatchedCount == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Bekleyen ilan bulunamadı"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"message": "İlan reddedildi"})
}
