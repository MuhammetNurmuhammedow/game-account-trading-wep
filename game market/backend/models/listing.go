package models

import (
	"time"

	"go.mongodb.org/mongo-driver/bson/primitive"
)

const (
	ListingStatusPending  = "pending"
	ListingStatusActive   = "active"
	ListingStatusSold     = "sold"
	ListingStatusRejected = "rejected"
)

// PUBG Mobile hesap ilanı
type Listing struct {
	ID          primitive.ObjectID  `json:"id" bson:"_id,omitempty"`
	SellerID    primitive.ObjectID  `json:"sellerId" bson:"sellerId"`
	Title       string              `json:"title" bson:"title"`
	Game        string              `json:"game" bson:"game"` // "PUBG Mobile" veya diğer
	Price       float64             `json:"price" bson:"price"`
	Description string             `json:"description" bson:"description"`
	ImagePath   string              `json:"imagePath" bson:"imagePath"`
	// PUBG Mobile özel alanlar
	Rank        string              `json:"rank,omitempty" bson:"rank,omitempty"` // Örn: "Conqueror", "Ace", "Crown"
	Level       int                 `json:"level,omitempty" bson:"level,omitempty"` // Hesap seviyesi
	SkinCount   int                 `json:"skinCount,omitempty" bson:"skinCount,omitempty"` // Skin sayısı
	Status      string              `json:"status" bson:"status"`
	BuyerID     *primitive.ObjectID `json:"buyerId,omitempty" bson:"buyerId,omitempty"`
	CreatedAt   time.Time           `json:"createdAt" bson:"createdAt"`
	UpdatedAt   time.Time           `json:"updatedAt" bson:"updatedAt"`
}
